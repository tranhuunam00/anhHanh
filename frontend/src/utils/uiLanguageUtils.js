/**
 * UI Language Utilities (Vietnamese <-> English)
 * Pure, DOM-safe helper functions for resolving, persisting, and interpolating UI copy.
 */

export const UI_LANGUAGE_STORAGE_KEY = "app_ui_lang";
export const DEFAULT_UI_LANGUAGE = "vi";

export const UI_LANGUAGE_OPTIONS = Object.freeze([
  Object.freeze({ code: "vi", shortLabel: "VI", label: "Tiếng Việt", nativeName: "Tiếng Việt" }),
  Object.freeze({ code: "en", shortLabel: "EN", label: "English", nativeName: "English" }),
]);

export const SUPPORTED_UI_LANGUAGES = Object.freeze(UI_LANGUAGE_OPTIONS.map((o) => o.code));

/**
 * Normalize an arbitrary locale/language string into "vi" or "en".
 * Falls back safely to DEFAULT_UI_LANGUAGE ("vi") on unknown/empty inputs.
 */
export function normalizeUiLanguage(lang) {
  if (typeof lang !== "string") return DEFAULT_UI_LANGUAGE;
  const trimmed = lang.trim().toLowerCase();
  if (!trimmed) return DEFAULT_UI_LANGUAGE;
  if (trimmed === "en" || trimmed.startsWith("en-") || trimmed.startsWith("en_") || trimmed === "english") {
    return "en";
  }
  if (trimmed === "vi" || trimmed.startsWith("vi-") || trimmed.startsWith("vi_") || trimmed === "vietnamese") {
    return "vi";
  }
  return DEFAULT_UI_LANGUAGE;
}

/**
 * Return the opposite UI language when toggling between "vi" and "en".
 */
export function getNextUiLanguage(currentLang) {
  return normalizeUiLanguage(currentLang) === "en" ? "vi" : "en";
}

/**
 * Return metadata object for a given language code.
 */
export function getUiLanguageMeta(lang) {
  const code = normalizeUiLanguage(lang);
  return UI_LANGUAGE_OPTIONS.find((opt) => opt.code === code) || UI_LANGUAGE_OPTIONS[0];
}

/**
 * Resolve a dot-separated key (e.g. "header.loadLesson") inside a nested dictionary.
 */
export function resolveNestedKey(dict, key) {
  if (!dict || typeof dict !== "object") return undefined;
  if (typeof key !== "string" || !key.trim()) return undefined;
  const parts = key.trim().split(".");
  let current = dict;
  for (const part of parts) {
    if (!part || !current || typeof current !== "object" || !(part in current)) {
      return undefined;
    }
    current = current[part];
  }
  return current;
}

/**
 * Interpolate `{{token}}` placeholders in a template string using `params`.
 */
export function interpolateTemplate(template, params = null) {
  if (typeof template !== "string") return "";
  if (!params || typeof params !== "object") return template;
  return template.replace(/\{\{\s*([a-zA-Z0-9_]+)\s*\}\}/g, (match, name) => {
    if (Object.prototype.hasOwnProperty.call(params, name) && params[name] !== undefined && params[name] !== null) {
      return String(params[name]);
    }
    return match;
  });
}

/**
 * Look up a translation key across `dictionaries` with fallback to default language, explicit fallback, or key.
 */
export function translateKey(dictionaries, lang, key, params = null, fallback = undefined) {
  if (typeof key !== "string" || !key.trim()) {
    return typeof fallback === "string" ? interpolateTemplate(fallback, params) : "";
  }
  if (!dictionaries || typeof dictionaries !== "object") {
    return typeof fallback === "string" ? interpolateTemplate(fallback, params) : key;
  }

  const normalizedLang = normalizeUiLanguage(lang);
  const candidateLangs = [normalizedLang, DEFAULT_UI_LANGUAGE, "en"];
  let rawValue;

  for (const candidate of candidateLangs) {
    const resolved = resolveNestedKey(dictionaries[candidate], key);
    if (typeof resolved === "string") {
      rawValue = resolved;
      break;
    }
  }

  if (typeof rawValue !== "string") {
    rawValue = typeof fallback === "string" ? fallback : key;
  }

  return interpolateTemplate(rawValue, params);
}

/**
 * Safely read persisted UI language from a Web Storage-compatible object.
 */
export function readStoredUiLanguage(storage = typeof window !== "undefined" ? window.localStorage : null) {
  if (!storage || typeof storage.getItem !== "function") {
    return DEFAULT_UI_LANGUAGE;
  }
  try {
    const raw = storage.getItem(UI_LANGUAGE_STORAGE_KEY);
    return normalizeUiLanguage(raw);
  } catch {
    return DEFAULT_UI_LANGUAGE;
  }
}

/**
 * Persist normalized UI language to storage and sync `<html lang="...">`.
 */
export function persistUiLanguage(
  lang,
  storage = typeof window !== "undefined" ? window.localStorage : null,
  doc = typeof document !== "undefined" ? document : null
) {
  const normalized = normalizeUiLanguage(lang);
  if (storage && typeof storage.setItem === "function") {
    try {
      storage.setItem(UI_LANGUAGE_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }
  if (doc && doc.documentElement) {
    doc.documentElement.setAttribute("lang", normalized);
  }
  return normalized;
}
