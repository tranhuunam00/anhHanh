import React, { useState, useMemo } from "react";
import {
  IELTS_TASK_TABS,
  CAMBRIDGE_11_LESSONS,
  CAMBRIDGE_11_FULL_LESSONS,
  CAMBRIDGE_12_LESSONS,
  CAMBRIDGE_12_FULL_LESSONS,
  CAMBRIDGE_13_LESSONS,
  CAMBRIDGE_13_FULL_LESSONS,
  CAMBRIDGE_14_LESSONS,
  CAMBRIDGE_14_FULL_LESSONS,
  CAMBRIDGE_15_LESSONS,
  CAMBRIDGE_15_FULL_LESSONS,
  CAMBRIDGE_16_LESSONS,
  CAMBRIDGE_16_FULL_LESSONS,
  CAMBRIDGE_17_LESSONS,
  CAMBRIDGE_17_FULL_LESSONS,
  CAMBRIDGE_18_LESSONS,
  CAMBRIDGE_18_FULL_LESSONS,
  CAMBRIDGE_19_LESSONS,
  CAMBRIDGE_19_FULL_LESSONS,
  CAMBRIDGE_20_LESSONS,
  CAMBRIDGE_20_FULL_LESSONS,
  CAMBRIDGE_21_LESSONS,
  CAMBRIDGE_21_FULL_LESSONS,
  filterIeltsLessons
} from "../../constants/ieltsCambridgePresets";
import {
  Headphones,
  Edit3,
  Clock,
  BookOpen,
  Sparkles,
  Layers,
  Info,
  Check,
  Zap
} from "../Icons";
import { useLanguage } from "../../context/LanguageContext";

const CAMBRIDGE_BOOKS = [
  { id: "cam11", title: "Cambridge IELTS 11", split: CAMBRIDGE_11_LESSONS, full: CAMBRIDGE_11_FULL_LESSONS },
  { id: "cam12", title: "Cambridge IELTS 12", split: CAMBRIDGE_12_LESSONS, full: CAMBRIDGE_12_FULL_LESSONS },
  { id: "cam13", title: "Cambridge IELTS 13", split: CAMBRIDGE_13_LESSONS, full: CAMBRIDGE_13_FULL_LESSONS },
  { id: "cam14", title: "Cambridge IELTS 14", split: CAMBRIDGE_14_LESSONS, full: CAMBRIDGE_14_FULL_LESSONS },
  { id: "cam15", title: "Cambridge IELTS 15", split: CAMBRIDGE_15_LESSONS, full: CAMBRIDGE_15_FULL_LESSONS },
  { id: "cam16", title: "Cambridge IELTS 16", split: CAMBRIDGE_16_LESSONS, full: CAMBRIDGE_16_FULL_LESSONS },
  { id: "cam17", title: "Cambridge IELTS 17", split: CAMBRIDGE_17_LESSONS, full: CAMBRIDGE_17_FULL_LESSONS },
  { id: "cam18", title: "Cambridge IELTS 18", split: CAMBRIDGE_18_LESSONS, full: CAMBRIDGE_18_FULL_LESSONS },
  { id: "cam19", title: "Cambridge IELTS 19", split: CAMBRIDGE_19_LESSONS, full: CAMBRIDGE_19_FULL_LESSONS },
  { id: "cam20", title: "Cambridge IELTS 20", split: CAMBRIDGE_20_LESSONS, full: CAMBRIDGE_20_FULL_LESSONS },
  { id: "cam21", title: "Cambridge IELTS 21", split: CAMBRIDGE_21_LESSONS, full: CAMBRIDGE_21_FULL_LESSONS, alwaysShowFull: true }
];

/**
 * Specialized IELTS Cambridge Presets View
 * - Supports filtering by Task: Task 1, Task 2, Task 3, Task 4, Full or All
 * - Cambridge 17, 18, 19, 20: 16 individual split parts (Test 1..4 x Task 1..4) + 4 full combined tests
 * - Cambridge 21: 16 individual split parts + 4 full combined test lessons
 * - 100% Local Authentic Cambridge Audio Files
 * - Dual-action buttons: [ 🎧 Nghe cả bài ] (Transcript) & [ ✍️ Chép chính tả ] (Dictation)
 * - 100% Internal Icon System (BaseIcon from ../Icons)
 */
