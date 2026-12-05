import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { cambridge12DictationData as data } from "../src/data/ielts/cambridge12DictationData.js";
import { CAMBRIDGE_12_LESSONS } from "../src/constants/ieltsCambridge12Presets.js";

// Cam 12 lines come from Whisper word timestamps. Their wording was then checked against the
// printed audioscripts (book Tests 5-8, PDF pages 87-107): names, answers, British spelling,
// printed numbers and the words Whisper dropped or misheard follow the book; timings stay
// those of the recording.

const partIds = Object.keys(data).filter((id) => /^cam12-t\d-s\d$/.test(id));
const FILLER = /^(thank you|thanks|you|bye)[.!]?$/i;
const partText = (id) => data[id].challenges.map((c) => c.text).join(" ");
const allPartsText = () => partIds.map(partText).join(" ");

describe("Cambridge 12 dictation: timings follow the recording", () => {
  test("has 16 parts and 4 full tests", () => {
    assert.equal(partIds.length, 16);
    for (let t = 1; t <= 4; t += 1) assert.ok(data[`cam12-t${t}-full`], `cam12-t${t}-full`);
  });

  test("every preset part has its transcript", () => {
    for (const lesson of CAMBRIDGE_12_LESSONS) assert.ok(data[lesson.id]?.challenges.length > 20, lesson.id);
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

  test("ids, positions, words and translations follow each line", () => {
    for (const id of partIds) {
      const part = data[id];
      assert.equal(part.total_challenges, part.challenges.length, `${id} total_challenges`);
      part.challenges.forEach((c, i) => {
        assert.equal(c.position, i + 1, `${id} position ${i + 1}`);
        assert.equal(c.id, `${id}-c${i + 1}`);
        assert.equal(c.translation, `[Câu ${c.position}] ${c.text}`);
        assert.ok(c.words.length > 0, `${c.id} has words`);
        c.words.forEach((w, k) => {
          assert.equal(w.id, `${c.id}-w${k}`);
          assert.match(w.word, /\w/, `${c.id} word ${k} is not punctuation`);
        });
      });
    }
  });

  test("full tests are their parts offset by the part durations", () => {
    for (let t = 1; t <= 4; t += 1) {
      const full = data[`cam12-t${t}-full`];
      const parts = [1, 2, 3, 4].map((p) => data[`cam12-t${t}-s${p}`]);
      assert.ok(Math.abs(full.duration - parts.reduce((acc, p) => acc + p.duration, 0)) < 0.05, `cam12-t${t}-full duration`);
      let offset = 0;
      const expected = [];
      parts.forEach((p) => {
        p.challenges.forEach((c) => expected.push([c.text, Math.round((c.time_start + offset) * 100) / 100]));
        offset += p.duration;
      });
      assert.deepEqual(full.challenges.map((c) => [c.text, c.time_start]), expected, `cam12-t${t}-full`);
      assert.equal(full.total_challenges, full.challenges.length);
      full.challenges.forEach((c, i) => assert.equal(c.id, `cam12-t${t}-full-c${i + 1}`));
      assert.match(full.challenges.at(-1).translation, /^\[Task 4 • Câu \d+\]/);
    }
  });
});

describe("Cambridge 12 dictation: answers are spelt the way the audioscript prints them", () => {
  test("Test 1 Part 1: Ratchesons, the $117 fare and the printed numbers", () => {
    const text = partText("cam12-t1-s1");
    assert.match(text, /It's called Ratchesons\./);
    assert.match(text, /R-A-T-C-H-E-S-O-N-S\./);
    assert.match(text, /for the cruise with farm tour, that's \$117\./);
    assert.match(text, /My daughter's fifteen and my son's seven\./);
    assert.match(text, /a visit to the Country Farm\./);
    assert.match(text, /a café or something on board/);
    assert.doesNotMatch(text, /Ratchison|a hundred years old/);
  });

  test("Test 4 Part 1: Arbuthnot Place and the postcode DG7 4PH", () => {
    const text = partText("cam12-t4-s1");
    assert.match(text, /27 Arbuthnot Place – A-R-B-U-T-H-N-O-T – Place, Dumfries\./);
    assert.match(text, /DG7 4PH\./);
    assert.match(text, /Was that P Papa or B Bravo\? P Papa\./);
    assert.match(text, /on October the 2nd, and I'm available from May the 1st/);
    assert.doesNotMatch(text, /Buffnot|D-G-7|Pea Papa/);
    assert.match(text, /I'll be free for five months\. My job is due to start/, "stray 'Yes.' line removed");
  });

  test("speakers' and people's names", () => {
    const t1s3 = partText("cam12-t1-s3");
    assert.match(t1s3, /called Trudie and Stewart/);
    assert.match(t1s3, /OK, Stewart\. We need/);
    assert.doesNotMatch(t1s3, /Trudy|Stuart/);
    assert.match(partText("cam12-t2-s1"), /It's about Helen Tungate\./);
    assert.equal((partText("cam12-t2-s2").match(/Claus/g) || []).length, 2);
    assert.doesNotMatch(partText("cam12-t2-s2"), /Klaus|€/);
    assert.match(partText("cam12-t3-s4"), /Claire Varian-Ramos/);
    assert.match(partText("cam12-t4-s3"), /start with Giannetti, who's a professor/);
    assert.match(partText("cam12-t4-s3"), /Rachel Malchow\./);
    assert.equal((partText("cam12-t4-s2").match(/Sheepmarket/g) || []).length, 6);
    assert.doesNotMatch(partText("cam12-t4-s2"), /[Ss]heep [Mm]arket|apartment store/);
  });

  test("words Whisper dropped or misheard are back", () => {
    assert.match(partText("cam12-t1-s2"), /That's Emma and Jake, isn't it\?/);
    assert.match(partText("cam12-t1-s2"), /for you all today – we don't have any tables free/);
    assert.match(partText("cam12-t1-s4"), /Collaboration, hard work, creativity and excellence\./);
    assert.match(partText("cam12-t1-s4"), /Creativity needs to be targeted/);
    assert.match(partText("cam12-t1-s4"), /In business, being first with a product/);
    assert.match(partText("cam12-t3-s1"), /Really\? Yes, but that's only for the over-60s/);
    assert.match(partText("cam12-t3-s4"), /the effects of mercury on bird song\. Now, the process of song learning/);
    assert.match(partText("cam12-t4-s4"), /What's needed is for noise in cities/);
    assert.match(partText("cam12-t4-s4"), /If we acknowledge this, then we urgently need/);
  });

  test("British spelling, 'OK' and printed numbers, as in the book", () => {
    const text = allPartsText();
    assert.doesNotMatch(text, /\b(Okay|okay|behavior|organize|organizes|specialized|personalized|centers?|whitewater)\b/);
    assert.doesNotMatch(text, /\d%/);
    assert.match(partText("cam12-t1-s4"), /share of 29 percent, .*only 13 percent,/s);
    assert.match(partText("cam12-t3-s2"), /an individual programme\./);
    assert.match(partText("cam12-t2-s3"), /Danish television programmes/);
    assert.match(partText("cam12-t2-s2"), /150 euros a night/);
    assert.match(partText("cam12-t2-s2"), /marks the fifty years/);
  });
});
