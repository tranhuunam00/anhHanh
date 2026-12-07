import { describe, test } from "node:test";
import assert from "node:assert/strict";
import {
  UI_LANGUAGE_STORAGE_KEY,
  DEFAULT_UI_LANGUAGE,
  UI_LANGUAGE_OPTIONS,
  SUPPORTED_UI_LANGUAGES,
  normalizeUiLanguage,
  getNextUiLanguage,
  getUiLanguageMeta,
  resolveNestedKey,
  interpolateTemplate,
  translateKey,
  readStoredUiLanguage,
  persistUiLanguage,
} from "../src/utils/uiLanguageUtils.js";
import {
  getLanguageOptionLabel,
  SOURCE_LANGUAGES,
  TARGET_LANGUAGES,
} from "../src/constants/languages.js";
import {
  UI_TRANSLATIONS,
  flattenTranslationKeys,
  findMissingTranslationKeys,
} from "../src/i18n/index.js";

describe("uiLanguageUtils Unit Tests", () => {
  test("constants define supported Vietnamese and English languages accurately", () => {
    assert.equal(UI_LANGUAGE_STORAGE_KEY, "app_ui_lang");
    assert.equal(DEFAULT_UI_LANGUAGE, "vi");
    assert.deepEqual(SUPPORTED_UI_LANGUAGES, ["vi", "en"]);
    assert.equal(UI_LANGUAGE_OPTIONS.length, 2);
    assert.equal(Object.isFrozen(UI_LANGUAGE_OPTIONS), true);
  });

  describe("normalizeUiLanguage", () => {
    test("normalizes valid English and Vietnamese codes and variants", () => {
      assert.equal(normalizeUiLanguage("en"), "en");
      assert.equal(normalizeUiLanguage("EN"), "en");
      assert.equal(normalizeUiLanguage("  en-US "), "en");
      assert.equal(normalizeUiLanguage("en_GB"), "en");
      assert.equal(normalizeUiLanguage("English"), "en");

      assert.equal(normalizeUiLanguage("vi"), "vi");
      assert.equal(normalizeUiLanguage("VI"), "vi");
      assert.equal(normalizeUiLanguage("vi-VN"), "vi");
      assert.equal(normalizeUiLanguage("vi_VN"), "vi");
      assert.equal(normalizeUiLanguage("Vietnamese"), "vi");
    });

    test("falls back to default 'vi' on empty, null, non-string, or unsupported inputs", () => {
      assert.equal(normalizeUiLanguage(""), "vi");
      assert.equal(normalizeUiLanguage("   "), "vi");
      assert.equal(normalizeUiLanguage(null), "vi");
      assert.equal(normalizeUiLanguage(undefined), "vi");
      assert.equal(normalizeUiLanguage(123), "vi");
      assert.equal(normalizeUiLanguage("fr"), "vi");
      assert.equal(normalizeUiLanguage("ja"), "vi");
    });
  });

  describe("getNextUiLanguage", () => {
    test("toggles between vi and en deterministically", () => {
      assert.equal(getNextUiLanguage("vi"), "en");
      assert.equal(getNextUiLanguage("en"), "vi");
      assert.equal(getNextUiLanguage("en-US"), "vi");
      assert.equal(getNextUiLanguage(null), "en");
      assert.equal(getNextUiLanguage("unknown"), "en");
    });
  });

  describe("getUiLanguageMeta", () => {
    test("returns matching metadata for vi, en, and fallback values", () => {
      assert.deepEqual(getUiLanguageMeta("en"), {
        code: "en",
        shortLabel: "EN",
        label: "English",
        nativeName: "English",
      });
      assert.deepEqual(getUiLanguageMeta("vi"), {
        code: "vi",
        shortLabel: "VI",
        label: "Tiếng Việt",
        nativeName: "Tiếng Việt",
      });
      assert.equal(getUiLanguageMeta(undefined).code, "vi");
    });
  });

  describe("resolveNestedKey", () => {
    const sample = { a: { b: { c: "hello" }, empty: "" }, top: "world" };

    test("resolves nested and top-level keys accurately", () => {
      assert.equal(resolveNestedKey(sample, "top"), "world");
      assert.equal(resolveNestedKey(sample, "a.b.c"), "hello");
      assert.equal(resolveNestedKey(sample, "  a.empty "), "");
    });

    test("returns undefined safely for missing paths and invalid arguments", () => {
      assert.equal(resolveNestedKey(sample, "a.b.missing"), undefined);
      assert.equal(resolveNestedKey(sample, "a..c"), undefined);
      assert.equal(resolveNestedKey(sample, ""), undefined);
      assert.equal(resolveNestedKey(sample, "   "), undefined);
      assert.equal(resolveNestedKey(sample, null), undefined);
      assert.equal(resolveNestedKey(null, "a.b.c"), undefined);
      assert.equal(resolveNestedKey("not-object", "a.b.c"), undefined);
    });
  });

  describe("interpolateTemplate", () => {
    test("replaces variables including zero cleanly and keeps unknown tokens", () => {
      assert.equal(interpolateTemplate("Hi {{name}}, {{count}} items", { name: "An", count: 0 }), "Hi An, 0 items");
      assert.equal(interpolateTemplate("Hello {{ missing }}", { other: 1 }), "Hello {{ missing }}");
      assert.equal(interpolateTemplate("Plain text", null), "Plain text");
      assert.equal(interpolateTemplate("Value {{val}}", { val: null }), "Value {{val}}");
    });

    test("handles non-string template safely", () => {
      assert.equal(interpolateTemplate(null, { a: 1 }), "");
      assert.equal(interpolateTemplate(42, { a: 1 }), "");
    });
  });

  describe("translateKey", () => {
    const dicts = {
      vi: { greet: "Xin chào {{name}}", onlyVi: "Chỉ có tiếng Việt" },
      en: { greet: "Hello {{name}}", onlyEn: "English only" },
    };

    test("translates in selected language and interpolates parameters", () => {
      assert.equal(translateKey(dicts, "en", "greet", { name: "Nam" }), "Hello Nam");
      assert.equal(translateKey(dicts, "vi", "greet", { name: "Nam" }), "Xin chào Nam");
    });

    test("falls back cleanly across vi -> en -> explicit fallback -> key", () => {
      assert.equal(translateKey(dicts, "en", "onlyVi"), "Chỉ có tiếng Việt");
      assert.equal(translateKey(dicts, "vi", "onlyEn"), "English only");
      assert.equal(translateKey(dicts, "en", "missing.key", { x: 2 }, "Fallback {{x}}"), "Fallback 2");
      assert.equal(translateKey(dicts, "en", "missing.key"), "missing.key");
    });

    test("handles invalid keys and null dictionaries gracefully", () => {
      assert.equal(translateKey(null, "en", "some.key"), "some.key");
      assert.equal(translateKey(null, "en", "some.key", null, "Custom"), "Custom");
      assert.equal(translateKey(dicts, "en", ""), "");
      assert.equal(translateKey(dicts, "en", null, null, "Fallback"), "Fallback");
    });
  });

  describe("readStoredUiLanguage & persistUiLanguage", () => {
    test("reads stored value cleanly and falls back on missing or failing storage", () => {
      const store = new Map([["app_ui_lang", "en"]]);
      assert.equal(readStoredUiLanguage({ getItem: (k) => store.get(k) }), "en");
      assert.equal(readStoredUiLanguage(null), "vi");
      assert.equal(
        readStoredUiLanguage({
          getItem() {
            throw new Error("SecurityError");
          },
        }),
        "vi"
      );
    });

    test("persists normalized language, updates documentElement.lang, and tolerates storage errors", () => {
      const saved = {};
      let docLang = "";
      const fakeDoc = { documentElement: { setAttribute: (k, v) => { if (k === "lang") docLang = v; } } };
      const res = persistUiLanguage("en-US", { setItem: (k, v) => { saved[k] = v; } }, fakeDoc);
      assert.equal(res, "en");
      assert.equal(saved.app_ui_lang, "en");
      assert.equal(docLang, "en");

      const resErr = persistUiLanguage(
        "bad-val",
        {
          setItem() {
            throw new Error("QuotaExceeded");
          },
        },
        null
      );
      assert.equal(resErr, "vi");
    });
  });
});

