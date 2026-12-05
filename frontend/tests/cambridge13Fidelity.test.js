import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import officialKeys from "../src/data/ielts/cambridge13_official_keys.json" with { type: "json" };
import { IELTS_TESTS } from "../src/data/ielts/index.js";
import { cambridge13Test1 } from "../src/data/ielts/cambridge13Test1Data.js";
import { cambridge13Test2 } from "../src/data/ielts/cambridge13Test2Data.js";
import { cambridge13Test3 } from "../src/data/ielts/cambridge13Test3Data.js";
import { cambridge13Test4 } from "../src/data/ielts/cambridge13Test4Data.js";
import { gradeListeningTest, gradeReadingTest } from "../src/utils/ieltsScoring.js";
import { usesDataDrivenListeningRenderer } from "../src/utils/ieltsListeningRendererRouting.js";
import { usesDataDrivenReadingRenderer } from "../src/utils/ieltsReadingRendererRouting.js";
import { getReadingGroupLayout, parseGapText, getReferenceOptions, isLetterChoiceGroup } from "../src/utils/ieltsReadingLayoutUtils.js";
import { extractAllHandledQuestionNumbers } from "../src/utils/ieltsListeningBlockUtils.js";
import { normalizeListeningPart } from "../src/utils/ieltsListeningPartNormalizer.js";
import { getPartQuestions } from "../src/utils/ieltsSpeakingUtils.js";
import { CAMBRIDGE_13_LESSONS, CAMBRIDGE_13_FULL_LESSONS } from "../src/constants/ieltsCambridge13Presets.js";
import { findIeltsPresetByAudioUrl } from "../src/utils/ieltsPresetResolver.js";
import { DICTATION_DATASET_LOADERS, loadIeltsAudioLesson } from "../src/utils/ieltsDictationDataLoader.js";
import { buildIeltsAudioLesson } from "../src/utils/ieltsDictationChallengeBuilder.js";

const TESTS = [
  { key: "test1", data: cambridge13Test1 },
  { key: "test2", data: cambridge13Test2 },
  { key: "test3", data: cambridge13Test3 },
  { key: "test4", data: cambridge13Test4 },
];

const PUBLIC_DIR = path.resolve(import.meta.dirname, "../public");

function buildAnswerMap(rawMap) {
  const ans = {};
  const pairUsedCount = {};
  for (const [q, raw] of Object.entries(rawMap)) {
    if (Array.isArray(raw)) {
      const pairKey = raw.slice().sort().join(",");
      const idx = pairUsedCount[pairKey] || 0;
      pairUsedCount[pairKey] = idx + 1;
      ans[q] = raw[idx % raw.length];
    } else {
      const withoutParens = String(raw).replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
      ans[q] = withoutParens.split("/")[0].trim();
    }
  }
  return ans;
}

// The numbers the listening screen really draws inside its note/form/table/flow-chart blocks.
function collectListeningBlockNumbers(part) {
  return extractAllHandledQuestionNumbers(normalizeListeningPart(part));
}

