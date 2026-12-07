import React, { useState, useMemo } from "react";
import { PRESET_LANGUAGES, PRESET_LESSONS_BY_CATEGORY } from "../../constants/presets";
import { extractYouTubeId } from "../../utils/textNormalizer";
import {
  Lightbulb,
  Clock,
  PlayCircle,
  Globe,
  MessageCircle,
  Target,
  GraduationCap,
  ArrowRight
} from "../Icons";
import { IeltsPresetsView } from "./IeltsPresetsView";
import { useLanguage } from "../../context/LanguageContext";
import "../../styles/ieltsPresets.css";

function renderCategoryIcon(iconKey, size = 15) {
  if (iconKey === "message") return <MessageCircle size={size} />;
  if (iconKey === "target") return <Target size={size} />;
  if (iconKey === "graduation") return <GraduationCap size={size} />;
  return <Globe size={size} />;
}

export const PresetsSection = React.memo(({ activeUrl, onSelectPreset, isLoading }) => {
  const { t } = useLanguage();
  const [selectedLang, setSelectedLang] = useState("en");
  const [selectedSubcat, setSelectedSubcat] = useState("en_general");

  const activeId = extractYouTubeId(activeUrl);

  // Determine current active category key
  const activeCategoryKey = useMemo(() => {
    if (selectedLang === "en") {
      return selectedSubcat;
    }
    return selectedLang;
  }, [selectedLang, selectedSubcat]);

  const currentCategoryData = PRESET_LESSONS_BY_CATEGORY[activeCategoryKey] || PRESET_LESSONS_BY_CATEGORY.en_general;
  const currentLangObj = PRESET_LANGUAGES.find((l) => l.id === selectedLang) || PRESET_LANGUAGES[0];

  const handleLangChange = (lang) => {
    setSelectedLang(lang.id);
    if (lang.hasSubcategories && lang.subcategories?.length > 0) {
      setSelectedSubcat(lang.subcategories[0].id);
    } else {
      setSelectedSubcat(lang.defaultCategory || lang.id);
    }
  };

  return (
    <section className="bottom-presets-section">
      <div className="presets-section-header">
        <div className="presets-header-title">
          <PlayCircle size={22} style={{ verticalAlign: "middle", marginRight: 6 }} />
          <span>{t("presets.sectionTitle")}</span>
          <span className="presets-header-badge">
            {t("presets.levelBadgeStart")} <ArrowRight size={12} style={{ verticalAlign: "middle", margin: "0 2px" }} /> {t("presets.levelBadgeEnd")}
          </span>
        </div>
        <p className="presets-header-subtitle">
          <Lightbulb size={16} color="var(--primary, #6366f1)" style={{ verticalAlign: "middle", marginRight: 6 }} />
          {t("presets.sectionSubtitleBefore")}<strong>{t("presets.sectionSubtitleStrong")}</strong>{t("presets.sectionSubtitleAfter")}
        </p>
      </div>

      {/* Main Language Selector Tabs */}
      <div className="presets-lang-tabs" role="tablist">
        {PRESET_LANGUAGES.map((lang) => {
          const isLangActive = selectedLang === lang.id;
          return (
            <button
              key={lang.id}
              type="button"
              role="tab"
              aria-selected={isLangActive}
              className={`preset-lang-tab ${isLangActive ? "active" : ""}`}
              onClick={() => handleLangChange(lang)}
            >
              <Globe size={15} className="preset-lang-icon" />
              <span className="preset-lang-code-badge">{lang.code || lang.id.toUpperCase()}</span>
              <span className="preset-lang-name">{lang.name}</span>
            </button>
          );
        })}
      </div>

      {/* Subcategory Tabs (for English: General, TOEIC, IELTS) */}
      {currentLangObj.hasSubcategories && currentLangObj.subcategories && (
        <div className="presets-subcat-tabs" role="tablist">
          {currentLangObj.subcategories.map((sub) => {
            const isSubActive = selectedSubcat === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                role="tab"
                aria-selected={isSubActive}
                className={`preset-subcat-tab ${isSubActive ? "active" : ""}`}
                onClick={() => setSelectedSubcat(sub.id)}
              >
                <span className="preset-subcat-icon">{renderCategoryIcon(sub.iconKey, 15)}</span>
                <span className="preset-subcat-name">{sub.name}</span>
                <span className="preset-subcat-tag">{sub.tag}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* Render dedicated IELTS Cambridge view ONLY for en_ielts without affecting any other tab */}
      {activeCategoryKey === "en_ielts" ? (
        <IeltsPresetsView
          onSelectPreset={onSelectPreset}
          isLoading={isLoading}
          activeUrl={activeUrl}
        />
      ) : (
        <>
          {/* Category Overview & Level Steps */}
          <div className="presets-level-overview">
            <div className="presets-category-info">
              <span className="presets-category-icon">
                {renderCategoryIcon(currentCategoryData.iconKey, 15)}
              </span>
              <span className="presets-category-desc">{currentCategoryData.desc}</span>
            </div>
            <div className="presets-level-stepper">
              <span className="step-tag step-1">{t("presets.step1")}</span>
              <span className="step-arrow"><ArrowRight size={12} /></span>
              <span className="step-tag step-2">{t("presets.step2")}</span>
              <span className="step-arrow"><ArrowRight size={12} /></span>
              <span className="step-tag step-3">{t("presets.step3")}</span>
              <span className="step-arrow"><ArrowRight size={12} /></span>
              <span className="step-tag step-4">{t("presets.step4")}</span>
              <span className="step-arrow"><ArrowRight size={12} /></span>
              <span className="step-tag step-5">{t("presets.step5")}</span>
            </div>
          </div>

          {/* Cards Grid: 5 lessons ranked from easy to hard */}
          <div className="presets-cards-grid">
            {currentCategoryData.lessons.map((lesson) => {
              const cardId = extractYouTubeId(lesson.url);
              const isActive = Boolean(activeId && cardId && activeId === cardId);

              return (
                <div
                  key={lesson.id}
                  className={`preset-card ${isActive ? "active" : ""}`}
                  onClick={() => {
                    if (!isLoading) {
                      onSelectPreset(lesson);
                    }
                  }}
                  style={{
                    pointerEvents: isLoading ? "none" : "",
                    opacity: isLoading ? 0.6 : 1,
                  }}
                >
                  {/* Level indicator chip */}
                  <div className="preset-card-topbar">
                    <div
                      className="preset-level-pill"
                      title={t("presets.levelTooltip", { num: lesson.levelNumber, badge: lesson.badge })}
                      style={{
                        backgroundColor: `${lesson.diffColor}18`,
                        color: lesson.diffColor,
                        borderColor: `${lesson.diffColor}45`,
                      }}
                    >
                      <span
                        className="preset-level-dot"
                        style={{ backgroundColor: lesson.diffColor }}
                      />
                      <span className="preset-level-text">{t("presets.levelLabel", { num: lesson.levelNumber })}</span>
                    </div>
                    <span className="preset-card-duration">
                      <Clock size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
                      {lesson.duration}
                    </span>
                  </div>

                  {/* Title & summary */}
                  <div className="preset-card-body">
                    <div className="preset-card-title" title={lesson.title}>
                      {lesson.title}
                    </div>
                    <div className="preset-card-summary">
                      {lesson.summary}
                    </div>
                  </div>

                  {/* Card footer */}
                  <div className="preset-card-footer">
                    <div className="preset-card-meta-left">
                      <span className="preset-card-channel">
                        <PlayCircle size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
                        {lesson.author}
                      </span>
                      <span className="preset-card-lang-target">
                        <Globe size={11} style={{ verticalAlign: "middle", marginRight: 4 }} />
                        {lesson.langLabel}
                      </span>
                    </div>
                    <button
                      type="button"
                      className={`preset-card-action-btn ${isActive ? "btn-active" : ""}`}
                      disabled={isLoading}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectPreset(lesson);
                      }}
                    >
                      {isActive ? t("presets.activeBtn") : t("presets.practiceBtn")}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </section>
  );
});

PresetsSection.displayName = "PresetsSection";
