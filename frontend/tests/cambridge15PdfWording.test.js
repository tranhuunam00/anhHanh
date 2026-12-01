import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { cambridge15Test2 } from "../src/data/ielts/cambridge15Test2Data.js";
import { cambridge15Test3 } from "../src/data/ielts/cambridge15Test3Data.js";
import { cambridge15Test4 } from "../src/data/ielts/cambridge15Test4Data.js";
import { gradeReadingTest } from "../src/utils/ieltsScoring.js";

// Wording checked word by word against Cambridge 15 - Full Version.pdf; these spots were
// OCR misreads in the data ("I O" for 10, "frying" for trying).
const readingText = (t) => JSON.stringify(t.skills.reading);

describe("Cambridge 15 Reading wording matches the printed book", () => {
  test("Test 2 Passage 1: 'developed almost entirely by trying out ideas with the body' (book p. 38)", () => {
    const text = readingText(cambridge15Test2);
    assert.ok(text.includes("developed almost entirely by trying out ideas with the body"));
    assert.equal(text.includes("frying out ideas"), false);
  });

  test("Test 2 Passage 2: the passenger pigeon died on 1 September 1914 (book p. 41)", () => {
    const text = readingText(cambridge15Test2);
    assert.ok(text.includes("came to an end on 1 September 1914"));
    assert.equal(text.includes("on I September"), false);
  });

  test("Test 2 Passage 3: '10 correct assessments' and '10 consecutive correct answers' (book p. 46)", () => {
    const text = readingText(cambridge15Test2);
    assert.ok(text.includes("making 10 correct assessments in a row"));
    assert.ok(text.includes("nearly impossible to achieve 10 consecutive correct answers"));
    assert.equal(/\bI ?O\b/.test(text), false);
  });

  test("Test 3 Passage 2: the Desolenator measures 120 cm by 90 cm (book p. 64)", () => {
    assert.ok(readingText(cambridge15Test3).includes("measures 120 cm by 90 cm"));
  });

  test("Test 4 Passage 2: whistles carry over distances of up to 10 kilometres (book p. 85)", () => {
    const text = readingText(cambridge15Test4);
    assert.ok(text.includes("distances of up to 10 kilometres"));
    assert.equal(text.includes("up to IO"), false);
  });

  test("Test 4 Q7 accepts 'leaves (and) bark' in either order, as the key allows", () => {
    for (const answer of ["leaves and bark", "bark and leaves", "leaves bark", "bark leaves"]) {
      const { evalMap } = gradeReadingTest(cambridge15Test4.skills.reading, { 7: answer });
      assert.equal(evalMap[7]?.isCorrect, true, answer);
    }
  });
});
