import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { cambridge13DictationData as data } from "../src/data/ielts/cambridge13DictationData.js";
import { CAMBRIDGE_13_LESSONS } from "../src/constants/ieltsCambridge13Presets.js";

// Cam 13 lines come from Whisper word timestamps. Their wording was then checked against the
// printed audioscripts (book pages 97-116): names, answers, British spelling and the words
// Whisper dropped or misheard follow the book, the timings stay those of the recording.

const partIds = Object.keys(data).filter((id) => /^cam13-t\d-s\d$/.test(id));
const FILLER = /^(thank you|thanks|you|bye)[.!]?$/i;
const partText = (id) => data[id].challenges.map((c) => c.text).join(" ");
const allPartsText = () => partIds.map(partText).join(" ");

describe("Cambridge 13 dictation: timings follow the recording", () => {
  test("has 16 parts and 4 full tests", () => {
    assert.equal(partIds.length, 16);
    for (let t = 1; t <= 4; t += 1) assert.ok(data[`cam13-t${t}-full`], `cam13-t${t}-full`);
  });

  test("every preset part has its transcript", () => {
    for (const lesson of CAMBRIDGE_13_LESSONS) assert.ok(data[lesson.id]?.challenges.length > 20, lesson.id);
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
      const full = data[`cam13-t${t}-full`];
      const parts = [1, 2, 3, 4].map((p) => data[`cam13-t${t}-s${p}`]);
      assert.ok(Math.abs(full.duration - parts.reduce((acc, p) => acc + p.duration, 0)) < 0.05, `cam13-t${t}-full duration`);
      let offset = 0;
      const expected = [];
      parts.forEach((p) => {
        p.challenges.forEach((c) => expected.push([c.text, Math.round((c.time_start + offset) * 100) / 100]));
        offset += p.duration;
      });
      assert.deepEqual(full.challenges.map((c) => [c.text, c.time_start]), expected, `cam13-t${t}-full`);
      assert.equal(full.total_challenges, full.challenges.length);
      assert.match(full.challenges.at(-1).translation, /^\[Task 4 • Câu \d+\]/);
    }
  });
});

describe("Cambridge 13 dictation: answers are spelt the way the audioscript prints them", () => {
  test("Test 1 Part 1: The Arretsa Centre (A-R-R-E-T-S-A) and the Food Studio", () => {
    const text = partText("cam13-t1-s1");
    assert.match(text, /It's called The Arretsa Centre\. That's spelled A-R-R-E-T-S-A\./);
    assert.match(text, /popular one is at the Food Studio\./);
    assert.doesNotMatch(text, /Arezza/);
  });

  test("Test 2 Part 1: Jerriz (J-E-R-R-I-Z) and the prices in dollars", () => {
    const text = partText("cam13-t2-s1");
    assert.match(text, /They're called Jerriz\. That's J-E-R-R-I-Z\./);
    assert.match(text, /That costs 260 dollars/);
    assert.match(text, /They also provide insurance/);
    assert.doesNotMatch(text, /Jerries|\$/);
  });

  test("Test 3 Part 1: Hadham, 850 pounds and the café", () => {
    const text = partText("cam13-t3-s1");
    assert.match(text, /take a bus to Hadham/);
    assert.match(text, /reasonable for 850 pounds per month/);
    assert.match(text, /meet you in the café outside/);
  });

  test("Test 1 Part 4 and Test 3 Part 4: researchers' names", () => {
    const t1 = partText("cam13-t1-s4");
    assert.match(t1, /Emilie Snell-Rood/);
    assert.match(t1, /Catarina Miranda/);
    assert.match(t1, /Sarah Partan/);
    assert.match(partText("cam13-t3-s4"), /Michael Freake at Flinders University/);
  });

  test("Test 4 Part 2: Mount Frenner and the ski trails", () => {
    const text = partText("cam13-t4-s2");
    assert.equal((text.match(/Mount Frenner/g) || []).length, 2);
    assert.match(text, /Stony Trail's a good choice/);
    assert.match(text, /And finally, Loser's Trail\./);
    assert.doesNotMatch(text, /Frenna|Stoney/);
  });

  test("words Whisper dropped or misheard are back", () => {
    assert.match(partText("cam13-t2-s4"), /Unlike episodic memory, semantic memory isn't dependent/);
    assert.match(partText("cam13-t2-s4"), /The degree to which you can successfully encode/);
    assert.match(partText("cam13-t3-s3"), /I'd thought if it's a legal food colouring/);
    assert.match(partText("cam13-t3-s3"), /Logwood\. That was quite complicated\./);
    assert.match(partText("cam13-t3-s3"), /Tartrazine\? Yeah\./);
    assert.doesNotMatch(partText("cam13-t4-s3"), /(^|[.?!] )Know\./);
    assert.match(partText("cam13-t4-s3"), /I know\. I'd at least have expected them/);
    assert.ok(!data["cam13-t1-s2"].challenges.some((c) => c.text === "The."), "stray 'The.' line removed");
  });

  test("British spelling, 'OK' and printed number words, as in the book", () => {
    const text = allPartsText();
    assert.doesNotMatch(text, /\b(Okay|okay|behavior|urbanized|colonized|colonization|stabilized|recognized|coloring|Center)\b/);
    assert.doesNotMatch(text, /\bprogram\b/);
    assert.doesNotMatch(text, /\d%|\d(am|pm)\b|\d{2}th century/);
    assert.match(partText("cam13-t4-s4"), /In the early sixteenth century/);
    assert.match(partText("cam13-t1-s3"), /only ten percent of our final mark/);
  });
});
