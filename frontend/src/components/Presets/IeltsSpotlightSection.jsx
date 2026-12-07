import React, { useState, useMemo, useRef } from "react";
import {
  BookOpen,
  Sparkles,
  Headphones,
  Edit3,
  Clock,
  ChevronDown,
  ChevronUp,
  ArrowRight
} from "../Icons";
import { IeltsPresetsView } from "./IeltsPresetsView.jsx";
import { useLanguage } from "../../context/LanguageContext";
import {
  getIeltsSpotlightLessons,
  computeIeltsExpandState
} from "../../utils/ieltsSpotlightUtils.js";
import "../../styles/ieltsPresets.css";

/**
 * Dedicated IELTS Cambridge Spotlight Section
 * Positioned directly above "Thử ngay – Luyện đa ngôn ngữ".
 * Shows a compact curated spotlight of 4 lessons initially,
 * with a one-click "Xem thêm" button to expand all 80+ Cambridge 17-21 lessons.
 */
export const IeltsSpotlightSection = React.memo(({
  activeUrl = "",
  isLoading = false,
  onSelectPreset,
  onGoToIeltsExam
}) => {
  const { t } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const sectionRef = useRef(null);

  const spotlightLessons = useMemo(() => getIeltsSpotlightLessons(), []);

  const handleToggleExpand = () => {
    setIsExpanded((prev) => {
      const next = computeIeltsExpandState(prev);
      if (!next && sectionRef.current) {
        sectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return next;
    });
  };

  const handleSelectMode = (lesson, mode, e) => {
    if (e) e.stopPropagation();
    if (isLoading || !onSelectPreset) return;
    onSelectPreset(lesson, mode);
  };

  const renderCard = (lesson) => {
    const isActive = Boolean(
      activeUrl && (activeUrl === lesson.audioUrl || activeUrl === lesson.url)
    );

    return (
      <div
        key={lesson.id}
        className={`ielts-preset-card ${isActive ? "active" : ""}`}
        onClick={() => handleSelectMode(lesson, "dictation")}
        style={{
          pointerEvents: isLoading ? "none" : "",
          opacity: isLoading ? 0.6 : 1
        }}
      >
        <div className="ielts-card-topbar">
          <div
            className="ielts-card-task-badge"
            style={{
              backgroundColor: `${lesson.diffColor}18`,
              color: lesson.diffColor,
              border: `1px solid ${lesson.diffColor}45`
            }}
          >
            <span
              className="ielts-card-badge-dot"
              style={{ backgroundColor: lesson.diffColor }}
            />
            <span>{lesson.badge}</span>
          </div>
          <span className="ielts-card-duration">
            <Clock size={12} />
            {lesson.duration}
          </span>
        </div>

        <div className="ielts-card-title" title={lesson.title}>
          {lesson.title}
        </div>

        <div className="ielts-card-summary" title={lesson.summary}>
          {lesson.summary}
        </div>

        <div className="ielts-card-footer">
          <button
            type="button"
            className="ielts-btn-transcript"
            disabled={isLoading}
            title={t("ieltsPresets.listenFullTitle")}
            onClick={(e) => handleSelectMode(lesson, "transcript", e)}
          >
            <Headphones size={13} />
            <span>{t("ieltsPresets.listenFull")}</span>
          </button>
          <button
            type="button"
            className="ielts-btn-dictation"
            disabled={isLoading}
            title={t("ieltsPresets.dictationTitle")}
            onClick={(e) => handleSelectMode(lesson, "dictation", e)}
          >
            <Edit3 size={13} />
            <span>{t("ieltsPresets.dictation")}</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <section ref={sectionRef} className="ielts-spotlight-section">
      {/* Header Info */}
      <div className="ielts-spotlight-header">
        <div className="ielts-spotlight-title-row">
          <div className="ielts-spotlight-title">
            <BookOpen size={22} className="ielts-spotlight-icon" />
            <span>{t("ieltsSpotlight.title")}</span>
            <span className="ielts-spotlight-badge">Cam 12 – 21</span>
            <span className="ielts-spotlight-badge-sub">{t("ieltsSpotlight.subBadge")}</span>
          </div>

          {onGoToIeltsExam && (
            <button
              type="button"
              className="ielts-btn-goto-exam"
              onClick={onGoToIeltsExam}
              title={t("ieltsSpotlight.goToExamTitle")}
            >
              <span>{t("ieltsSpotlight.goToExamBtn")}</span>
              <ArrowRight size={13} />
            </button>
          )}
        </div>

        <p className="ielts-spotlight-subtitle">
          <Sparkles size={14} color="var(--primary)" style={{ verticalAlign: "middle", marginRight: 4 }} />
          {t("ieltsSpotlight.subtitleLead")}
          <strong>{t("ieltsSpotlight.modeFullStrong")}</strong>
          {t("ieltsSpotlight.modeFullNote")}
          <strong>{t("ieltsSpotlight.modeDictationStrong")}</strong>
          {t("ieltsSpotlight.modeDictationNote")}
        </p>
      </div>

      {/* Main Content: Compact Spotlight (4 cards) OR Full View (All books & tasks) */}
      {!isExpanded ? (
        <div className="ielts-spotlight-compact-wrap">
          <div className="ielts-presets-cards-grid">
            {spotlightLessons.map(renderCard)}
          </div>

          <div className="ielts-spotlight-expand-bar">
            <button
              type="button"
              className="ielts-btn-expand-more"
              onClick={handleToggleExpand}
              title={t("ieltsSpotlight.expandTitle")}
            >
              <span>{t("ieltsSpotlight.expandBtn")}</span>
              <ChevronDown size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div className="ielts-spotlight-full-wrap">
          <IeltsPresetsView
            onSelectPreset={onSelectPreset}
            isLoading={isLoading}
            activeUrl={activeUrl}
          />

          <div className="ielts-spotlight-collapse-bar">
            <button
              type="button"
              className="ielts-btn-collapse"
              onClick={handleToggleExpand}
              title={t("ieltsSpotlight.collapseTitle")}
            >
              <span>{t("ieltsSpotlight.collapseBtn")}</span>
              <ChevronUp size={16} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
});

IeltsSpotlightSection.displayName = "IeltsSpotlightSection";

