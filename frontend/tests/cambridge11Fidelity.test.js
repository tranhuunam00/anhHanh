import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import officialKeys from "../src/data/ielts/cambridge11_official_keys.json" with { type: "json" };
import { IELTS_TESTS, createCambridgeBookTests } from "../src/data/ielts/index.js";
import { cambridge11Test1 } from "../src/data/ielts/cambridge11Test1Data.js";
import { cambridge11Test2 } from "../src/data/ielts/cambridge11Test2Data.js";
import { cambridge11Test3 } from "../src/data/ielts/cambridge11Test3Data.js";
import { cambridge11Test4 } from "../src/data/ielts/cambridge11Test4Data.js";
import { gradeListeningTest, gradeReadingTest } from "../src/utils/ieltsScoring.js";
import { usesDataDrivenListeningRenderer } from "../src/utils/ieltsListeningRendererRouting.js";
import { usesDataDrivenReadingRenderer } from "../src/utils/ieltsReadingRendererRouting.js";
import { getReadingGroupLayout, parseGapText, getReferenceOptions, isLetterChoiceGroup } from "../src/utils/ieltsReadingLayoutUtils.js";
import { extractAllHandledQuestionNumbers } from "../src/utils/ieltsListeningBlockUtils.js";
import { normalizeListeningPart } from "../src/utils/ieltsListeningPartNormalizer.js";
import { getPartQuestions } from "../src/utils/ieltsSpeakingUtils.js";
import { CAMBRIDGE_11_LESSONS, CAMBRIDGE_11_FULL_LESSONS } from "../src/constants/ieltsCambridge11Presets.js";
import { findIeltsPresetByAudioUrl } from "../src/utils/ieltsPresetResolver.js";
import { DICTATION_DATASET_LOADERS, loadIeltsAudioLesson } from "../src/utils/ieltsDictationDataLoader.js";
import { buildIeltsAudioLesson } from "../src/utils/ieltsDictationChallengeBuilder.js";

const TESTS = [
  { key: "test1", data: cambridge11Test1 },
  { key: "test2", data: cambridge11Test2 },
  { key: "test3", data: cambridge11Test3 },
  { key: "test4", data: cambridge11Test4 },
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
      const withoutParens = String(raw).replace(/\(([^)]*)\)/g, "$1").replace(/\s+/g, " ").trim();
      ans[q] = withoutParens.split("/")[0].trim();
    }
  }
  return ans;
}

function collectListeningBlockNumbers(part) {
  return extractAllHandledQuestionNumbers(normalizeListeningPart(part));
}

describe("createCambridgeBookTests helper", () => {
  test("creates well-formed test metadata entries", () => {
    const dummy = { id: "x" };
    const list = createCambridgeBookTests(11, [["Trang 10 - 32", dummy]]);
    assert.equal(list.length, 1);
    assert.deepEqual(list[0], {
      id: "cambridge-11-test-1",
      title: "Cambridge IELTS 11 - Test 1",
      badge: "Đầy đủ 4 kỹ năng",
      book: "Cambridge 11",
      testNumber: 1,
      pages: "Trang 10 - 32",
      audioAvailable: true,
      data: dummy,
    });
    assert.deepEqual(createCambridgeBookTests(11, []), []);
  });

  test("rejects invalid bookNumber or non-array entries", () => {
    assert.throws(() => createCambridgeBookTests(0, []), RangeError);
    assert.throws(() => createCambridgeBookTests(-5, []), RangeError);
    assert.throws(() => createCambridgeBookTests(11.5, []), RangeError);
    assert.throws(() => createCambridgeBookTests("11", []), RangeError);
    assert.throws(() => createCambridgeBookTests(11, null), TypeError);
    assert.throws(() => createCambridgeBookTests(11, "bad"), TypeError);
  });
});

