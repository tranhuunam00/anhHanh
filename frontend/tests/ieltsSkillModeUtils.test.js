import { describe, it, beforeEach } from "node:test";
import assert from "node:assert/strict";
import {
  IELTS_FULL_MODE,
  DEFAULT_IELTS_SKILL_MODE,
  IELTS_SKILL_MODES,
  LEGACY_SPEAKING_NOTES_KEY,
  normalizeIeltsSkillMode,
  isFullExamMode,
  getSkillsForMode,
  isSkillInMode,
  getModeStorageId,
  getNextSkillInMode,
  canAccessSkillInMode,
  getFirstIncompleteSkillInMode,
  isModeCompleted,
  getSkillResultBand,
  buildModeResultSummary,
  resetSkillInSession,
  getSpeakingNotesKey,
  getSkillModeStorageKey,
  loadSavedSkillMode,
  saveSkillMode,
  clearSkillModeArtifacts
} from "../src/utils/ieltsSkillModeUtils.js";
import {
  IELTS_SKILL_DURATIONS,
  createDefaultSession
} from "../src/utils/ieltsExamTimer.js";
import { getIeltsStorageKey } from "../src/utils/ieltsStorageUtils.js";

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

const withStatuses = (statuses, results = {}) => {
  const s = createDefaultSession("t1");
  Object.entries(statuses).forEach(([sk, status]) => {
    s.skills[sk] = { ...s.skills[sk], status, result: results[sk] ?? null };
  });
  return s;
};

describe("normalizeIeltsSkillMode / isFullExamMode", () => {
  it("accepts every valid mode", () => {
    IELTS_SKILL_MODES.forEach((m) => assert.equal(normalizeIeltsSkillMode(m), m));
  });
  it("trims and lowercases", () => {
    assert.equal(normalizeIeltsSkillMode("  Reading "), "reading");
    assert.equal(normalizeIeltsSkillMode("FULL"), "full");
  });
  it("falls back to full for bad input", () => {
    [undefined, null, "", "   ", 42, {}, [], "grammar", "listening2"].forEach((v) => {
      assert.equal(normalizeIeltsSkillMode(v), DEFAULT_IELTS_SKILL_MODE);
    });
  });
  it("default mode is the full exam", () => {
    assert.equal(DEFAULT_IELTS_SKILL_MODE, IELTS_FULL_MODE);
    assert.deepEqual([...IELTS_SKILL_MODES], ["full", "listening", "reading", "writing", "speaking"]);
  });
  it("isFullExamMode only for full or invalid", () => {
    assert.equal(isFullExamMode("full"), true);
    assert.equal(isFullExamMode(undefined), true);
    assert.equal(isFullExamMode("writing"), false);
  });
});

describe("getSkillsForMode / isSkillInMode", () => {
  it("full mode returns all 4 skills in order", () => {
    assert.deepEqual(getSkillsForMode("full"), ["listening", "reading", "writing", "speaking"]);
  });
  it("single mode returns only that skill", () => {
    assert.deepEqual(getSkillsForMode("speaking"), ["speaking"]);
  });
  it("returns a fresh array each time", () => {
    const a = getSkillsForMode("full");
    a.push("x");
    assert.equal(getSkillsForMode("full").length, 4);
  });
  it("invalid mode behaves as full", () => {
    assert.equal(getSkillsForMode("nope").length, 4);
  });
  it("isSkillInMode checks membership", () => {
    assert.equal(isSkillInMode("reading", "reading"), true);
    assert.equal(isSkillInMode("reading", "listening"), false);
    assert.equal(isSkillInMode("full", "writing"), true);
    assert.equal(isSkillInMode("full", "grammar"), false);
  });
});

