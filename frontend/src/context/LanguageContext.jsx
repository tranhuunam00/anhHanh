import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { UI_TRANSLATIONS } from "../i18n/index.js";
import {
  DEFAULT_UI_LANGUAGE,
  UI_LANGUAGE_OPTIONS,
  normalizeUiLanguage,
  getNextUiLanguage,
  readStoredUiLanguage,
  persistUiLanguage,
  translateKey,
} from "../utils/uiLanguageUtils.js";

const LanguageContext = createContext({
  language: DEFAULT_UI_LANGUAGE,
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: (key, params, fallback) => translateKey(UI_TRANSLATIONS, DEFAULT_UI_LANGUAGE, key, params, fallback),
  isEnglish: false,
  isVietnamese: true,
  options: UI_LANGUAGE_OPTIONS,
});

/**
 * Global UI Language Provider supporting instant switching between Vietnamese ("vi") and English ("en").
 */
export const LanguageProvider = ({ children, initialLanguage = null }) => {
  const [language, setLanguageState] = useState(() =>
    initialLanguage ? normalizeUiLanguage(initialLanguage) : readStoredUiLanguage()
  );

  useEffect(() => {
    persistUiLanguage(language);
  }, [language]);

  const setLanguage = useCallback((nextLang) => {
    setLanguageState((prev) => {
      const normalized = normalizeUiLanguage(
        typeof nextLang === "function" ? nextLang(prev) : nextLang
      );
      persistUiLanguage(normalized);
      return normalized;
    });
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => {
      const next = getNextUiLanguage(prev);
      persistUiLanguage(next);
      return next;
    });
  }, []);

  const t = useCallback(
    (key, params = null, fallback = undefined) =>
      translateKey(UI_TRANSLATIONS, language, key, params, fallback),
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage,
      t,
      isEnglish: language === "en",
      isVietnamese: language === "vi",
      options: UI_LANGUAGE_OPTIONS,
    }),
    [language, setLanguage, toggleLanguage, t]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
