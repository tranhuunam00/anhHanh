import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { cambridge14DictationData as data } from "../src/data/ielts/cambridge14DictationData.js";
import { CAMBRIDGE_14_LESSONS } from "../src/constants/ieltsCambridge14Presets.js";

// Cam 14 lines were raw Whisper segments: some dialogue was skipped (Test 2 Part 1 at
// 01:37-01:56) and segments ran across the silent reading pauses (20+ s lines). They are
// now rebuilt from Whisper word timestamps of the split audio
// (scratch/realign_cam16_dictation.py --book 14).

const partIds = Object.keys(data).filter((id) => /^cam14-t\d-s\d$/.test(id));
const FILLER = /^(thank you|thanks|you|bye)[.!]?$/i;
const linesBetween = (id, from, to) => data[id].challenges.filter((c) => c.time_start >= from && c.time_start < to);
const partText = (id) => data[id].challenges.map((c) => c.text).join(" ");

describe("Cambridge 14 dictation: timings follow the recording", () => {
  test("has 16 parts and 4 full tests", () => {
    assert.equal(partIds.length, 16);
    for (let t = 1; t <= 4; t += 1) assert.ok(data[`cam14-t${t}-full`], `cam14-t${t}-full`);
  });

  test("every preset part has its transcript", () => {
    for (const lesson of CAMBRIDGE_14_LESSONS) assert.ok(data[lesson.id]?.challenges.length > 20, lesson.id);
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
      // Cam 14 parts open with up to ~5 s of silence (Test 1 Part 4 speaks first at 5.2 s)
      assert.ok(challenges[0].time_start < 6, `${id} starts at ${challenges[0].time_start}s`);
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
    for (let t = 1; t <= 4; t += 1) {
      const full = data[`cam14-t${t}-full`];
      const parts = [1, 2, 3, 4].map((p) => data[`cam14-t${t}-s${p}`]);
      assert.ok(Math.abs(full.duration - parts.reduce((acc, p) => acc + p.duration, 0)) < 0.05, `cam14-t${t}-full duration`);
      let offset = 0;
      const expected = [];
      parts.forEach((p) => {
        p.challenges.forEach((c) => expected.push([c.text, Math.round((c.time_start + offset) * 100) / 100]));
        offset += p.duration;
      });
      assert.deepEqual(full.challenges.map((c) => [c.text, c.time_start]), expected, `cam14-t${t}-full`);
      assert.match(full.challenges.at(-1).translation, /^\[Task 4 • Câu \d+\]/);
    }
  });
});

describe("Cambridge 14 dictation: previously skipped dialogue is present", () => {
  test("Test 2 Part 1 has the start of the clinic conversation (01:37-01:56)", () => {
    const lines = linesBetween("cam14-t2-s1", 96, 117);
    assert.ok(lines.length >= 5, `${lines.length} lines`);
    assert.ok(lines.some((c) => /Carl Rogers/.test(c.text)));
  });

  test("Test 4 Part 3 has 'Another one I've read is War Horse.' (06:43)", () => {
    assert.ok(linesBetween("cam14-t4-s3", 400, 408).some((c) => /War Horse/.test(c.text)));
  });
});

describe("Cambridge 14 dictation: answers are written the way they are spoken and spelt", () => {
  test("Test 2 Part 1: Cawley Life Insurance (C-A-W-L-E-Y)", () => {
    const text = partText("cam14-t2-s1");
    assert.match(text, /It's Cawley Life Insurance\. That's C-A-W-L-E-Y\./);
    assert.doesNotMatch(text, /Kali/);
  });

  test("Test 1 Part 1: the crime reference number 87954 82361", () => {
    assert.match(partText("cam14-t1-s1"), /10 digits: 87954 82361\./);
  });

  test("Test 3 Part 1: the Tesla Room is spelt T-E-S-L-A", () => {
    assert.match(partText("cam14-t3-s1"), /Tesla, that's spelled T-E-S-L-A\./);
  });
});
