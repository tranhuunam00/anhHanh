import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { cambridge15DictationData as data } from "../src/data/ielts/cambridge15DictationData.js";
import { CAMBRIDGE_15_LESSONS } from "../src/constants/ieltsCambridge15Presets.js";

// Cam 15 lines were raw Whisper segments: whole stretches of dialogue were skipped,
// "Thank you." was invented over the silent reading pauses and segments ran across
// those pauses. They are now rebuilt from Whisper word timestamps of the split audio
// (scratch/realign_cam16_dictation.py --book 15).

const REBUILT_TESTS = [1, 2, 3, 4];
const allPartIds = Object.keys(data).filter((id) => /^cam15-t\d-s\d$/.test(id));
const partIds = allPartIds.filter((id) => REBUILT_TESTS.includes(Number(id[7])));
const FILLER = /^(thank you|thanks|you|bye)[.!]?$/i;
const linesBetween = (id, from, to) => data[id].challenges.filter((c) => c.time_start >= from && c.time_start < to);

describe("Cambridge 15 dictation: timings follow the recording", () => {
  test("has 16 parts and 4 full tests", () => {
    assert.equal(allPartIds.length, 16);
    assert.equal(partIds.length, REBUILT_TESTS.length * 4);
    for (let t = 1; t <= 4; t += 1) assert.ok(data[`cam15-t${t}-full`], `cam15-t${t}-full`);
  });

  test("every preset part has its transcript", () => {
    for (const lesson of CAMBRIDGE_15_LESSONS) assert.ok(data[lesson.id]?.challenges.length > 20, lesson.id);
  });

  test("lines never overlap, stay inside the audio and never span a long silence", () => {
    for (const id of partIds) {
      const part = data[id];
      part.challenges.forEach((c, i) => {
        assert.ok(c.time_start >= 0 && c.time_end > c.time_start, `${id}#${c.position} start/end`);
        assert.ok(c.time_end <= part.duration + 0.01, `${id}#${c.position} ends after the audio`);
        assert.ok(c.time_end - c.time_start <= 20, `${id}#${c.position} lasts ${(c.time_end - c.time_start).toFixed(1)}s`);
        if (i > 0) assert.ok(c.time_start >= part.challenges[i - 1].time_end, `${id}#${c.position} overlaps the previous line`);
      });
    }
  });

  test("the transcript covers the whole recording", () => {
    for (const id of partIds) {
      const { challenges, duration } = data[id];
      assert.ok(challenges[0].time_start < 3, `${id} starts at ${challenges[0].time_start}s`);
      assert.ok(duration - challenges.at(-1).time_end < 75, `${id} stops at ${challenges.at(-1).time_end}s of ${duration}s`);
    }
  });

  test("no invented 'Thank you.' stretched over a pause", () => {
    for (const id of partIds) {
      for (const c of data[id].challenges) {
        assert.ok(!(FILLER.test(c.text.trim()) && c.time_end - c.time_start > 3), `${id}#${c.position}: "${c.text}"`);
      }
    }
  });

  test("full tests are their parts offset by the part durations", () => {
    for (const t of REBUILT_TESTS) {
      const full = data[`cam15-t${t}-full`];
      const parts = [1, 2, 3, 4].map((p) => data[`cam15-t${t}-s${p}`]);
      assert.ok(Math.abs(full.duration - parts.reduce((acc, p) => acc + p.duration, 0)) < 0.05, `cam15-t${t}-full duration`);
      let offset = 0;
      const expected = [];
      parts.forEach((p) => {
        p.challenges.forEach((c) => expected.push([c.text, Math.round((c.time_start + offset) * 100) / 100]));
        offset += p.duration;
      });
      assert.deepEqual(full.challenges.map((c) => [c.text, c.time_start]), expected, `cam15-t${t}-full`);
      assert.match(full.challenges.at(-1).translation, /^\[Task 4 • Câu \d+\]/);
    }
  });
});

describe("Cambridge 15 dictation: previously skipped dialogue is present", () => {
  test("Test 1 Part 1 has the dialogue at 04:59-05:11", () => {
    assert.ok(linesBetween("cam15-t1-s1", 297, 311).length >= 1);
  });

  test("Test 3 Part 2 has the speech at 01:11-01:30", () => {
    assert.ok(linesBetween("cam15-t3-s2", 71, 90).length >= 2);
  });

  test("Test 4 Part 1 has the dialogue at 01:37-02:00", () => {
    assert.ok(linesBetween("cam15-t4-s1", 97, 120).length >= 3);
  });
});

describe("Cambridge 15 dictation: spelt-out answers are written the way they are spelt", () => {
  test("Test 1 Part 1: Becky Jamieson (J-A-M-I-E-S-O-N)", () => {
    const text = data["cam15-t1-s1"].challenges.map((c) => c.text).join(" ");
    assert.match(text, /Becky Jamieson\./);
    assert.doesNotMatch(text, /Jameson/);
  });

  test("Test 4 Part 1: Staunfirth is said, then spelt, and the spelling line lasts until it ends", () => {
    const lines = data["cam15-t4-s1"].challenges;
    const name = lines.findIndex((c) => c.text === "Staunfirth, where I live.");
    assert.ok(name > 0, "station name line");
    const spelling = lines[name + 2];
    assert.match(spelling.text, /^S-T-A-U-N-F-I-R-T-H\?$/);
    assert.ok(spelling.time_end > 158.9, `spelling ends at ${spelling.time_end}s`);
  });
});

describe("Cambridge 15 dictation: no word written twice across a Whisper seam", () => {
  test("'assistant assistant', '£23.70 70', 'choice choice' are gone", () => {
    const seamRepeat = /\b(assistant|choice)[.,]? \1\b|£23\.70\.? 70\b/i;
    for (const id of partIds) {
      for (const c of data[id].challenges) assert.doesNotMatch(c.text, seamRepeat, `${id}#${c.position}: ${c.text}`);
    }
  });
});
