import { commonTranslations } from "./commonTranslations.js";
import { learningTranslations } from "./learningTranslations.js";
import { ieltsSkillModeTranslations } from "./ieltsSkillModeTranslations.js";

export const UI_TRANSLATIONS = Object.freeze({
  vi: {
    ...commonTranslations.vi,
    ...learningTranslations.vi,
    ...ieltsSkillModeTranslations.vi,
  },
  en: {
    ...commonTranslations.en,
    ...learningTranslations.en,
    ...ieltsSkillModeTranslations.en,
  },
});

/**
 * Recursively flatten all leaf string keys in a translation object into dot-notation paths.
 */
export function flattenTranslationKeys(obj, prefix = "") {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
    return [];
  }
  const keys = [];
  for (const [k, v] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") {
      keys.push(path);
    } else if (v && typeof v === "object" && !Array.isArray(v)) {
      keys.push(...flattenTranslationKeys(v, path));
    }
  }
  return keys.sort();
}

/**
 * Find any key parity gaps or empty leaf strings between "vi" and "en" translation bundles.
 */
export function findMissingTranslationKeys(translations = UI_TRANSLATIONS) {
  const viKeys = new Set(flattenTranslationKeys(translations?.vi));
  const enKeys = new Set(flattenTranslationKeys(translations?.en));

  const missingInEn = [...viKeys].filter((k) => !enKeys.has(k));
  const missingInVi = [...enKeys].filter((k) => !viKeys.has(k));

  return { missingInEn, missingInVi };
}
