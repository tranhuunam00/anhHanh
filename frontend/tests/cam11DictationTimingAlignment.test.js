import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { cambridge11DictationData as data } from "../src/data/ielts/cambridge11DictationData.js";
import { CAMBRIDGE_11_LESSONS } from "../src/constants/ieltsCambridge11Presets.js";

// Cam 11 lines follow the exact recording timings (Whisper word timestamps + waveform
// silence trimming). Wording, names, answers, British spelling and printed numbers
// match the official Cambridge IELTS 11 printed audioscripts (PDF pages 103–123).

const partIds = Object.keys(data).filter((id) => /^cam11-t\d-s\d$/.test(id));
const FILLER = /^(thank you|thanks|you|bye)[.!]?$/i;
const partText = (id) => data[id].challenges.map((c) => c.text).join(" ");
const allPartsText = () => partIds.map(partText).join(" ");

describe("Cambridge 11 dictation: timings follow the recording", () => {
  test("has 16 parts and 4 full tests", () => {
    assert.equal(partIds.length, 16);
    for (let t = 1; t <= 4; t += 1) {
      assert.ok(data[`cam11-t${t}-full`], `cam11-t${t}-full`);
    }
  });

  test("every preset part has its transcript", () => {
    for (const lesson of CAMBRIDGE_11_LESSONS) {
      assert.ok(data[lesson.id]?.challenges.length > 20, lesson.id);
    }
  });

  test("lines never overlap, stay inside the audio and never span a long silence", () => {
    for (const id of partIds) {
      const part = data[id];
      part.challenges.forEach((c, i) => {
        assert.ok(c.time_start >= 0 && c.time_end > c.time_start, `${id}#${c.position} start/end`);
        assert.ok(c.time_end <= part.duration + 0.01, `${id}#${c.position} ends after the audio`);
        assert.ok(
          c.time_end - c.time_start <= 20,
          `${id}#${c.position} lasts ${(c.time_end - c.time_start).toFixed(1)}s`
        );
        if (i > 0) {
          assert.ok(
            c.time_start >= part.challenges[i - 1].time_end,
            `${id}#${c.position} overlaps the previous line`
          );
        }
      });
    }
  });

  test("the transcript covers the whole recording", () => {
    for (const id of partIds) {
      const { challenges, duration } = data[id];
      assert.ok(challenges[0].time_start < 6, `${id} starts at ${challenges[0].time_start}s`);
      assert.ok(
        duration - challenges.at(-1).time_end < 75,
        `${id} stops at ${challenges.at(-1).time_end}s of ${duration}s`
      );
    }
  });

  test("no invented 'Thank you.' stretched over a pause", () => {
    for (const id of partIds) {
      for (const c of data[id].challenges) {
        assert.ok(
          !(FILLER.test(c.text.trim()) && c.time_end - c.time_start > 3),
          `${id}#${c.position}: "${c.text}"`
        );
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
      const full = data[`cam11-t${t}-full`];
      const parts = [1, 2, 3, 4].map((p) => data[`cam11-t${t}-s${p}`]);
      assert.ok(
        Math.abs(full.duration - parts.reduce((acc, p) => acc + p.duration, 0)) < 0.05,
        `cam11-t${t}-full duration`
      );
      let offset = 0;
      const expected = [];
      parts.forEach((p) => {
        p.challenges.forEach((c) => {
          expected.push([c.text, Math.round((c.time_start + offset) * 100) / 100]);
        });
        offset += p.duration;
      });
      assert.deepEqual(
        full.challenges.map((c) => [c.text, c.time_start]),
        expected,
        `cam11-t${t}-full`
      );
      assert.equal(full.total_challenges, full.challenges.length);
      full.challenges.forEach((c, i) => assert.equal(c.id, `cam11-t${t}-full-c${i + 1}`));
      assert.match(full.challenges.at(-1).translation, /^\[Task 4 • Câu \d+\]/);
    }
  });
});

describe("Cambridge 11 dictation: wording matches printed audioscripts", () => {
  test("Test 1: Charlton room, cheque, Smolinsky, Boris Worm and Lisa Ballance", () => {
    const t1s1 = partText("cam11-t1-s1");
    assert.match(t1s1, /Charlton/);
    assert.match(t1s1, /Cash, credit card, cheque\./);
    assert.match(partText("cam11-t1-s3"), /Smolinsky/);
    assert.match(partText("cam11-t1-s4"), /Boris Worm/);
    assert.match(partText("cam11-t1-s4"), /Lisa Ballance/);
  });

  test("Test 2: Buckleigh, PE9 7QT, 07788 136711, Jeffrey, Jody and enquired", () => {
    const t2s1 = partText("cam11-t2-s1");
    assert.match(t2s1, /Buckleigh/);
    assert.match(t2s1, /PE9 7QT/);
    assert.match(t2s1, /07788 136711/);
    assert.match(t2s1, /Jeffrey/);
    assert.doesNotMatch(t2s1, /\bGeoffrey\b/);

    const t2s2 = partText("cam11-t2-s2");
    assert.match(t2s2, /I'm Jody,/);
    assert.match(t2s2, /have enquired about workshops/);
    assert.doesNotMatch(t2s2, /\b(Jodie|inquired)\b/);
  });

  test("Test 3: cafés and 80 per cent", () => {
    assert.match(partText("cam11-t3-s2"), /restaurants and cafés\./);
    assert.match(partText("cam11-t3-s4"), /70 to 80 per cent of their time/);
  });

  test("Test 4: Bythwaite, Rattan Lal, Whendee Silver and 13 per cent", () => {
    assert.match(partText("cam11-t4-s1"), /Bythwaite/);
    const t4s4 = partText("cam11-t4-s4");
    assert.match(t4s4, /Rattan Lal/);
    assert.match(t4s4, /Lal first came to the idea/);
    assert.match(t4s4, /Whendee Silver/);
    assert.match(t4s4, /13 per cent of the carbon dioxide/);
    assert.doesNotMatch(t4s4, /\b(Lau|Ratan|Wendy)\b/);
  });

  test("British spelling, 'OK' and printed percentages across all 16 parts", () => {
    const text = allPartsText();
    assert.doesNotMatch(
      text,
      /\b(Okay|okay|inquire|inquired|recognize|recognized|fertilizer|fertilizers|behavior|organize|centers?)\b/
    );
    assert.doesNotMatch(text, /\d%/);
  });
});