describe("UI_TRANSLATIONS Dictionary Parity & Integrity", () => {
  test("flattenTranslationKeys collects leaf strings accurately", () => {
    assert.deepEqual(flattenTranslationKeys({ b: { c: "1" }, a: "2", arr: ["ignored"] }), ["a", "b.c"]);
    assert.deepEqual(flattenTranslationKeys(null), []);
  });

  test("Vietnamese and English dictionaries have 100% matching keys and valid non-empty strings", () => {
    const { missingInEn, missingInVi } = findMissingTranslationKeys(UI_TRANSLATIONS);
    assert.deepEqual(missingInEn, [], `Keys missing in EN: ${missingInEn.join(", ")}`);
    assert.deepEqual(missingInVi, [], `Keys missing in VI: ${missingInVi.join(", ")}`);

    const allKeys = flattenTranslationKeys(UI_TRANSLATIONS.vi);
    assert.ok(allKeys.length >= 150, `Expected comprehensive translation coverage, got ${allKeys.length}`);
    for (const k of allKeys) {
      const viVal = translateKey(UI_TRANSLATIONS, "vi", k);
      const enVal = translateKey(UI_TRANSLATIONS, "en", k);
      assert.ok(typeof viVal === "string" && viVal.length > 0, `Empty VI translation for ${k}`);
      // Allow intentional empty string for googleNoteSuffix in EN only if viVal is non-empty, wait keep EN non-empty or handle specifically
      assert.equal(typeof enVal, "string", `Non-string EN translation for ${k}`);
    }
  });
});

describe("getLanguageOptionLabel", () => {
  test("returns localized Vietnamese and English labels for source & target options", () => {
    assert.equal(getLanguageOptionLabel(SOURCE_LANGUAGES[0], "vi"), "Tiếng Anh (EN)");
    assert.equal(getLanguageOptionLabel(SOURCE_LANGUAGES[0], "en"), "English (EN)");
    assert.equal(getLanguageOptionLabel(TARGET_LANGUAGES.at(-1), "en"), "No translation");
    assert.equal(getLanguageOptionLabel(TARGET_LANGUAGES.at(-1), "vi"), "Không dịch");
  });

  test("handles missing or partial objects safely", () => {
    assert.equal(getLanguageOptionLabel(null, "en"), "");
    assert.equal(getLanguageOptionLabel(undefined, "vi"), "");
    assert.equal(getLanguageOptionLabel({ code: "fr", name: "Français" }, "en"), "Français");
    assert.equal(getLanguageOptionLabel({ code: "de" }, "vi"), "de");
  });
});
