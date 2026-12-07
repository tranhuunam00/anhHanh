export const SOURCE_LANGUAGES = [
  { code: "en", name: "English", label: "Tiếng Anh (EN)", enLabel: "English (EN)" },
  { code: "auto", name: "Auto", label: "Tự động (Auto)", enLabel: "Auto Detect" },
  { code: "fr", name: "Français", label: "Tiếng Pháp (FR)", enLabel: "French (FR)" },
  { code: "ja", name: "日本語", label: "Tiếng Nhật (JA)", enLabel: "Japanese (JA)" },
  { code: "ko", name: "한국어", label: "Tiếng Hàn (KO)", enLabel: "Korean (KO)" },
  { code: "zh", name: "中文", label: "Tiếng Trung (ZH)", enLabel: "Chinese (ZH)" },
  { code: "de", name: "Deutsch", label: "Tiếng Đức (DE)", enLabel: "German (DE)" },
  { code: "es", name: "Español", label: "Tiếng TBN (ES)", enLabel: "Spanish (ES)" },
  { code: "vi", name: "Tiếng Việt", label: "Tiếng Việt (VI)", enLabel: "Vietnamese (VI)" },
];

export const TARGET_LANGUAGES = [
  { code: "vi", name: "Tiếng Việt", label: "Tiếng Việt (VI)", enLabel: "Vietnamese (VI)" },
  { code: "en", name: "English", label: "Tiếng Anh (EN)", enLabel: "English (EN)" },
  { code: "fr", name: "Français", label: "Tiếng Pháp (FR)", enLabel: "French (FR)" },
  { code: "ja", name: "日本語", label: "Tiếng Nhật (JA)", enLabel: "Japanese (JA)" },
  { code: "ko", name: "한국어", label: "Tiếng Hàn (KO)", enLabel: "Korean (KO)" },
  { code: "zh", name: "中文", label: "Tiếng Trung (ZH)", enLabel: "Chinese (ZH)" },
  { code: "de", name: "Deutsch", label: "Tiếng Đức (DE)", enLabel: "German (DE)" },
  { code: "es", name: "Español", label: "Tiếng TBN (ES)", enLabel: "Spanish (ES)" },
  { code: "none", name: "Không dịch", label: "Không dịch", enLabel: "No translation" },
];

/**
 * Return localized display label for a source/target language option.
 */
export function getLanguageOptionLabel(lang, uiLang = "vi") {
  if (!lang || typeof lang !== "object") return "";
  if (uiLang === "en" && lang.enLabel) return lang.enLabel;
  return lang.label || lang.name || lang.code || "";
}

export const SPEECH_LANG_MAP = {
  en: "en-US",
  fr: "fr-FR",
  ja: "ja-JP",
  ko: "ko-KR",
  zh: "zh-CN",
  de: "de-DE",
  es: "es-ES",
  vi: "vi-VN",
  ru: "ru-RU",
  it: "it-IT",
  pt: "pt-BR",
};