export const IeltsPresetsView = React.memo(({
  onSelectPreset,
  isLoading = false,
  activeUrl = ""
}) => {
  const { t } = useLanguage();
  const [selectedTask, setSelectedTask] = useState("all");

  const activeTaskTab = useMemo(() => {
    return IELTS_TASK_TABS.find((t) => t.id === selectedTask) || IELTS_TASK_TABS[0];
  }, [selectedTask]);

  const bookSections = useMemo(() => {
    return CAMBRIDGE_BOOKS.map((b) => {
      const splitItems = filterIeltsLessons(b.split, selectedTask);
      const isFullOnly = selectedTask === "full";
      const fullItems = (isFullOnly || (b.alwaysShowFull && selectedTask === "all")) ? b.full : [];
      return {
        ...b,
        splitItems: isFullOnly ? [] : splitItems,
        fullItems
      };
    });
  }, [selectedTask]);

  const handleSelectMode = (lesson, mode, e) => {
    if (e) e.stopPropagation();
    if (isLoading || !onSelectPreset) return;
    onSelectPreset(lesson, mode);
  };

  const renderCard = (lesson) => {
    const isActive = Boolean(activeUrl && (activeUrl === lesson.audioUrl || activeUrl === lesson.url));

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
    <div className="ielts-presets-container">
      {/* Header Info & Modes Guide */}
      <div className="ielts-presets-header-info">
        <div className="ielts-presets-info-text">
          <Sparkles size={16} color="var(--primary)" />
          <span>
            {t("ieltsPresets.headerLead")}<strong>{t("ieltsPresets.headerStrong")}</strong>{t("ieltsPresets.headerTail")}
          </span>
        </div>
        <div className="ielts-presets-modes-badge">
          <span>{t("ieltsPresets.twoModes")}</span>
          <span className="ielts-mode-tag">
            <Headphones size={12} /> {t("ieltsPresets.listenFull")}
          </span>
          <span className="ielts-mode-tag">
            <Edit3 size={12} /> {t("ieltsPresets.dictation")}
          </span>
        </div>
      </div>

      {/* Task Filter Pills */}
      <div className="ielts-task-nav-wrapper">
        <div className="ielts-task-pills-row" role="tablist">
          {IELTS_TASK_TABS.map((tab) => {
            const isTabActive = selectedTask === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isTabActive}
                className={`ielts-task-pill-btn ${isTabActive ? "active" : ""}`}
                onClick={() => setSelectedTask(tab.id)}
              >
                {tab.id === "all" ? <Layers size={13} /> : <BookOpen size={13} />}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
        <div className="ielts-task-desc-bar">
          <Info size={13} style={{ verticalAlign: "middle", marginRight: 4 }} />
          <span>{activeTaskTab.desc}</span>
        </div>
      </div>

      {/* Render Cambridge Books Groups */}
      {bookSections.map((book) => (
        <React.Fragment key={book.id}>
          {/* Split 4 Tasks Section */}
          {book.splitItems.length > 0 && (
            <section className="ielts-book-group">
              <div className="ielts-book-group-header">
                <div className="ielts-book-group-title">
                  <BookOpen size={16} color="var(--primary)" />
                  <span>{book.title}</span>
                  <span className="ielts-book-badge split">
                    <Check size={12} style={{ verticalAlign: "middle", marginRight: 3 }} />
                    {t("ieltsPresets.splitBadge")}
                  </span>
                </div>
                <span className="text-xs text-muted">
                  {t("ieltsPresets.splitCount", { count: book.splitItems.length })}
                </span>
              </div>

              <div className="ielts-presets-cards-grid">
                {book.splitItems.map(renderCard)}
              </div>
            </section>
          )}

          {/* Full 30-Minute Combined Test Section */}
          {book.fullItems.length > 0 && (
            <section className="ielts-book-group" style={{ marginTop: "12px" }}>
              <div className="ielts-book-group-header">
                <div className="ielts-book-group-title">
                  <BookOpen size={16} color="var(--primary)" />
                  <span>{book.title}</span>
                  <span className="ielts-book-badge merged">
                    <Zap size={12} style={{ verticalAlign: "middle", marginRight: 3 }} />
                    {t("ieltsPresets.mergedBadge")}
                  </span>
                </div>
                <span className="text-xs text-muted">
                  {t("ieltsPresets.mergedCount", { count: book.fullItems.length })}
                </span>
              </div>

              <div className="ielts-presets-cards-grid">
                {book.fullItems.map(renderCard)}
              </div>
            </section>
          )}
        </React.Fragment>
      ))}
    </div>
  );
});

IeltsPresetsView.displayName = "IeltsPresetsView";
