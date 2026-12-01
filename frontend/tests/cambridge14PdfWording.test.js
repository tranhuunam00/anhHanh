import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { cambridge14Test1 } from "../src/data/ielts/cambridge14Test1Data.js";
import { cambridge14Test2 } from "../src/data/ielts/cambridge14Test2Data.js";
import { cambridge15Test3 } from "../src/data/ielts/cambridge15Test3Data.js";

// Text checked word by word against the printed Cambridge 14 and 15 books: footnotes printed
// under a passage belong in `footnotes`, not in a paragraph labelled "Note".
const passage = (test, n) => test.skills.reading.passages[n - 1];
const allParagraphs = (p) => p.paragraphs.map((x) => x.text).join("\n");

describe("Cambridge 14 Reading text matches the printed book", () => {
  test("Test 1 Passage 1 ends with Whitebread's quote and keeps the Lego footnote", () => {
    const p = passage(cambridge14Test1, 1);
    assert.equal(p.paragraphs.some((x) => x.id === "Note"), false);
    assert.match(p.paragraphs.at(-1).text, /^'Somehow the importance of play has been lost/);
    assert.deepEqual(p.footnotes, ["* Lego: coloured plastic building blocks and other pieces that can be joined together"]);
  });

  test("Test 2 Passage 1 keeps the source note printed under it", () => {
    const [note] = passage(cambridge14Test2, 1).footnotes;
    assert.match(note, /^This text is taken, for the most part, verbatim from the Dictionary of Canadian Biography/);
    assert.match(note, /Reproduced with permission\.$/);
  });

  test("Test 2 Passage 2 ends with 'Maybe it's time we changed our outlook.'", () => {
    const p = passage(cambridge14Test2, 2);
    assert.ok(allParagraphs(p).endsWith("homes of the future. Maybe it's time we changed our outlook."));
    assert.deepEqual(p.footnotes, ["* pathogens: microorganisms that can cause disease"]);
    assert.equal(p.paragraphs.some((x) => x.id === "Note"), false);
  });
});

describe("Cambridge 15 footnotes are footnotes, not paragraphs", () => {
  test("Test 3 Passages 1 and 3", () => {
    assert.deepEqual(passage(cambridge15Test3, 1).footnotes.length, 1);
    assert.match(passage(cambridge15Test3, 1).footnotes[0], /^\*Mayan: belonging to an ancient civilisation/);
    assert.deepEqual(passage(cambridge15Test3, 3).footnotes, ["*Folklorists: those who study traditional stories"]);
    for (const n of [1, 3]) assert.equal(passage(cambridge15Test3, n).paragraphs.some((x) => x.id === "Note"), false);
  });
});
