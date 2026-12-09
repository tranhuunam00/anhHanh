/**
 * IELTS Test Picker Utilities
 * Groups the Cambridge tests into books for the card list and summarizes the saved
 * progress of each test across exam modes (full exam or single skill).
 */

import { getExamSessionState } from "./ieltsExamTimer.js";
import {
  IELTS_SKILL_MODES,
  getModeStorageId,
  isModeCompleted,
  getSkillsForMode
} from "./ieltsSkillModeUtils.js";

export const IELTS_PICKER_ALL_BOOKS = "all";

/**
 * Extracts the Cambridge book number from a label like "Cambridge 17".
 * @returns {number} the number, or 0 when none is found
 */
export const getBookNumber = (book) => {
  if (typeof book !== "string") return 0;
  const match = book.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
};

/**
 * Groups tests by book, newest book first, tests in ascending order inside each book.
 * @param {Array<{id:string, book?:string, testNumber?:number}>} tests
 * @returns {Array<{book:string, tests:Array}>}
 */
export const groupIeltsTestsByBook = (tests) => {
  if (!Array.isArray(tests)) return [];
  const groups = new Map();
  tests.forEach((test) => {
    if (!test || !test.id) return;
    const book = typeof test.book === "string" && test.book.trim() ? test.book.trim() : "Other";
    if (!groups.has(book)) groups.set(book, []);
    groups.get(book).push(test);
  });
  return [...groups.entries()]
    .sort((a, b) => getBookNumber(b[0]) - getBookNumber(a[0]))
    .map(([book, list]) => ({
      book,
      tests: [...list].sort((a, b) => (a.testNumber || 0) - (b.testNumber || 0))
    }));
};

/**
 * Filters grouped books by the selected book chip ("all" keeps everything).
 */
export const filterBookGroups = (groups, selectedBook) => {
  if (!Array.isArray(groups)) return [];
  if (!selectedBook || selectedBook === IELTS_PICKER_ALL_BOOKS) return groups;
  return groups.filter((g) => g.book === selectedBook);
};

/**
 * Progress of one mode's session: "not_started" | "in_progress" | "completed".
 */
export const getModeProgressStatus = (session, mode) => {
  if (!session || !session.skills) return "not_started";
  if (isModeCompleted(session, mode)) return "completed";
  const touched = getSkillsForMode(mode).some((sk) => {
    const status = session.skills[sk]?.status;
    return status === "in_progress" || status === "completed";
  });
  return touched ? "in_progress" : "not_started";
};

/**
 * Summarizes saved progress of a test across all modes.
 * @param {string} testId
 * @param {(storageId:string) => object} [loadSession] injectable session loader
 * @returns {{status:string, modes:Array<{mode:string, status:string}>}}
 */
export const getTestProgressSummary = (testId, loadSession = getExamSessionState) => {
  if (typeof testId !== "string" || !testId.trim()) {
    return { status: "not_started", modes: [] };
  }
  const modes = IELTS_SKILL_MODES.map((mode) => {
    let session = null;
    try {
      session = loadSession(getModeStorageId(testId, mode));
    } catch {
      session = null;
    }
    return { mode, status: getModeProgressStatus(session, mode) };
  }).filter((m) => m.status !== "not_started");

  let status = "not_started";
  if (modes.some((m) => m.status === "in_progress")) status = "in_progress";
  else if (modes.length > 0) status = "completed";
  return { status, modes };
};
