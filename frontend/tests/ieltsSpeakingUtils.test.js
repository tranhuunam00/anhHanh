import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  parseSpeakingCueCard,
  getPartQuestions,
  computeSpeakingProgress
} from "../src/utils/ieltsSpeakingUtils.js";
import { cambridge16Test1 } from "../src/data/ielts/cambridge16Test1Data.js";
import { cambridge16Test2 } from "../src/data/ielts/cambridge16Test2Data.js";
import { cambridge16Test3 } from "../src/data/ielts/cambridge16Test3Data.js";
import { cambridge16Test4 } from "../src/data/ielts/cambridge16Test4Data.js";
import { cambridge17Test1 } from "../src/data/ielts/cambridge17Test1Data.js";
import { cambridge19Test1 } from "../src/data/ielts/cambridge19Test1Data.js";
import { cambridge21Test2 } from "../src/data/ielts/cambridge21Test2Data.js";

describe("ieltsSpeakingUtils Unit Tests (Cam 16-21 compatibility)", () => {
  test("parseSpeakingCueCard handles string cueCard (Cam 16), bulletPoints object (Cam 17), and prompt string (Cam 19)", () => {
    const cam16Part2 = cambridge16Test1.skills.speaking.parts[1];
    const parsed16 = parseSpeakingCueCard(cam16Part2);
    assert.equal(parsed16.topic, "Describe a tourist attraction you enjoyed visiting.");
    assert.equal(parsed16.prompts.length, 4);
    assert.equal(parsed16.prompts[0], "what this tourist attraction is");

    const cam17Part2 = cambridge17Test1.skills.speaking.parts[1];
    const parsed17 = parseSpeakingCueCard(cam17Part2);
    assert.ok(parsed17.topic.includes("neighbourhood"));
    assert.equal(parsed17.prompts.length, 4);

    const cam19Part2 = cambridge19Test1.skills.speaking.parts[1];
    const parsed19 = parseSpeakingCueCard(cam19Part2);
    assert.ok(parsed19.topic.includes("law"));
    assert.equal(parsed19.prompts.length, 4);
  });

  test("parseSpeakingCueCard handles null, undefined, and empty object cleanly", () => {
    assert.deepEqual(parseSpeakingCueCard(null), { topic: "", prompts: [] });
    assert.deepEqual(parseSpeakingCueCard(undefined), { topic: "", prompts: [] });
    assert.deepEqual(parseSpeakingCueCard({}), { topic: "", prompts: [] });
  });

  test("getPartQuestions normalizes Cam 16-21 Parts 1, 2, 3 without empty questions", () => {
    const tests = [
      cambridge16Test1,
      cambridge16Test2,
      cambridge16Test3,
      cambridge16Test4,
      cambridge17Test1,
      cambridge19Test1,
      cambridge21Test2
    ];

    for (const t of tests) {
      const parts = t.skills.speaking.parts;
      const p1 = getPartQuestions(parts[0]);
      const p2 = getPartQuestions(parts[1]);
      const p3 = getPartQuestions(parts[2]);

      assert.ok(p1.length >= 4, `${t.id} Part 1 should have >= 4 questions`);
      p1.forEach((q) => assert.ok(q.text.length > 5));

      assert.equal(p2.length, 1, `${t.id} Part 2 should have 1 cue card`);
      assert.ok(p2[0].topic.length > 5);
      assert.ok(p2[0].prompts.length >= 3);

      assert.ok(p3.length >= 4, `${t.id} Part 3 should have >= 4 questions`);
      p3.forEach((q) => assert.ok(q.text.length > 5));
    }
  });

  test("computeSpeakingProgress calculates totals accurately for Cam 16 Test 4", () => {
    const parts = cambridge16Test4.skills.speaking.parts;
    const progEmpty = computeSpeakingProgress(parts, {});
    assert.equal(progEmpty.total, 11); // 4 + 1 + 6
    assert.equal(progEmpty.answered, 0);
    assert.equal(progEmpty.percentage, 0);

    const progPartial = computeSpeakingProgress(parts, { p1_q1: true, p2_q1: true });
    assert.equal(progPartial.answered, 2);
    assert.equal(progPartial.percentage, 18);
  });
});