describe("Cambridge IELTS 11 - Full 4-Test Fidelity & Dictation Integration", () => {
  test("All 4 Cam 11 tests are registered in IELTS_TESTS and routed to data-driven renderers", () => {
    for (let t = 1; t <= 4; t++) {
      const id = `cambridge-11-test-${t}`;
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
            if (it.type === "fill_notes" || it.type === "fill_table" || (it.type === "matching" && part.flowchartBlock)) {
              assert.ok(
                blockNums.has(it.number),
                `Part ${part.partNumber} Q${it.number} is not drawn inside a note/form/table/flow-chart block`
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

      test("Every question group drawn as plain items opens with its Questions header", () => {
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

      test("Reading has 3 passages, 40 unique items 1..40, valid diagrams, matching gaps, and grades 40/40", () => {
        const reading = data.skills.reading;
        assert.equal(reading.passages.length, 3);

        const numbers = [];
        for (const passage of reading.passages) {
          assert.ok(passage.paragraphs.length >= 5, `${key} P${passage.passageNumber} too few paragraphs`);
          for (const g of passage.groups) {
            for (const it of g.items) numbers.push(it.number);
            if (g.imageUrl) {
              assert.ok(fs.existsSync(path.join(PUBLIC_DIR, g.imageUrl)), `Missing reading diagram: ${g.imageUrl}`);
            }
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

  test("Official Cambridge 11 Erratum (Page 143) fixes are applied in Speaking Test 1 and Reading Test 4", () => {
    const t1s3 = cambridge11Test1.skills.speaking.parts[2].topics[0].questions[1].question;
    assert.match(t1s3, /advantages of living in a house/);
    assert.doesNotMatch(t1s3, /advantates/);

    const t4r = officialKeys.test4.reading;
    assert.equal(t4r["9"], "B");
    assert.equal(t4r["19"], "TRUE");
    assert.equal(t4r["21"], "NOT GIVEN");
    assert.equal(t4r["22"], "TRUE");
    assert.equal(t4r["23"], "FALSE");
    assert.equal(t4r["24"], "C");
    assert.equal(t4r["25"], "A");
    assert.equal(t4r["26"], "E");
  });

  test("Reading passages preserve PDF titles, subtitles, paragraph IDs, and diagram images", () => {
    const t1p3 = cambridge11Test1.skills.reading.passages[2];
    assert.equal(t1p3.paragraphs.map((p) => p.id).join(""), "ABCDEFGH");

    const t2p2 = cambridge11Test2.skills.reading.passages[1];
    assert.equal(t2p2.paragraphs.map((p) => p.id).join(""), "ABCDEFG");

    const t3p3 = cambridge11Test3.skills.reading.passages[2];
    assert.equal(t3p3.paragraphs.map((p) => p.id).join(""), "ABCDEFG");

    const t4p3 = cambridge11Test4.skills.reading.passages[2];
    assert.equal(t4p3.paragraphs.map((p) => p.id).join(""), "ABCDEF");
    assert.match(t4p3.paragraphs[4].text, /şehirliliştiremediklerimizdensiniz/);
  });

  test("All 12 Reading passages have zero PDF watermark leaks and zero OCR typos", () => {
    for (const { key, data } of TESTS) {
      for (const passage of data.skills.reading.passages) {
        const text = passage.paragraphs.map((p) => p.text).join(" ");
        assert.doesNotMatch(
          text,
          /(?:BREAKUP|IREAKUP|foodIELTS|'ASTER|\bMASTER\b)/,
          `${key} P${passage.passageNumber} contains PDF watermark artifact`
        );
        assert.doesNotMatch(
          text,
          /\b(?:för|enoinecring|nyajor|volunr|dcpositcd)\b/,
          `${key} P${passage.passageNumber} contains OCR typo`
        );
      }
    }
    const t1p1 = cambridge11Test1.skills.reading.passages[0].paragraphs.map((p) => p.text).join(" ");
    assert.match(t1p1, /sacrificed for horizontal farming\./);
    assert.match(t1p1, /subject our food-bearing plants/);
    assert.match(t1p1, /reducing the efficiency of the system\./);

    const t1p2 = cambridge11Test1.skills.reading.passages[1].paragraphs[5].text;
    assert.match(t1p2, /outer arms of the Wheel, which begin/);

    const t1p3 = cambridge11Test1.skills.reading.passages[2].paragraphs.map((p) => p.text).join(" ");
    assert.match(t1p3, /making major strides/);
    assert.match(t1p3, /volume of carbon dioxide/);
    assert.match(t1p3, /alternative of geo-engineering/);
    assert.match(t1p3, /aircraft having deposited dry ice/);
  });

  test("All 20 Cambridge 11 Dictation/Transcript presets resolve, have MP3s, and load valid segments", async () => {
    assert.equal(CAMBRIDGE_11_LESSONS.length, 16);
    assert.equal(CAMBRIDGE_11_FULL_LESSONS.length, 4);
    const dataset = await DICTATION_DATASET_LOADERS[11]();

    for (const preset of [...CAMBRIDGE_11_LESSONS, ...CAMBRIDGE_11_FULL_LESSONS]) {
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
