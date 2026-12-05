import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  extractLineQuestionNumbers,
  extractQuestionNumbersFromBlock,
  extractAllHandledQuestionNumbers,
  getNoteLinePresentation,
  normalizeTableCellLines
} from "../src/utils/ieltsListeningBlockUtils.js";

describe("ieltsListeningBlockUtils - Unit Tests", () => {
  describe("extractQuestionNumbersFromBlock", () => {
    it("returns empty array for null, undefined, string, or empty block (bad/boundary inputs)", () => {
      assert.deepEqual(extractQuestionNumbersFromBlock(null), []);
      assert.deepEqual(extractQuestionNumbersFromBlock(undefined), []);
      assert.deepEqual(extractQuestionNumbersFromBlock("invalid"), []);
      assert.deepEqual(extractQuestionNumbersFromBlock(123), []);
      assert.deepEqual(extractQuestionNumbersFromBlock({}), []);
    });

    it("extracts question numbers from note block sections and lines", () => {
      const noteBlock = {
        title: "Test Notes",
        sections: [
          {
            heading: "Sec 1",
            lines: [
              { prefix: "Item: ", number: 1, suffix: "" },
              { text: "Plain text bullet without question number" },
              { prefix: "Another: ", number: 2, suffix: " end" }
            ]
          },
          {
            heading: "Sec 2",
            lines: [
              { text: "Only context bullet" }
            ]
          }
        ]
      };
      const nums = extractQuestionNumbersFromBlock(noteBlock);
      assert.deepEqual(nums, [1, 2]);
    });

    it("extracts question numbers from form block fields", () => {
      const formBlock = {
        title: "Test Form",
        fields: [
          { label: "Name:", number: 1, prefix: "", suffix: "" },
          { text: "Note line without number" },
          { label: "Phone:", number: 2, prefix: "", suffix: "" }
        ]
      };
      const nums = extractQuestionNumbersFromBlock(formBlock);
      assert.deepEqual(nums, [1, 2]);
    });

    it("extracts question numbers from table block cells", () => {
      const tableBlock = {
        title: "Test Table",
        headers: ["Col 1", "Col 2"],
        rows: [
          ["Fixed text", { prefix: "Input: ", number: 7, suffix: "" }],
          ["-", { prefix: "Input: ", number: 8, suffix: "" }],
          [null, "Another string"]
        ]
      };
      const nums = extractQuestionNumbersFromBlock(tableBlock);
      assert.deepEqual(nums, [7, 8]);
    });
  });

  describe("extractAllHandledQuestionNumbers", () => {
    it("returns empty Set for null, undefined or empty part", () => {
      assert.equal(extractAllHandledQuestionNumbers(null).size, 0);
      assert.equal(extractAllHandledQuestionNumbers(undefined).size, 0);
      assert.equal(extractAllHandledQuestionNumbers({}).size, 0);
    });

    it("collects numbers from single noteBlock, formBlock, or tableBlock", () => {
      const partWithNote = {
        noteBlock: {
          sections: [
            { lines: [{ number: 31 }, { number: 32 }] }
          ]
        }
      };
      const set1 = extractAllHandledQuestionNumbers(partWithNote);
      assert.equal(set1.has(31), true);
      assert.equal(set1.has(32), true);
      assert.equal(set1.has(33), false);

      const partWithForm = {
        formBlock: {
          fields: [{ number: 1 }, { number: 2 }]
        }
      };
      const set2 = extractAllHandledQuestionNumbers(partWithForm);
      assert.equal(set2.has(1), true);
      assert.equal(set2.has(2), true);

      const partWithTable = {
        tableBlock: {
          rows: [[{ number: 9 }, { number: 10 }]]
        }
      };
      const set3 = extractAllHandledQuestionNumbers(partWithTable);
      assert.equal(set3.has(9), true);
      assert.equal(set3.has(10), true);
    });

    it("collects numbers across multiple blocks in contentBlocks", () => {
      const partWithContentBlocks = {
        contentBlocks: [
          {
            type: "form",
            fields: [{ number: 1 }, { number: 2 }, { number: 3 }]
          },
          {
            type: "table",
            rows: [[{ number: 7 }, { number: 8 }]]
          }
        ]
      };
      const set = extractAllHandledQuestionNumbers(partWithContentBlocks);
      assert.equal(set.size, 5);
      assert.equal(set.has(1), true);
      assert.equal(set.has(2), true);
      assert.equal(set.has(3), true);
      assert.equal(set.has(7), true);
      assert.equal(set.has(8), true);
      assert.equal(set.has(9), false);
    });
  });

  describe("getNoteLinePresentation", () => {
    it("handles null, undefined, and non-object inputs safely", () => {
      assert.deepEqual(getNoteLinePresentation(null), {
        isSubheadingInput: false,
        isSubDash: false,
        isContinuationIndent: false,
        cleanPrefix: "",
        padLeft: "18px"
      });
      assert.deepEqual(getNoteLinePresentation(undefined, true), {
        isSubheadingInput: false,
        isSubDash: false,
        isContinuationIndent: false,
        cleanPrefix: "",
        padLeft: "4px"
      });
      assert.deepEqual(getNoteLinePresentation("bad-input", false).padLeft, "18px");
    });

    it("detects subheading lines and removes outer padding", () => {
      const res = getNoteLinePresentation({ isSubheading: true, prefix: "Cost: " });
      assert.equal(res.isSubheadingInput, true);
      assert.equal(res.isSubDash, false);
      assert.equal(res.isContinuationIndent, false);
      assert.equal(res.padLeft, "0");
      assert.equal(res.cleanPrefix, "Cost: ");
    });

    it("detects en-dash sub-items via flag or leading dash and strips marker", () => {
      const byDash = getNoteLinePresentation({ prefix: "– carrying " });
      assert.equal(byDash.isSubDash, true);
      assert.equal(byDash.padLeft, "34px");
      assert.equal(byDash.cleanPrefix, "carrying ");

      const byFlag = getNoteLinePresentation({ isSubItem: true, prefix: "need to wear " });
      assert.equal(byFlag.isSubDash, true);
      assert.equal(byFlag.padLeft, "34px");
      assert.equal(byFlag.cleanPrefix, "need to wear ");
    });

    it("handles continuation lines with noMarker and indent without rendering dash or bullet", () => {
      const cont = getNoteLinePresentation({ prefix: "and ", noMarker: true, indent: true });
      assert.equal(cont.isSubheadingInput, false);
      assert.equal(cont.isSubDash, false);
      assert.equal(cont.isContinuationIndent, true);
      assert.equal(cont.padLeft, "34px");
      assert.equal(cont.cleanPrefix, "and ");
    });

    it("respects noBullet and section hasNoBullets for standard lines", () => {
      assert.equal(getNoteLinePresentation({ prefix: "Item: " }, false).padLeft, "18px");
      assert.equal(getNoteLinePresentation({ prefix: "Item: ", noBullet: true }, false).padLeft, "4px");
      assert.equal(getNoteLinePresentation({ prefix: "Item: " }, true).padLeft, "4px");
    });
  });

  describe("normalizeTableCellLines & multi-line tableBlock extraction", () => {
    it("returns empty array for null, undefined, or dash placeholder", () => {
      assert.deepEqual(normalizeTableCellLines(null), []);
      assert.deepEqual(normalizeTableCellLines(undefined), []);
      assert.deepEqual(normalizeTableCellLines("-"), []);
    });

    it("normalizes arrays, { lines } descriptors, strings, and single objects uniformly", () => {
      assert.deepEqual(normalizeTableCellLines("Static text"), ["Static text"]);
      assert.deepEqual(normalizeTableCellLines({ prefix: "• ", number: 1 }), [{ prefix: "• ", number: 1 }]);
      assert.deepEqual(
        normalizeTableCellLines([{ text: "• line A" }, null, { prefix: "• ", number: 2 }]),
        [{ text: "• line A" }, { prefix: "• ", number: 2 }]
      );
      assert.deepEqual(
        normalizeTableCellLines({ lines: [{ text: "top" }, { number: 3 }] }),
        [{ text: "top" }, { number: 3 }]
      );
    });

    it("extracts all question numbers from multi-line table cells", () => {
      const nums = extractQuestionNumbersFromBlock({
        rows: [
          [
            { text: "Example" },
            { prefix: "how to ", number: 1, suffix: "" },
            [{ text: "• small classes" }, { prefix: "• also offers ", number: 2, suffix: "" }, { prefix: "• a ", number: 3, suffix: " discount" }]
          ],
          [
            "Row 2",
            { lines: [{ prefix: "info ", number: 4 }, { prefix: "more ", number: 5 }] }
          ]
        ]
      });
      assert.deepEqual(nums, [1, 2, 3, 4, 5]);
    });
  });

  describe("extractLineQuestionNumbers & multi-gap segments", () => {
    it("handles null, undefined, and plain text objects safely", () => {
      assert.deepEqual(extractLineQuestionNumbers(null), []);
      assert.deepEqual(extractLineQuestionNumbers(undefined), []);
      assert.deepEqual(extractLineQuestionNumbers({ text: "Static line" }), []);
    });

    it("extracts single numbers and multiple inline segment numbers", () => {
      assert.deepEqual(extractLineQuestionNumbers({ prefix: "A ", number: 1 }), [1]);
      assert.deepEqual(
        extractLineQuestionNumbers({
          segments: [
            { prefix: "Performance of a ", number: 3, suffix: " about Helen (" },
            { prefix: "a ", number: 4, suffix: ")" },
            { text: " trailing" }
          ]
        }),
        [3, 4]
      );
    });

    it("collects multi-gap segments across noteBlock and flowchartBlock steps", () => {
      const noteNums = extractQuestionNumbersFromBlock({
        sections: [{ lines: [{ segments: [{ number: 3 }, { number: 4 }] }] }]
      });
      const flowNums = extractQuestionNumbersFromBlock({
        steps: [{ heading: "RESEARCH", lines: [{ number: 21 }, { segments: [{ number: 22 }, { number: 23 }] }] }]
      });
      assert.deepEqual(noteNums, [3, 4]);
      assert.deepEqual(flowNums, [21, 22, 23]);
    });
  });
});