describe("Cambridge IELTS 13 - Full 4-Test Fidelity & Dictation Integration", () => {
  test("All 4 Cam 13 tests are registered in IELTS_TESTS and routed to data-driven renderers", () => {
    for (let t = 1; t <= 4; t++) {
      const id = `cambridge-13-test-${t}`;
      assert.ok(IELTS_TESTS.some((item) => item.id === id), `Missing ${id} in IELTS_TESTS`);
      assert.equal(usesDataDrivenListeningRenderer(id), true);
      assert.equal(usesDataDrivenReadingRenderer(id), true);
    }
  });

  for (const { key, data } of TESTS) {
    describe(`${data.title}`, () => {
      test("Listening has 4 parts, 40 unique items 1..40, valid media, and grades 40/40 against official keys", () => {
        const listening = data.skills.listening;
        assert.equal(listening.parts.length, 4);
        assert.ok(fs.existsSync(path.join(PUBLIC_DIR, listening.audioUrl)), `Missing audio: ${listening.audioUrl}`);

        const numbers = [];
        for (const part of listening.parts) {
          if (part.mapImage) {
            assert.ok(fs.existsSync(path.join(PUBLIC_DIR, part.mapImage)), `Missing map: ${part.mapImage}`);
          }
          const blockNums = collectListeningBlockNumbers(part);
          for (const it of part.items) {
            numbers.push(it.number);
            if (it.type === "fill_notes" || it.type === "fill_table") {
              assert.ok(
                blockNums.has(it.number),
                `Part ${part.partNumber} Q${it.number} is not drawn inside a note/form/table block`
              );
            }
          }
        }
        assert.deepEqual(numbers, Array.from({ length: 40 }, (_, i) => i + 1));

        const ans = buildAnswerMap(officialKeys[key].listening);
        const res = gradeListeningTest(listening, ans);
        assert.equal(res.correctCount, 40, `Expected 40/40 in ${key} listening, got ${res.correctCount}`);
        assert.equal(res.bandScore, 9.0);
      });

      test("Every question group drawn as plain items opens with its Questions header, question and instructions", () => {
        for (const part of data.skills.listening.parts) {
          const blockNums = collectListeningBlockNumbers(part);
          const groupStarts = [...String(part.instructions || "").matchAll(/Questions?\s+(\d+)/g)].map((m) => Number(m[1]));
          for (const q of new Set(groupStarts)) {
            const item = part.items.find((it) => it.number === q);
            if (!item || blockNums.has(q) || (part.mapImage && item.type === "map_labeling")) continue;
            assert.ok(
              typeof item.groupHeader === "string" && item.groupHeader.startsWith(`Questions ${q}`),
              `Part ${part.partNumber} Q${q} starts a question group but has no "Questions ${q}..." groupHeader`
            );
          }
        }
      });

      test("Reading has 3 passages, 40 unique items 1..40, all layout gaps match numbers, and grades 40/40", () => {
        const reading = data.skills.reading;
        assert.equal(reading.passages.length, 3);

        const numbers = [];
        for (const passage of reading.passages) {
          assert.ok(passage.paragraphs.length >= 6);
          for (const g of passage.groups) {
            for (const it of g.items) numbers.push(it.number);
            if (["matching_headings", "matching_features", "sentence_completion_endings"].includes(g.groupType)) {
              assert.ok(
                getReferenceOptions(g).length > 0,
                `${key} P${passage.passageNumber} (${g.groupType}) missing boxOptions for ReferenceBox`
              );
            }
            if (g.groupType === "summary_completion" && /list of words/i.test(g.instructions || "")) {
              assert.ok(getReferenceOptions(g).length > 0, `${key} P${passage.passageNumber} word-bank summary missing boxOptions`);
              assert.equal(isLetterChoiceGroup(g), true, `${key} P${passage.passageNumber} word-bank summary must enable letter select`);
            }
            const layout = getReadingGroupLayout(g);
            if (layout && layout !== "items") {
              const texts =
                layout === "summary"
                  ? g.summary.paragraphs
                  : layout === "notes"
                    ? g.notes.sections.flatMap((s) => s.lines)
                    : g.table.rows.flat();
              const gapNums = new Set();
              for (const t of texts) {
                for (const seg of parseGapText(String(t ?? ""))) {
                  if (seg.type === "gap") gapNums.add(seg.number);
                }
              }
              assert.deepEqual([...gapNums].sort((a, b) => a - b), [...g.numbers].sort((a, b) => a - b));
            }
          }
        }
        assert.deepEqual(numbers, Array.from({ length: 40 }, (_, i) => i + 1));

        const ans = buildAnswerMap(officialKeys[key].reading);
        const res = gradeReadingTest(reading, ans);
        assert.equal(res.correctCount, 40, `Expected 40/40 in ${key} reading, got ${res.correctCount}`);
        assert.equal(res.bandScore, 9.0);
      });

      test("Writing & Speaking modules have complete tasks, valid Task 1 image, and non-empty Speaking parts", () => {
        const { writing, speaking } = data.skills;
        assert.equal(writing.tasks.length, 2);
        assert.ok(fs.existsSync(path.join(PUBLIC_DIR, writing.tasks[0].image)), `Missing chart: ${writing.tasks[0].image}`);
        assert.ok(writing.tasks[0].prompt.length > 40);
        assert.ok(writing.tasks[1].prompt.length > 40);

        assert.equal(speaking.parts.length, 3);
        assert.ok(getPartQuestions(speaking.parts[0]).length >= 4);
        assert.ok(speaking.parts[1].prompt.includes("You should say:"));
        assert.ok(getPartQuestions(speaking.parts[2]).length >= 5);
      });
    });
  }

  test("Reading passages keep the book's titles and paragraph breaks", () => {
    const [t2p3] = cambridge13Test2.skills.reading.passages.slice(2);
    assert.equal(t2p3.paragraphs.length, 8);
    assert.match(t2p3.paragraphs[6].text, /by reaffirming the core values of your category\.$/);
    assert.match(t2p3.paragraphs[7].text, /^Trends – technological, economic, environmental, social, or political – that affect/);

    const [t4p3] = cambridge13Test4.skills.reading.passages.slice(2);
    assert.equal(t4p3.title, "Book Review");
    assert.match(t4p3.subtitle, /^The Happiness Industry: How the Government and Big Business Sold Us Well-Being\nBy William Davies$/);
  });

  test("All 20 Cambridge 13 Dictation/Transcript presets resolve, have MP3s, and load valid segments", async () => {
    assert.equal(CAMBRIDGE_13_LESSONS.length, 16);
    assert.equal(CAMBRIDGE_13_FULL_LESSONS.length, 4);
    const dataset = await DICTATION_DATASET_LOADERS[13]();

    for (const preset of [...CAMBRIDGE_13_LESSONS, ...CAMBRIDGE_13_FULL_LESSONS]) {
      assert.ok(fs.existsSync(path.join(PUBLIC_DIR, preset.audioUrl)), `Missing preset MP3: ${preset.audioUrl}`);
      assert.equal(findIeltsPresetByAudioUrl(preset.audioUrl)?.id, preset.id);
      assert.ok(dataset[preset.id]?.challenges?.length > 20, `Few segments for ${preset.id}`);

      for (const ch of dataset[preset.id].challenges) {
        assert.ok(ch.words && ch.words.length > 0, `Empty words in ${preset.id} ${ch.id}`);
      }

      const lesson = await loadIeltsAudioLesson(preset);
      assert.ok(lesson.total_challenges > 20);
      const syncLesson = buildIeltsAudioLesson(preset);
      assert.equal(syncLesson.total_challenges, lesson.total_challenges);
    }
  });
});