describe("getModeStorageId", () => {
  it("full mode keeps plain test id (backward compatible)", () => {
    assert.equal(getModeStorageId("cambridge-21-test-2", "full"), "cambridge-21-test-2");
  });
  it("single modes get distinct namespaces", () => {
    const ids = ["listening", "reading", "writing", "speaking"].map((m) => getModeStorageId("t1", m));
    assert.equal(new Set(ids).size, 4);
    assert.equal(getModeStorageId("t1", "reading"), "t1__only_reading");
    assert.ok(!ids.includes("t1"));
  });
  it("returns empty / invalid test id unchanged", () => {
    assert.equal(getModeStorageId("", "reading"), "");
    assert.equal(getModeStorageId("  ", "reading"), "  ");
    assert.equal(getModeStorageId(null, "reading"), null);
    assert.equal(getModeStorageId(undefined, "reading"), undefined);
  });
});

describe("getNextSkillInMode", () => {
  it("advances in order in full mode", () => {
    assert.equal(getNextSkillInMode("full", "listening"), "reading");
    assert.equal(getNextSkillInMode("full", "writing"), "speaking");
  });
  it("returns null after the last skill", () => {
    assert.equal(getNextSkillInMode("full", "speaking"), null);
  });
  it("single mode never advances", () => {
    assert.equal(getNextSkillInMode("listening", "listening"), null);
  });
  it("returns null for a skill outside the mode", () => {
    assert.equal(getNextSkillInMode("reading", "listening"), null);
    assert.equal(getNextSkillInMode("full", "grammar"), null);
  });
});

describe("canAccessSkillInMode", () => {
  it("false without session", () => {
    assert.equal(canAccessSkillInMode(null, "full", "listening"), false);
    assert.equal(canAccessSkillInMode({}, "full", "listening"), false);
  });
  it("full mode is sequential", () => {
    const s = withStatuses({ listening: "completed" });
    assert.equal(canAccessSkillInMode(s, "full", "listening"), true);
    assert.equal(canAccessSkillInMode(s, "full", "reading"), true);
    assert.equal(canAccessSkillInMode(s, "full", "writing"), false);
  });
  it("single mode gives direct access to its skill only", () => {
    const s = createDefaultSession("t1");
    assert.equal(canAccessSkillInMode(s, "speaking", "speaking"), true);
    assert.equal(canAccessSkillInMode(s, "speaking", "listening"), false);
  });
});

describe("getFirstIncompleteSkillInMode / isModeCompleted", () => {
  it("first incomplete in full mode", () => {
    assert.equal(getFirstIncompleteSkillInMode(withStatuses({ listening: "completed" }), "full"), "reading");
  });
  it("falls back to the mode's first skill when done or no session", () => {
    const done = withStatuses({ listening: "completed", reading: "completed", writing: "completed", speaking: "completed" });
    assert.equal(getFirstIncompleteSkillInMode(done, "full"), "listening");
    assert.equal(getFirstIncompleteSkillInMode(null, "writing"), "writing");
    assert.equal(getFirstIncompleteSkillInMode(undefined, "full"), "listening");
  });
  it("single mode always points at its skill", () => {
    assert.equal(getFirstIncompleteSkillInMode(createDefaultSession("t1"), "reading"), "reading");
  });
  it("isModeCompleted for single and full", () => {
    const s = withStatuses({ reading: "completed" });
    assert.equal(isModeCompleted(s, "reading"), true);
    assert.equal(isModeCompleted(s, "full"), false);
    assert.equal(isModeCompleted(s, "listening"), false);
    assert.equal(isModeCompleted(null, "reading"), false);
  });
});

describe("getSkillResultBand", () => {
  it("reads bandScore or overall_band", () => {
    assert.equal(getSkillResultBand({ bandScore: 7.5 }), 7.5);
    assert.equal(getSkillResultBand({ overall_band: "6.5" }), 6.5);
  });
  it("returns null for missing / invalid / zero", () => {
    [null, undefined, "7", {}, { submitted: true }, { bandScore: 0 }, { bandScore: "abc" }, { bandScore: -1 }]
      .forEach((r) => assert.equal(getSkillResultBand(r), null));
  });
});

