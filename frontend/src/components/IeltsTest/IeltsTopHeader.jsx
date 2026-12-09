import React from "react";
import { IELTS_TESTS } from "../../data/ielts/index.js";
import {
  formatCountdownTime,
  isSkillCompletedAndLocked
} from "../../utils/ieltsExamTimer.js";
import {
  getSkillsForMode,
  canAccessSkillInMode,
  isModeCompleted,
  isFullExamMode,
  getNextSkillInMode
} from "../../utils/ieltsSkillModeUtils.js";
import {
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  CheckCircle,
  Clock,
  Info,
  Lock,
  Check,
  ArrowLeft
} from "../../constants/icons.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

/**
 * Top navigation and exam status toolbar for IELTS practice exams
 */
export const IeltsTopHeader = ({
  selectedTestId,
  onSelectTest,
  onOpenInfo,
  activeSkill,
  onSelectSkill,
  examSession,
  isReviewMode,
  remainingSeconds,
  isCurrentSkillLocked,
  onSubmitSkill,
  onOpenModal,
  onOpenFinalReport,
  onBackToList,
  skillMode = "full"
}) => {
  const { t } = useLanguage();
  const isModeDone = isModeCompleted(examSession, skillMode);
  const skillLabel = activeSkill.charAt(0).toUpperCase() + activeSkill.slice(1);
  const submitLabel = getNextSkillInMode(skillMode, activeSkill)
    ? t("ieltsTest.submitSkill", { skill: activeSkill.toUpperCase() })
    : activeSkill === "speaking"
    ? t("ieltsTest.submitSpeaking")
    : t("ieltsSkillMode.submitFinish", { skill: skillLabel });
  return (
    <header className="ielts-top-header">
      <div className="ielts-header-left">
        {onBackToList && (
          <button
            type="button"
            className="ielts-back-to-list-btn"
            onClick={onBackToList}
            title={t("ieltsTestPicker.backToList")}
          >
            <ArrowLeft size={14} />
            <span>{t("ieltsTestPicker.backToList")}</span>
          </button>
        )}
        <div className="ielts-test-selector-wrap">
          <span className="ielts-test-label">{t("ieltsTest.testSelectLabel")}</span>
          <select
            value={selectedTestId}
            onChange={(e) => onSelectTest(e.target.value)}
            className="ielts-test-select"
          >
            {IELTS_TESTS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title} ({t.badge})
              </option>
            ))}
          </select>
          <button
            type="button"
            className="ielts-exam-info-btn"
            onClick={onOpenInfo}
            title={t("ieltsTest.examInfoTitle")}
            aria-label={t("ieltsTest.examInfoTitle")}
          >
            <Info size={15} />
          </button>
        </div>

        {!isFullExamMode(skillMode) && (
          <span className="ielts-skill-mode-badge">
            {t("ieltsSkillMode.soloBadge", { skill: skillLabel })}
          </span>
        )}

        {/* Sequential Skill Selector Tabs (only the skills of the chosen mode) */}
        <div className="ielts-skill-nav-group">
          {getSkillsForMode(skillMode).map((sk) => {
            const isAccessible = canAccessSkillInMode(examSession, skillMode, sk);
            const isCompleted = isSkillCompletedAndLocked(examSession, sk);
            const isActiveTab = activeSkill === sk;
            const canClick = isReviewMode ? true : isAccessible && !isCompleted;

            return (
              <button
                key={sk}
                type="button"
                className={`ielts-skill-tab-btn ${isActiveTab ? "active" : ""} ${isCompleted ? "submitted-tab" : ""} ${!isAccessible ? "locked-tab" : ""}`}
                onClick={() => canClick && onSelectSkill(sk)}
                disabled={!canClick && !isActiveTab}
                title={
                  !isAccessible
                    ? t("ieltsTest.lockedTooltip")
                    : isCompleted && !isReviewMode
                    ? t("ieltsTest.submittedTooltip")
                    : t("ieltsTest.switchSkillTooltip", { skill: sk.toUpperCase() })
                }
              >
                {sk === "listening" && <Headphones className="w-4 h-4 mr-1 inline" />}
                {sk === "reading" && <BookOpen className="w-4 h-4 mr-1 inline" />}
                {sk === "writing" && <PenTool className="w-4 h-4 mr-1 inline" />}
                {sk === "speaking" && <Mic className="w-4 h-4 mr-1 inline" />}
                <span className="capitalize">{sk}</span>
                {isCompleted && <Check className="w-3.5 h-3.5 inline ml-1 text-success" />}
                {!isAccessible && <Lock className="w-3 h-3 inline ml-1 opacity-70" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Header Right: Countdown Timer & Sequential Submit Action */}
      <div className="ielts-header-right">
        <div
          className={`ielts-header-timer ${remainingSeconds <= 300 ? "warning" : ""} ${remainingSeconds <= 60 ? "danger" : ""}`}
          title={t("ieltsTest.timerTitle")}
        >
          <Clock className="w-4 h-4 mr-1.5 inline text-primary" />
          <span>{formatCountdownTime(remainingSeconds)}</span>
        </div>

        {!isCurrentSkillLocked && (
          <button
            type="button"
            className="ielts-submit-test-btn"
            onClick={onSubmitSkill}
          >
            <CheckCircle className="w-4 h-4 mr-1.5 inline" />
            {submitLabel}
          </button>
        )}

        {isCurrentSkillLocked && (
          <button
            type="button"
            className="ielts-retake-btn"
            onClick={() => {
              if (isModeDone) {
                onOpenFinalReport();
              } else if (activeSkill === "listening" || activeSkill === "reading") {
                onOpenModal();
              }
            }}
            title={t("ieltsTest.viewScoreTitle")}
          >
            {isModeDone ? t("ieltsTest.finalReportBtn") : t("ieltsTest.viewScoreBtn")}
          </button>
        )}
      </div>
    </header>
  );
};

