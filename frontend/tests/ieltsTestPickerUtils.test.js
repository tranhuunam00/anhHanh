import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  IELTS_PICKER_ALL_BOOKS,
  getBookNumber,
  groupIeltsTestsByBook,
  filterBookGroups,
  getModeProgressStatus,
  getTestProgressSummary,
  countBookProgress,
  formatPageRange,
  getTestSkillProgress,
  countCompletedSkills
} from "../src/utils/ieltsTestPickerUtils.js";
import { createDefaultSession, saveExamSessionState } from "../src/utils/ieltsExamTimer.js";
import { IELTS_TESTS } from "../src/data/ielts/index.js";

class MockStorage {
  constructor() { this.store = {}; }
  get length() { return Object.keys(this.store).length; }
  key(i) { return Object.keys(this.store)[i] || null; }
  getItem(k) { return Object.prototype.hasOwnProperty.call(this.store, k) ? this.store[k] : null; }
  setItem(k, v) { this.store[k] = String(v); }
  removeItem(k) { delete this.store[k]; }
  clear() { this.store = {}; }
}
globalThis.localStorage = new MockStorage();

const sessionWith = (id, statuses) => {
  const s = createDefaultSession(id);
  Object.entries(statuses).forEach(([sk, status]) => { s.skills[sk].status = status; });
  return s;
};

describe("getBookNumber", () => {
  it("parses the book number", () => {
    assert.equal(getBookNumber("Cambridge 17"), 17);
    assert.equal(getBookNumber("Cam21"), 21);
  });
  it("returns 0 for missing / non-numeric / non-string", () => {
    [undefined, null, "", "Cambridge", 12, {}].forEach((v) => assert.equal(getBookNumber(v), 0));
  });
});

describe("groupIeltsTestsByBook", () => {
  it("groups newest book first and sorts tests ascending", () => {
    const groups = groupIeltsTestsByBook([
      { id: "a", book: "Cambridge 12", testNumber: 2 },
      { id: "b", book: "Cambridge 21", testNumber: 3 },
      { id: "c", book: "Cambridge 12", testNumber: 1 },
      { id: "d", book: "Cambridge 21", testNumber: 1 }
    ]);
    assert.deepEqual(groups.map((g) => g.book), ["Cambridge 21", "Cambridge 12"]);
    assert.deepEqual(groups[0].tests.map((t) => t.id), ["d", "b"]);
    assert.deepEqual(groups[1].tests.map((t) => t.id), ["c", "a"]);
  });
  it("puts tests without a book under Other and skips invalid entries", () => {
    const groups = groupIeltsTestsByBook([null, {}, { id: "x" }, { id: "y", book: "  " }]);
    assert.equal(groups.length, 1);
    assert.equal(groups[0].book, "Other");
    assert.deepEqual(groups[0].tests.map((t) => t.id), ["x", "y"]);
  });
  it("returns [] for non-array input", () => {
    assert.deepEqual(groupIeltsTestsByBook(null), []);
    assert.deepEqual(groupIeltsTestsByBook("tests"), []);
  });
  it("covers every real test exactly once (10 books x 4 tests)", () => {
    const groups = groupIeltsTestsByBook(IELTS_TESTS);
    const ids = groups.flatMap((g) => g.tests.map((t) => t.id));
    assert.equal(ids.length, IELTS_TESTS.length);
    assert.equal(new Set(ids).size, IELTS_TESTS.length);
    assert.equal(groups[0].book, "Cambridge 21");
    assert.equal(groups[groups.length - 1].book, "Cambridge 12");
    groups.forEach((g) => assert.equal(g.tests.length, 4));
  });
});

describe("filterBookGroups", () => {
  const groups = [{ book: "Cambridge 21", tests: [] }, { book: "Cambridge 20", tests: [] }];
  it("keeps all for 'all' or empty selection", () => {
    assert.equal(filterBookGroups(groups, IELTS_PICKER_ALL_BOOKS), groups);
    assert.equal(filterBookGroups(groups, ""), groups);
    assert.equal(filterBookGroups(groups, null), groups);
  });
  it("keeps only the selected book", () => {
    assert.deepEqual(filterBookGroups(groups, "Cambridge 20").map((g) => g.book), ["Cambridge 20"]);
  });
  it("returns [] for unknown book or bad groups", () => {
    assert.deepEqual(filterBookGroups(groups, "Cambridge 9"), []);
    assert.deepEqual(filterBookGroups(undefined, "all"), []);
  });
});

describe("getModeProgressStatus", () => {
  it("not_started for missing or untouched session", () => {
    assert.equal(getModeProgressStatus(null, "full"), "not_started");
    assert.equal(getModeProgressStatus(createDefaultSession("t"), "full"), "not_started");
  });
  it("in_progress when any skill of the mode has started", () => {
    assert.equal(getModeProgressStatus(sessionWith("t", { listening: "in_progress" }), "full"), "in_progress");
    assert.equal(getModeProgressStatus(sessionWith("t", { listening: "completed" }), "full"), "in_progress");
  });
  it("ignores skills outside the mode", () => {
    assert.equal(getModeProgressStatus(sessionWith("t", { listening: "completed" }), "reading"), "not_started");
  });
  it("completed when all skills of the mode are done", () => {
    assert.equal(getModeProgressStatus(sessionWith("t", { reading: "completed" }), "reading"), "completed");
    const all = sessionWith("t", { listening: "completed", reading: "completed", writing: "completed", speaking: "completed" });
    assert.equal(getModeProgressStatus(all, "full"), "completed");
  });
});

