import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { cambridge16DictationData as data } from "../src/data/ielts/cambridge16DictationData.js";
import { CAMBRIDGE_16_LESSONS } from "../src/constants/ieltsCambridge16Presets.js";

// Cam 16 lines used to carry estimated timings (fixed 0.35 s gaps), drifting by minutes from
// the recording, and the OCR'd audioscript mixed lines between parts. They are now timed
// from Whisper word timestamps of the real split audio (scratch/realign_cam16_dictation.py).

const partIds = Object.keys(data).filter((id) => /^cam16-t\d-s\d$/.test(id));
const toSeconds = (mmss) => {
  const [m, s] = mmss.split(":").map(Number);
  return m * 60 + s;
};
const findLine = (id, pattern) => data[id].challenges.find((c) => pattern.test(c.text));

describe("Cambridge 16 dictation: timings follow the recording", () => {
  test("has 16 parts and 4 full tests", () => {
    assert.equal(partIds.length, 16);
    for (let t = 1; t <= 4; t += 1) assert.ok(data[`cam16-t${t}-full`], `cam16-t${t}-full`);
  });

  test("each part's duration is the length of its audio file (preset mm:ss)", () => {
    for (const lesson of CAMBRIDGE_16_LESSONS) {
      const part = data[lesson.id];
      assert.ok(part, lesson.id);
      assert.ok(Math.abs(part.duration - toSeconds(lesson.duration)) <= 2, `${lesson.id}: ${part.duration}s vs ${lesson.duration}`);
    }
  });

  test("lines never overlap and stay inside the audio", () => {
    for (const id of partIds) {
      const part = data[id];
      part.challenges.forEach((c, i) => {
        assert.ok(c.time_start >= 0 && c.time_end > c.time_start, `${id}#${c.position} start/end`);
        assert.ok(c.time_end <= part.duration + 0.01, `${id}#${c.position} ends at ${c.time_end} > ${part.duration}`);
        if (i > 0) assert.ok(c.time_start >= part.challenges[i - 1].time_end, `${id}#${c.position} overlaps the previous line`);
      });
    }
  });

  test("the transcript covers the whole recording, from the opening to the closing rubric", () => {
    for (const id of partIds) {
      const { challenges, duration } = data[id];
      assert.ok(challenges[0].time_start < 3, `${id} starts at ${challenges[0].time_start}s`);
      assert.ok(duration - challenges.at(-1).time_end < 75, `${id} stops at ${challenges.at(-1).time_end}s of ${duration}s`);
      assert.match(challenges.at(-1).text, /answers|listening test|answer sheet/i, `${id} ends with the closing rubric`);
    }
  });

  test("lines are not spread on a fixed estimated grid (0.35 s gaps)", () => {
    for (const id of partIds) {
      const gaps = data[id].challenges.slice(1).map((c, i) => Math.round((c.time_start - data[id].challenges[i].time_end) * 100));
      const fixed = gaps.filter((g) => g === 35).length;
      assert.ok(fixed < gaps.length / 4, `${id}: ${fixed}/${gaps.length} gaps are exactly 0.35 s`);
    }
  });

  test("full tests are their parts offset by the real part durations", () => {
    for (let t = 1; t <= 4; t += 1) {
      const full = data[`cam16-t${t}-full`];
      const parts = [1, 2, 3, 4].map((p) => data[`cam16-t${t}-s${p}`]);
      const sum = parts.reduce((acc, p) => acc + p.duration, 0);
      assert.ok(Math.abs(full.duration - sum) < 0.05, `cam16-t${t}-full duration`);
      assert.equal(full.challenges.length, parts.reduce((acc, p) => acc + p.challenges.length, 0));
    }
  });
});

describe("Cambridge 16 dictation: reported lines sit where they are spoken", () => {
  test("Test 4 Part 1: 'Chervil Cottage' is spoken around 02:39, not 01:52", () => {
    const line = findLine("cam16-t4-s1", /calling Chervil Cottage/);
    assert.ok(line, "Chervil Cottage line exists");
    assert.ok(line.time_start > 150 && line.time_start < 170, `starts at ${line.time_start}s`);
    const budget = findLine("cam16-t4-s1", /budgeted up to £500/);
    assert.ok(budget && budget.time_start > 150 && budget.time_start < line.time_start, "£500 line precedes it");
  });

  test("Test 4 Part 1: the spelling follows 'What was that again?'", () => {
    const again = findLine("cam16-t4-s1", /what was that again\?/i);
    const spelling = findLine("cam16-t4-s1", /C-H-E-R-V for Victor I-L/);
    assert.ok(again && spelling && spelling.time_start > again.time_end - 0.01);
  });

  test("Test 2 Part 1: the basic service costs £195 (OCR read 'El 95')", () => {
    assert.ok(findLine("cam16-t2-s1", /We charge £195 for 300 to 400 photos for the basic service\./));
  });

  test("British spellings of the book are kept (Whisper writes US ones)", () => {
    assert.ok(findLine("cam16-t1-s4", /neighbours/));
    assert.ok(findLine("cam16-t3-s4", /practised/));
  });

  test("Test 1 Part 1: 'Fradstone' and 'Grasford' keep the book spelling", () => {
    assert.ok(findLine("cam16-t1-s1", /Fradstone Industrial Estate/));
    assert.ok(findLine("cam16-t1-s1", /Grasford/));
  });
});

describe("Cambridge 16 dictation: text belongs to its own part", () => {
  test("the Part 2 council speech is no longer appended to Test 4 Part 1", () => {
    assert.equal(findLine("cam16-t4-s1", /traffic and highways/), undefined);
    assert.ok(findLine("cam16-t4-s2", /traffic and highways/));
  });

  test("no sentence of 6+ words is repeated in the next part", () => {
    for (let t = 1; t <= 4; t += 1) {
      for (let p = 1; p <= 3; p += 1) {
        const next = new Set(data[`cam16-t${t}-s${p + 1}`].challenges.map((c) => c.text));
        for (const c of data[`cam16-t${t}-s${p}`].challenges) {
          if (c.text.split(/\s+/).length >= 6) assert.ok(!next.has(c.text), `cam16-t${t}-s${p} and s${p + 1}: "${c.text}"`);
        }
      }
    }
  });

  test("no OCR noise: question markers, page numbers, 0K, E50", () => {
    const noise = /\bQI\b|\bQIO\b|\bQli\b|\bQ\d{1,2}\b|\b0K\b|\bE ?\d|\bEl \d|\biObs\b|\bIow\b|\d{3} Test [I1-4]\b|\b(maior|iustify|obiectively|mornin)\b/;
    for (const id of partIds) {
      for (const c of data[id].challenges) assert.doesNotMatch(c.text, noise, `${id}#${c.position}: ${c.text}`);
    }
  });
});
