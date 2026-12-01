import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  formatListeningGroupHeader,
  extractLetterRange,
  extractMatchingBoxFromInstructions,
  normalizeListeningPart
} from "../src/utils/ieltsListeningPartNormalizer.js";
import { cambridge16Test1 } from "../src/data/ielts/cambridge16Test1Data.js";
import { cambridge16Test2 } from "../src/data/ielts/cambridge16Test2Data.js";
import { cambridge16Test3 } from "../src/data/ielts/cambridge16Test3Data.js";
import { cambridge16Test4 } from "../src/data/ielts/cambridge16Test4Data.js";
import { extractAllHandledQuestionNumbers } from "../src/utils/ieltsListeningBlockUtils.js";

describe("ieltsListeningPartNormalizer Unit Tests", () => {
  describe("formatListeningGroupHeader", () => {
    test("formats single, pair, and range headers properly", () => {
      assert.equal(formatListeningGroupHeader([5], "Complete the note"), "Question 5: Complete the note");
      assert.equal(formatListeningGroupHeader([21, 22], "Choose TWO letters"), "Questions 21 and 22: Choose TWO letters");
      assert.equal(formatListeningGroupHeader([25, 26, 27, 28], "Choose FOUR"), "Questions 25–28: Choose FOUR");
      assert.equal(formatListeningGroupHeader([11, 12], "Questions 11 and 12: Already prefixed"), "Questions 11 and 12: Already prefixed");
    });

    test("handles empty/missing inputs without throwing", () => {
      assert.equal(formatListeningGroupHeader([], "Only inst"), "Only inst");
      assert.equal(formatListeningGroupHeader(null, ""), "");
      assert.equal(formatListeningGroupHeader([1, 2], ""), "Questions 1 and 2");
    });
  });

  describe("extractLetterRange", () => {
    test("extracts letter range from Cambridge instructions with en-dash or hyphen", () => {
      assert.deepEqual(extractLetterRange("Write the correct letter, A–I, next to 15–20."), [
        "A", "B", "C", "D", "E", "F", "G", "H", "I"
      ]);
      assert.deepEqual(extractLetterRange("Choose answers A-D"), ["A", "B", "C", "D"]);
    });

    test("falls back safely on invalid or missing instructions", () => {
      assert.equal(extractLetterRange("").length, 8);
      assert.equal(extractLetterRange(null).length, 8);
      assert.equal(extractLetterRange("Z–A").length, 8);
    });
  });

  describe("extractMatchingBoxFromInstructions", () => {
    test("splits embedded Opinions/Comments/Information options cleanly", () => {
      const raw =
        "What is the speakers' opinion?\nChoose SIX answers from the box.\n\nOpinions:\nA Surprising\nB Too expensive\nC Very popular";
      const parsed = extractMatchingBoxFromInstructions(raw);
      assert.equal(parsed.boxTitle, "Opinions");
      assert.deepEqual(parsed.boxOptions, ["A Surprising", "B Too expensive", "C Very popular"]);
      assert.equal(parsed.cleanInstructions, "What is the speakers' opinion?\nChoose SIX answers from the box.");
    });

    test("splits standalone box header without trailing colon when blank-line separated", () => {
      const raw =
        "What is the speakers' opinion?\nChoose SIX answers from the box.\n\nOpinion of bike-sharing scheme\nA Disappointing\nB Too expensive";
      const parsed = extractMatchingBoxFromInstructions(raw);
      assert.equal(parsed.boxTitle, "Opinion of bike-sharing scheme");
      assert.deepEqual(parsed.boxOptions, ["A Disappointing", "B Too expensive"]);
      assert.equal(parsed.cleanInstructions, "What is the speakers' opinion?\nChoose SIX answers from the box.");
    });

    test("does not mistake adjacent Write/Choose instruction sentence for boxTitle", () => {
      const raw = "Question?\n\nWrite the correct letter\nA Option 1\nB Option 2";
      const parsed = extractMatchingBoxFromInstructions(raw);
      assert.equal(parsed.boxTitle, "");
      assert.deepEqual(parsed.boxOptions, ["A Option 1", "B Option 2"]);
    });

    test("returns empty boxOptions when instructions have no embedded list", () => {
      const parsed = extractMatchingBoxFromInstructions("Choose the correct letter A, B or C.");
      assert.deepEqual(parsed.boxOptions, []);
      assert.equal(parsed.boxTitle, "");
      assert.equal(parsed.cleanInstructions, "Choose the correct letter A, B or C.");
    });

    test("handles null, undefined, and blank strings cleanly", () => {
      assert.deepEqual(extractMatchingBoxFromInstructions(null), {
        cleanInstructions: "",
        boxTitle: "",
        boxOptions: []
      });
      assert.deepEqual(extractMatchingBoxFromInstructions("   "), {
        cleanInstructions: "",
        boxTitle: "",
        boxOptions: []
      });
    });
  });

  describe("normalizeListeningPart - Cambridge 16 Full 4 Tests Coverage", () => {
    test("handles null / invalid inputs safely", () => {
      assert.equal(normalizeListeningPart(null), null);
      assert.equal(normalizeListeningPart(undefined), null);
      assert.equal(normalizeListeningPart("bad"), null);
    });

    test("maps Cam 16 Test 4 Part 3 (City bike-sharing schemes) groups to typed items and boxOptions", () => {
      const rawPart3 = cambridge16Test4.skills.listening.parts[2];
      const normalized = normalizeListeningPart(rawPart3);
      assert.ok(normalized);
      assert.equal(normalized.items.length, 10);
      assert.equal(normalized.items[0].type, "choose_two");
      assert.equal(normalized.items[0].pairNumber, 22);
      assert.ok(normalized.items[0].question.includes("benefits of city bike-sharing schemes"));
      assert.equal(normalized.items[2].type, "choose_two");
      assert.equal(normalized.items[2].pairNumber, 24);
      assert.equal(normalized.items[4].type, "matching");
      assert.equal(normalized.items[4].question, "Amsterdam");
      assert.equal(normalized.boxTitle, "Opinion of bike-sharing scheme");
      assert.equal(normalized.boxOptions.length, 7);
    });

    test("maps Cam 16 Test 4 Part 2 matching_map to mapImage, mapLetters A-I, and map_labeling items", () => {
      const rawPart2 = cambridge16Test4.skills.listening.parts[1];
      const normalized = normalizeListeningPart(rawPart2);
      assert.equal(normalized.mapImage, "/images/ielts/cam16_test4_listening_map.png");
      assert.deepEqual(normalized.mapLetters, ["A", "B", "C", "D", "E", "F", "G", "H", "I"]);
      assert.equal(normalized.items.length, 10);
      assert.equal(normalized.items[0].type, "multiple_choice");
      assert.equal(normalized.items[4].type, "map_labeling");
      assert.equal(normalized.items[4].question, "New car park");
    });

    test("maps Cam 16 Test 2 Part 3 flowchart group to flowchartBlock without duplicate items", () => {
      const rawPart3 = cambridge16Test2.skills.listening.parts[2];
      const normalized = normalizeListeningPart(rawPart3);
      assert.ok(normalized.flowchartBlock);
      assert.equal(normalized.flowchartBlock.title, "Assignment plan");
      assert.equal(normalized.flowchartBlock.steps.length, 8);
      assert.equal(normalized.items.length, 4); // Q21-24 MCQ; Q25-30 are inside flowchartBlock
    });

    test("every test in Cambridge 16 (Tests 1-4) yields all 40 renderable Listening questions", () => {
      const tests = [cambridge16Test1, cambridge16Test2, cambridge16Test3, cambridge16Test4];
      for (const testObj of tests) {
        const covered = new Set();
        for (const rawPart of testObj.skills.listening.parts) {
          const part = normalizeListeningPart(rawPart);
          extractAllHandledQuestionNumbers(part).forEach((n) => covered.add(n));
          (part.items || []).forEach((it) => {
            if (it?.type && typeof it.number === "number") {
              covered.add(it.number);
            }
          });
        }
        assert.equal(covered.size, 40, `${testObj.id} must cover all 40 listening questions`);
      }
    });
  });
});