describe("getTestProgressSummary", () => {
  beforeEach(() => localStorage.clear());
  it("not_started for a fresh test", () => {
    assert.deepEqual(getTestProgressSummary("t1"), { status: "not_started", modes: [] });
  });
  it("reads each mode from its own storage namespace", () => {
    saveExamSessionState("t1__only_reading", sessionWith("t1__only_reading", { reading: "completed" }));
    saveExamSessionState("t1", sessionWith("t1", { listening: "in_progress" }));
    const sum = getTestProgressSummary("t1");
    assert.equal(sum.status, "in_progress");
    assert.deepEqual(sum.modes, [
      { mode: "full", status: "in_progress" },
      { mode: "reading", status: "completed" }
    ]);
  });
  it("completed when the only started modes are completed", () => {
    saveExamSessionState("t1__only_writing", sessionWith("t1__only_writing", { writing: "completed" }));
    assert.equal(getTestProgressSummary("t1").status, "completed");
  });
  it("uses an injected loader and survives loader errors", () => {
    const sum = getTestProgressSummary("t1", (id) => {
      if (id === "t1__only_speaking") throw new Error("boom");
      return id === "t1" ? sessionWith(id, { listening: "in_progress" }) : null;
    });
    assert.deepEqual(sum, { status: "in_progress", modes: [{ mode: "full", status: "in_progress" }] });
  });
  it("handles invalid test ids", () => {
    [undefined, null, "", "  ", 5].forEach((v) => {
      assert.deepEqual(getTestProgressSummary(v), { status: "not_started", modes: [] });
    });
  });
});

describe("countBookProgress", () => {
  const tests = [{ id: "a" }, { id: "b" }, { id: "c" }];
  it("counts completed tests only", () => {
    const map = { a: { status: "completed" }, b: { status: "in_progress" } };
    assert.deepEqual(countBookProgress(tests, map), { done: 1, total: 3 });
  });
  it("zero done with empty or missing progress map", () => {
    assert.deepEqual(countBookProgress(tests, {}), { done: 0, total: 3 });
    assert.deepEqual(countBookProgress(tests, null), { done: 0, total: 3 });
  });
  it("ignores invalid tests and non-array input", () => {
    assert.deepEqual(countBookProgress([null, {}, { id: "a" }], { a: { status: "completed" } }), { done: 1, total: 1 });
    assert.deepEqual(countBookProgress(undefined, {}), { done: 0, total: 0 });
  });
});

describe("formatPageRange", () => {
  it("tightens the range with an en dash", () => {
    assert.equal(formatPageRange("Trang 10 - 31"), "Trang 10–31");
    assert.equal(formatPageRange("  Trang 75-96 "), "Trang 75–96");
  });
  it("returns plain text unchanged and empty for non-strings", () => {
    assert.equal(formatPageRange("Trang 10"), "Trang 10");
    assert.equal(formatPageRange(""), "");
    assert.equal(formatPageRange(null), "");
    assert.equal(formatPageRange(12), "");
  });
});

describe("getTestSkillProgress", () => {
  beforeEach(() => localStorage.clear());
  it("all not_started for a fresh test or invalid id", () => {
    const fresh = { listening: "not_started", reading: "not_started", writing: "not_started", speaking: "not_started" };
    assert.deepEqual(getTestSkillProgress("t1"), fresh);
    assert.deepEqual(getTestSkillProgress(""), fresh);
    assert.deepEqual(getTestSkillProgress(null), fresh);
  });
  it("merges full and single-skill modes, completed wins over in_progress", () => {
    saveExamSessionState("t1", sessionWith("t1", { listening: "completed", reading: "in_progress" }));
    saveExamSessionState("t1__only_reading", sessionWith("t1__only_reading", { reading: "completed" }));
    saveExamSessionState("t1__only_speaking", sessionWith("t1__only_speaking", { speaking: "in_progress" }));
    assert.deepEqual(getTestSkillProgress("t1"), {
      listening: "completed",
      reading: "completed",
      writing: "not_started",
      speaking: "in_progress"
    });
  });
  it("ignores skills outside a single-skill mode's own skill", () => {
    saveExamSessionState("t1__only_reading", sessionWith("t1__only_reading", { listening: "completed" }));
    assert.equal(getTestSkillProgress("t1").listening, "not_started");
  });
  it("survives a throwing loader", () => {
    const res = getTestSkillProgress("t1", () => { throw new Error("x"); });
    assert.equal(res.reading, "not_started");
  });
});

describe("countCompletedSkills", () => {
  it("counts completed skills only", () => {
    assert.equal(countCompletedSkills({ listening: "completed", reading: "in_progress", writing: "completed" }), 2);
  });
  it("0 for empty / invalid input", () => {
    assert.equal(countCompletedSkills({}), 0);
    assert.equal(countCompletedSkills(null), 0);
    assert.equal(countCompletedSkills("x"), 0);
  });
});
