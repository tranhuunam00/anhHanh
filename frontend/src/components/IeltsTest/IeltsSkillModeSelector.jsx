import React from "react";
import { Layers, Headphones, BookOpen, PenTool, Mic } from "../../constants/icons.js";
import { IELTS_SKILL_MODES, normalizeIeltsSkillMode } from "../../utils/ieltsSkillModeUtils.js";
import { useLanguage } from "../../context/LanguageContext.jsx";
import "../../styles/ieltsSkillMode.css";

const MODE_ICONS = {
  full: Layers,
  listening: Headphones,
  reading: BookOpen,
  writing: PenTool,
  speaking: Mic
};

/**
 * Picker for the exam mode: the full 4-skill exam (default) or a single skill.
 */
export const IeltsSkillModeSelector = ({ value, onChange, disabled = false }) => {
  const { t } = useLanguage();
  const current = normalizeIeltsSkillMode(value);

  return (
    <fieldset className="ielts-skill-mode-picker" disabled={disabled}>
      <legend className="ielts-skill-mode-heading">{t("ieltsSkillMode.heading")}</legend>
      <div className="ielts-skill-mode-options" role="radiogroup" aria-label={t("ieltsSkillMode.heading")}>
        {IELTS_SKILL_MODES.map((mode) => {
          const Icon = MODE_ICONS[mode];
          const isActive = mode === current;
          return (
            <button
              key={mode}
              type="button"
              role="radio"
              aria-checked={isActive}
              className={`ielts-skill-mode-option ${mode === "full" ? "is-full" : ""} ${isActive ? "active" : ""}`}
              onClick={() => !isActive && onChange?.(mode)}
            >
              <Icon size={16} />
              <span className="ielts-skill-mode-text">
                <span className="ielts-skill-mode-label">{t(`ieltsSkillMode.${mode}`)}</span>
                <span className="ielts-skill-mode-detail">
                  {mode === "full" ? t("ieltsSkillMode.fullDetail") : t("ieltsSkillMode.singleDetail")}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      <p className="ielts-skill-mode-hint">{t("ieltsSkillMode.hint")}</p>
    </fieldset>
  );
};
