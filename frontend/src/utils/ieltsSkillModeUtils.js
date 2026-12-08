/**
 * IELTS Skill Mode Utilities
 * Lets a candidate take the whole exam ("full", all 4 skills in order) or a single skill
 * (listening | reading | writing | speaking). Each mode keeps its own session, answers and
 * timers in localStorage so results never mix between modes.
 */

import {
  IELTS_SKILL_ORDER,
  IELTS_SKILL_DURATIONS,
  clearExamLocalArtifacts
} from "./ieltsExamTimer.js";
import { calculateOverallIeltsBand } from "./ieltsBandConversion.js";
import { clearIeltsSubmission } from "./ieltsStorageUtils.js";

export const IELTS_FULL_MODE = "full";
export const DEFAULT_IELTS_SKILL_MODE = IELTS_FULL_MODE;
export const IELTS_SKILL_MODES = Object.freeze([IELTS_FULL_MODE, ...IELTS_SKILL_ORDER]);

/** Speaking notes key used by the full exam (kept for backward compatibility). */
export const LEGACY_SPEAKING_NOTES_KEY = "ielts_speaking_notes_cam21_t2";

/**
 * Normalizes any input to a valid skill mode, falling back to "full".
 * @param {unknown} mode
 * @returns {string}
 */
export const normalizeIeltsSkillMode = (mode) => {
  if (typeof mode !== "string") return DEFAULT_IELTS_SKILL_MODE;
  const clean = mode.trim().toLowerCase();
  return IELTS_SKILL_MODES.includes(clean) ? clean : DEFAULT_IELTS_SKILL_MODE;
};

/** True when the mode is the full 4-skill exam. */
export const isFullExamMode = (mode) => normalizeIeltsSkillMode(mode) === IELTS_FULL_MODE;

/**
 * Skills taken in a mode, in official order.
 * @param {string} mode
 * @returns {string[]}
 */
export const getSkillsForMode = (mode) => {
  const m = normalizeIeltsSkillMode(mode);
  return m === IELTS_FULL_MODE ? [...IELTS_SKILL_ORDER] : [m];
};

/** True when the skill belongs to the mode. */
export const isSkillInMode = (mode, skill) => getSkillsForMode(mode).includes(skill);

/**
 * Storage namespace for a test in a mode. The full exam keeps the plain test id so
 * existing saved progress stays valid; a single skill gets its own suffix.
 * @param {string} testId
 * @param {string} mode
 * @returns {string}
 */
export const getModeStorageId = (testId, mode) => {
  if (typeof testId !== "string" || !testId.trim()) return testId;
  const m = normalizeIeltsSkillMode(mode);
  return m === IELTS_FULL_MODE ? testId : `${testId}__only_${m}`;
};

/** Next skill to take after `currentSkill` within the mode, or null when it is the last. */
export const getNextSkillInMode = (mode, currentSkill) => {
  const skills = getSkillsForMode(mode);
  const idx = skills.indexOf(currentSkill);
  if (idx === -1 || idx >= skills.length - 1) return null;
  return skills[idx + 1];
};

const isCompleted = (session, skill) => session?.skills?.[skill]?.status === "completed";

/**
 * A skill is accessible when it belongs to the mode and every earlier skill of the mode
 * has been completed (sequential rule of the real exam).
 */
export const canAccessSkillInMode = (session, mode, skill) => {
  if (!session || !session.skills) return false;
  const skills = getSkillsForMode(mode);
  const idx = skills.indexOf(skill);
  if (idx === -1) return false;
  return skills.slice(0, idx).every((sk) => isCompleted(session, sk));
};

/** First not-yet-completed skill of the mode; the mode's first skill when all are done. */
export const getFirstIncompleteSkillInMode = (session, mode) => {
  const skills = getSkillsForMode(mode);
  return skills.find((sk) => !isCompleted(session, sk)) || skills[0];
};

/** True when every skill of the mode is completed. */
export const isModeCompleted = (session, mode) => {
  if (!session || !session.skills) return false;
  return getSkillsForMode(mode).every((sk) => isCompleted(session, sk));
};

/**
 * Extracts a numeric band from a skill result ({ bandScore } or AI { overall_band }).
 * @returns {number|null}
 */
export const getSkillResultBand = (result) => {
  if (!result || typeof result !== "object") return null;
  const raw = result.bandScore ?? result.overall_band;
  const band = parseFloat(raw);
  return Number.isFinite(band) && band > 0 ? band : null;
};