describe("buildModeResultSummary", () => {
  it("single mode lists only its skill and has no overall band", () => {
    const s = withStatuses({ listening: "completed" }, { listening: { rawScore: 30, bandScore: 7 } });
    const sum = buildModeResultSummary(s, "listening");
    assert.equal(sum.isFullExam, false);
    assert.equal(sum.totalCount, 1);
    assert.equal(sum.completedCount, 1);
    assert.equal(sum.isCompleted, true);
    assert.equal(sum.overallBand, null);
    assert.deepEqual(sum.skills, [{ skill: "listening", isCompleted: true, bandScore: 7, rawScore: 30 }]);
  });
  it("full mode without all 4 completed has no overall band", () => {
    const s = withStatuses(
      { listening: "completed", reading: "completed" },
      { listening: { bandScore: 7, rawScore: 30 }, reading: { bandScore: 8, rawScore: 35 } }
    );
    const sum = buildModeResultSummary(s, "full");
    assert.equal(sum.isCompleted, false);
    assert.equal(sum.completedCount, 2);
    assert.equal(sum.overallBand, null);
  });
  it("full mode with all 4 completed computes overall band from available bands", () => {
    const s = withStatuses(
      { listening: "completed", reading: "completed", writing: "completed", speaking: "completed" },
      {
        listening: { bandScore: 7, rawScore: 30 },
        reading: { bandScore: 8, rawScore: 35 },
        writing: { submitted: true },
        speaking: { overall_band: 6 }
      }
    );
    const sum = buildModeResultSummary(s, "full");
    assert.equal(sum.isCompleted, true);
    assert.equal(sum.overallBand, 7); // avg(7, 8, 6) = 7.0
    assert.equal(sum.skills[2].bandScore, null);
    assert.equal(sum.skills[2].rawScore, null);
  });
  it("handles a missing session", () => {
    const sum = buildModeResultSummary(null, "bad-mode");
    assert.equal(sum.mode, "full");
    assert.equal(sum.completedCount, 0);
    assert.equal(sum.isCompleted, false);
    assert.equal(sum.overallBand, null);
  });
});

describe("resetSkillInSession", () => {
  it("resets one skill and leaves others intact", () => {
    const s = withStatuses(
      { listening: "completed", reading: "completed" },
      { listening: { bandScore: 7 }, reading: { bandScore: 8 } }
    );
    s.isFullyCompleted = true;
    s.completedAt = "x";
    const next = resetSkillInSession(s, "reading");
    assert.notEqual(next, s);
    assert.equal(next.skills.reading.status, "not_started");
    assert.equal(next.skills.reading.result, null);
    assert.equal(next.skills.reading.remainingSeconds, IELTS_SKILL_DURATIONS.reading);
    assert.equal(next.skills.reading.targetEndTime, null);
    assert.equal(next.skills.listening.status, "completed");
    assert.equal(next.isFullyCompleted, false);
    assert.equal(next.completedAt, null);
    assert.equal(s.skills.reading.status, "completed"); // input not mutated
  });
  it("returns input unchanged for bad session or skill", () => {
    const s = createDefaultSession("t1");
    assert.equal(resetSkillInSession(s, "grammar"), s);
    assert.equal(resetSkillInSession(null, "reading"), null);
    assert.deepEqual(resetSkillInSession({}, "reading"), {});
  });
});

describe("storage keys", () => {
  it("speaking notes keep the legacy key in full mode", () => {
    assert.equal(getSpeakingNotesKey("t1", "full"), LEGACY_SPEAKING_NOTES_KEY);
  });
  it("speaking notes are namespaced in single mode", () => {
    assert.equal(getSpeakingNotesKey("t1", "speaking"), "ielts_speaking_notes_t1__only_speaking");
  });
  it("mode storage key per test", () => {
    assert.equal(getSkillModeStorageKey("t1"), "ielts_skill_mode_t1");
  });
});

