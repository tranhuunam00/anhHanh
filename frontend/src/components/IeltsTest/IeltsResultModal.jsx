import React from "react";
import { CheckCircle, RotateCcw, X } from "../../constants/icons.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

/**
 * Result & Score Modal for IELTS Test
 * Displays IELTS Band Score (1.0 - 9.0), raw score, and feedback summary.
 * Allows instant review or advancing to the next test skill.
 */
export const IeltsResultModal = ({
  isOpen,
  onClose,
  skill = "listening",
  rawScore = 0,
  bandScore = 1.0,
  totalQuestions = 40,
  nextSkill = null,
  onReviewAnswers,
  onRetakeTest,
  onGoToNextSkill
}) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  const percentage = Math.round((rawScore / totalQuestions) * 100);

  const getBandComment = (band) => {
    if (band >= 8.5) return t("ieltsTest.commentBand85");
    if (band >= 7.5) return t("ieltsTest.commentBand75");
    if (band >= 6.5) return t("ieltsTest.commentBand65");
    if (band >= 5.5) return t("ieltsTest.commentBand55");
    return t("ieltsTest.commentBandLow");
  };

  const getSkillLabel = (s) => {
    if (s === "listening") return "Listening";
    if (s === "reading") return "Reading";
    if (s === "writing") return "Writing";
    return "Speaking";
  };

  return (
    <div className="ielts-modal-overlay">
      <div className="ielts-modal-backdrop" onClick={onClose} />
      <div className="ielts-result-modal-dialog">
        <header className="ielts-modal-header">
          <h3 className="ielts-modal-title">
            {t("ieltsTest.resultTitle", { skill: getSkillLabel(skill) })}
          </h3>
          <button type="button" className="ielts-modal-close-btn" onClick={onClose} title={t("ieltsTest.closeTitle")}>
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="ielts-result-modal-body">
          {/* Big Band Score Circle */}
          <div className="ielts-band-hero-box">
            <span className="ielts-band-hero-label">IELTS BAND SCORE</span>
            <div className="ielts-band-hero-number">{bandScore.toFixed(1)}</div>
            <p className="ielts-band-hero-comment">{getBandComment(bandScore)}</p>
          </div>

          {/* Stats Grid */}
          <div className="ielts-result-stats-grid">
            <div className="ielts-stat-card">
              <span className="ielts-stat-label">{t("ieltsTest.correctCountLabel")}</span>
              <strong className="ielts-stat-val text-success">{rawScore} / {totalQuestions}</strong>
            </div>
            <div className="ielts-stat-card">
              <span className="ielts-stat-label">{t("ieltsTest.accuracyLabel")}</span>
              <strong className="ielts-stat-val">{percentage}%</strong>
            </div>
            <div className="ielts-stat-card">
              <span className="ielts-stat-label">{t("ieltsTest.wrongCountLabel")}</span>
              <strong className="ielts-stat-val text-danger">{totalQuestions - rawScore}</strong>
            </div>
          </div>
        </div>

        <footer className="ielts-modal-footer">
          <button
            type="button"
            className="ielts-btn ielts-btn-outline"
            onClick={onRetakeTest}
          >
            <RotateCcw className="w-4 h-4 mr-1.5 inline" /> {t("ieltsTest.retakeSkillBtn")}
          </button>

          <button
            type="button"
            className="ielts-btn ielts-btn-primary"
            onClick={onReviewAnswers}
          >
            <CheckCircle className="w-4 h-4 mr-1.5 inline" /> {t("ieltsTest.reviewAnswersBtn")}
          </button>

          {nextSkill && onGoToNextSkill && (
            <button
              type="button"
              className="ielts-btn ielts-btn-success"
              onClick={onGoToNextSkill}
            >
              {t("ieltsTest.nextSkillBtn", { skill: getSkillLabel(nextSkill) })} ➔
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};