/**
 * Builds the result summary for the skills of a mode. Overall band is only computed for a
 * completed full exam (all 4 skills submitted); otherwise it is null.
 */
export const buildModeResultSummary = (session, mode) => {
  const m = normalizeIeltsSkillMode(mode);
  const skills = getSkillsForMode(m).map((skill) => {
    const result = session?.skills?.[skill]?.result || null;
    const raw = result?.rawScore;
    return {
      skill,
      isCompleted: isCompleted(session, skill),
      bandScore: getSkillResultBand(result),
      rawScore: typeof raw === "number" && Number.isFinite(raw) ? raw : null
    };
  });
  const completedCount = skills.filter((s) => s.isCompleted).length;
  const allDone = completedCount === skills.length;
  const isFullExam = m === IELTS_FULL_MODE;
  const overallBand = isFullExam && allDone
    ? calculateOverallIeltsBand(skills.map((s) => s.bandScore))
    : null;

  return {
    mode: m,
    isFullExam,
    skills,
    completedCount,
    totalCount: skills.length,
    isCompleted: allDone,
    overallBand
  };
};

/**
 * Returns a new session where one skill is back to "not_started" with a full timer.
 * Does not persist; activateSkillTimer() saves the session afterwards.
 */
export const resetSkillInSession = (session, skill) => {
  if (!session || !session.skills || !IELTS_SKILL_ORDER.includes(skill)) return session;
  return {
    ...session,
    isFullyCompleted: false,
    completedAt: null,
    skills: {
      ...session.skills,
      [skill]: {
        ...session.skills[skill],
        status: "not_started",
        duration: IELTS_SKILL_DURATIONS[skill],
        remainingSeconds: IELTS_SKILL_DURATIONS[skill],
        targetEndTime: null,
        completedAt: null,
        result: null
      }
    }
  };
};

/** localStorage key holding the speaking notes of a mode. */
export const getSpeakingNotesKey = (testId, mode) => {
  if (isFullExamMode(mode)) return LEGACY_SPEAKING_NOTES_KEY;
  return `ielts_speaking_notes_${getModeStorageId(testId, mode)}`;
};

/** localStorage key remembering the last mode chosen for a test. */
export const getSkillModeStorageKey = (testId) => `ielts_skill_mode_${testId}`;

/** Loads the last mode chosen for a test; "full" when nothing valid is stored. */
export const loadSavedSkillMode = (testId) => {
  try {
    if (typeof localStorage === "undefined" || !testId) return DEFAULT_IELTS_SKILL_MODE;
    return normalizeIeltsSkillMode(localStorage.getItem(getSkillModeStorageKey(testId)));
  } catch {
    return DEFAULT_IELTS_SKILL_MODE;
  }
};

/** Persists the mode chosen for a test. Returns the normalized mode. */
export const saveSkillMode = (testId, mode) => {
  const m = normalizeIeltsSkillMode(mode);
  try {
    if (typeof localStorage !== "undefined" && testId) {
      localStorage.setItem(getSkillModeStorageKey(testId), m);
    }
  } catch {
    /* ignore quota / privacy errors */
  }
  return m;
};

const removeKeysWithPrefix = (prefix) => {
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(prefix)) keys.push(k);
  }
  keys.forEach((k) => localStorage.removeItem(k));
};

/**
 * Clears saved answers of a mode. Full mode delegates to clearExamLocalArtifacts (optionally
 * for one skill); a single-skill mode only touches its own namespaced keys.
 */
export const clearSkillModeArtifacts = (testId, mode, skill = null) => {
  if (!testId) return;
  const m = normalizeIeltsSkillMode(mode);
  if (m === IELTS_FULL_MODE) {
    clearExamLocalArtifacts(testId, skill);
    return;
  }
  const storageId = getModeStorageId(testId, m);
  clearIeltsSubmission(storageId, m);
  if (typeof localStorage === "undefined") return;
  try {
    if (m === "writing") {
      removeKeysWithPrefix(`ielts_essay_${storageId}_`);
      removeKeysWithPrefix(`ielts_writing_eval_${storageId}_`);
    }
    if (m === "speaking") {
      localStorage.removeItem(getSpeakingNotesKey(testId, m));
    }
  } catch {
    /* ignore */
  }
};