describe("loadSavedSkillMode / saveSkillMode", () => {
  beforeEach(() => localStorage.clear());
  it("defaults to full when nothing saved", () => {
    assert.equal(loadSavedSkillMode("t1"), "full");
  });
  it("round-trips a saved mode per test", () => {
    assert.equal(saveSkillMode("t1", " Writing "), "writing");
    assert.equal(loadSavedSkillMode("t1"), "writing");
    assert.equal(loadSavedSkillMode("t2"), "full");
  });
  it("normalizes invalid stored values", () => {
    localStorage.setItem(getSkillModeStorageKey("t1"), "hacked");
    assert.equal(loadSavedSkillMode("t1"), "full");
  });
  it("ignores missing test id", () => {
    assert.equal(saveSkillMode("", "reading"), "reading");
    assert.equal(localStorage.length, 0);
    assert.equal(loadSavedSkillMode(""), "full");
  });
  it("survives a throwing storage", () => {
    const original = globalThis.localStorage;
    globalThis.localStorage = { getItem() { throw new Error("x"); }, setItem() { throw new Error("x"); } };
    try {
      assert.equal(loadSavedSkillMode("t1"), "full");
      assert.equal(saveSkillMode("t1", "reading"), "reading");
    } finally {
      globalThis.localStorage = original;
    }
  });
});

describe("clearSkillModeArtifacts", () => {
  beforeEach(() => localStorage.clear());
  it("single reading mode clears only its own submission", () => {
    localStorage.setItem(getIeltsStorageKey("t1", "reading"), "{}");
    localStorage.setItem(getIeltsStorageKey("t1__only_reading", "reading"), "{}");
    clearSkillModeArtifacts("t1", "reading");
    assert.equal(localStorage.getItem(getIeltsStorageKey("t1__only_reading", "reading")), null);
    assert.equal(localStorage.getItem(getIeltsStorageKey("t1", "reading")), "{}");
  });
  it("single writing mode clears its essays and evals, not the full exam's", () => {
    localStorage.setItem("ielts_essay_t1_1", "full essay");
    localStorage.setItem("ielts_essay_t1__only_writing_1", "solo essay");
    localStorage.setItem("ielts_writing_eval_t1__only_writing_2", "{}");
    clearSkillModeArtifacts("t1", "writing");
    assert.equal(localStorage.getItem("ielts_essay_t1__only_writing_1"), null);
    assert.equal(localStorage.getItem("ielts_writing_eval_t1__only_writing_2"), null);
    assert.equal(localStorage.getItem("ielts_essay_t1_1"), "full essay");
  });
  it("single speaking mode keeps the full exam's legacy notes", () => {
    localStorage.setItem(LEGACY_SPEAKING_NOTES_KEY, "full");
    localStorage.setItem(getSpeakingNotesKey("t1", "speaking"), "solo");
    clearSkillModeArtifacts("t1", "speaking");
    assert.equal(localStorage.getItem(getSpeakingNotesKey("t1", "speaking")), null);
    assert.equal(localStorage.getItem(LEGACY_SPEAKING_NOTES_KEY), "full");
  });
  it("full mode clears the plain test keys and leaves single-mode keys", () => {
    localStorage.setItem(getIeltsStorageKey("t1", "listening"), "{}");
    localStorage.setItem(getIeltsStorageKey("t1__only_listening", "listening"), "{}");
    clearSkillModeArtifacts("t1", "full");
    assert.equal(localStorage.getItem(getIeltsStorageKey("t1", "listening")), null);
    assert.equal(localStorage.getItem(getIeltsStorageKey("t1__only_listening", "listening")), "{}");
  });
  it("full mode can clear a single skill", () => {
    localStorage.setItem(getIeltsStorageKey("t1", "listening"), "{}");
    localStorage.setItem(getIeltsStorageKey("t1", "reading"), "{}");
    clearSkillModeArtifacts("t1", "full", "reading");
    assert.equal(localStorage.getItem(getIeltsStorageKey("t1", "reading")), null);
    assert.equal(localStorage.getItem(getIeltsStorageKey("t1", "listening")), "{}");
  });
  it("does nothing without a test id", () => {
    localStorage.setItem(getIeltsStorageKey("t1", "reading"), "{}");
    clearSkillModeArtifacts("", "reading");
    assert.equal(localStorage.length, 1);
  });
});
