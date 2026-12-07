import React from "react";
import { Globe } from "../Icons";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Compact UI language switcher for toggling between Vietnamese ("vi") and English ("en").
 * Variants:
 *  - "header": Compact button matching header utility actions (Globe icon + VI/EN badge)
 *  - "segmented": Two-option pill bar ("Tiếng Việt" | "English") for AuthGate or full selectors
 */
export const UiLanguageToggle = React.memo(({ variant = "header", className = "" }) => {
  const { language, setLanguage, toggleLanguage, t } = useLanguage();
  const isEnglish = language === "en";

  if (variant === "segmented") {
    return (
      <div
        role="group"
        aria-label={t("languageSelector.label")}
        title={t("languageSelector.tooltip")}
        className={className}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "4px",
          padding: "3px",
          borderRadius: "999px",
          background: "var(--bg-secondary)",
          border: "1px solid var(--border-color)",
        }}
      >
        <Globe size={14} style={{ color: "var(--primary)", marginLeft: "6px", flexShrink: 0 }} />
        {[
          { code: "vi", label: "Tiếng Việt" },
          { code: "en", label: "English" },
        ].map((opt) => {
          const active = language === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => setLanguage(opt.code)}
              aria-pressed={active}
              style={{
                border: "none",
                borderRadius: "999px",
                padding: "4px 10px",
                fontSize: "0.78rem",
                fontWeight: active ? 700 : 500,
                cursor: "pointer",
                background: active ? "var(--primary)" : "transparent",
                color: active ? "#ffffff" : "var(--text-secondary)",
                transition: "background 0.15s ease, color 0.15s ease",
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <button
      type="button"
      className={`btn btn-secondary btn-icon-text btn-ui-lang-toggle ${className}`.trim()}
      onClick={toggleLanguage}
      title={isEnglish ? t("languageSelector.switchToVi") : t("languageSelector.switchToEn")}
      aria-label={isEnglish ? t("languageSelector.switchToVi") : t("languageSelector.switchToEn")}
      data-testid="ui-language-toggle"
    >
      <Globe size={15} style={{ color: "var(--primary)" }} />
      <span className="ui-lang-badge" style={{ fontWeight: 700, letterSpacing: "0.02em" }}>
        {isEnglish ? "EN" : "VI"}
      </span>
    </button>
  );
});

UiLanguageToggle.displayName = "UiLanguageToggle";
