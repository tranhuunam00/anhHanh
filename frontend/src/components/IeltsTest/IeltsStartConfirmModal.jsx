import React from "react";
import { CheckCircle, Clock, RotateCcw, Play, X, Check } from "../../constants/icons.js";
import { formatCountdownTime } from "../../utils/ieltsExamTimer.js";
import { useLanguage } from "../../context/LanguageContext.jsx";
import { getSkillsForMode } from "../../utils/ieltsSkillModeUtils.js";
import { IeltsSkillModeSelector } from "./IeltsSkillModeSelector.jsx";

/**
 * IELTS Official Exam Start Confirmation Modal
 * Enforces real exam protocol:
 * - Shows official test breakdown & standard timings (30m / 60m / 60m / 14m)
 * - Reminds candidate of strict countdown & locked skill rule on timeout
 * - Allows resume or fresh start
 */
export const IeltsStartConfirmModal = ({
  isOpen,
  testTitle = "Cambridge IELTS 21 - Test 2",
  session,
  onStartExam,
  onResumeExam,
  onResetExam,
  onClose,
  skillMode = "full",
  onChangeSkillMode
}) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  const isAlreadyStarted = Boolean(
    session && (
      session.isConfirmed ||
      Object.values(session.skills || {}).some(
        (s) => s.status === "completed" || s.status === "in_progress"
      )
    )
  );

  const skillsSummary = [
    { key: "listening", name: "Listening", time: t("ieltsTest.minutesUnit", { mins: 33 }), detail: t("ieltsTest.listeningDetail") },
    { key: "reading", name: "Reading", time: t("ieltsTest.minutesUnit", { mins: 60 }), detail: t("ieltsTest.readingDetail") },
    { key: "writing", name: "Writing", time: t("ieltsTest.minutesUnit", { mins: 60 }), detail: t("ieltsTest.writingDetail") },
    { key: "speaking", name: "Speaking", time: t("ieltsTest.minutesUnit", { mins: 14 }), detail: t("ieltsTest.speakingDetail") }
  ].filter((sk) => getSkillsForMode(skillMode).includes(sk.key));

  return (
    <div className="ielts-modal-overlay">
      <div className="ielts-modal-backdrop" onClick={onClose} />
      <div className="ielts-confirm-modal-dialog">
        <header className="ielts-modal-header">
          <div>
            <span className="ielts-exam-mode-badge mr-2">{t("ieltsTest.confirmBadge")}</span>
            <h3 className="ielts-modal-title mt-1">{t("ieltsTest.confirmTitle")}</h3>
          </div>
          <button type="button" className="ielts-modal-close-btn" onClick={onClose} title={t("ieltsTest.closeTitle")}>
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="ielts-confirm-modal-body">
          <div className="ielts-confirm-test-banner">
            <span className="ielts-banner-label">{t("ieltsTest.selectedTest")}</span>
            <h4 className="ielts-banner-name">{testTitle}</h4>
          </div>

          {onChangeSkillMode && (
            <IeltsSkillModeSelector value={skillMode} onChange={onChangeSkillMode} />
          )}

          {/* Skills breakdown for the chosen mode */}
          <div className="ielts-skills-confirm-grid">
            {skillsSummary.map((sk) => {
              const status = session?.skills?.[sk.key]?.status || "not_started";
              const isDone = status === "completed";
              const isInProgress = status === "in_progress";
              const rem = session?.skills?.[sk.key]?.remainingSeconds;

              return (
                <div key={sk.key} className={`ielts-skill-confirm-card ${isDone ? "completed" : ""}`}>
                  <div className="ielts-skill-confirm-header">
                    <span className="ielts-skill-name">{sk.name}</span>
                    <span className="ielts-skill-time">
                      <Clock className="w-3.5 h-3.5 inline mr-1 text-primary" />
                      {sk.time}
                    </span>
                  </div>
                  <p className="ielts-skill-detail">{sk.detail}</p>
                  <div className="ielts-skill-status-tag">
                    {isDone ? (
                      <span className="ielts-tag-done">
                        <Check className="w-3 h-3 inline mr-1" />
                        {t("ieltsTest.statusDone")}
                      </span>
                    ) : isInProgress ? (
                      <span className="ielts-tag-running">
                        <Clock className="w-3 h-3 inline mr-1" />
                        {t("ieltsTest.statusRemaining", { time: formatCountdownTime(rem) })}
                      </span>
                    ) : (
                      <span className="ielts-tag-ready">{t("ieltsTest.statusReady")}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Exam Rules Alert Box */}
          <div className="ielts-confirm-rules-box">
            <h6>{t("ieltsTest.rulesHeading")}</h6>
            <ul>
              <li><strong>{t("ieltsTest.rule1Title")}</strong>{t("ieltsTest.rule1Desc")}</li>
              <li><strong>{t("ieltsTest.rule2Title")}</strong>{t("ieltsTest.rule2Desc")}</li>
              <li><strong>{t("ieltsTest.rule3Title")}</strong>{t("ieltsTest.rule3Desc")}</li>
            </ul>
          </div>
        </div>

        <footer className="ielts-modal-footer">
          {isAlreadyStarted ? (
            <>
              <button
                type="button"
                className="ielts-btn ielts-btn-outline"
                onClick={onResetExam}
                title={t("ieltsTest.resetExamTitle")}
              >
                <RotateCcw className="w-4 h-4 mr-1.5 inline" /> {t("ieltsTest.resetExamBtn")}
              </button>
              <button
                type="button"
                className="ielts-btn ielts-btn-primary"
                onClick={onResumeExam}
              >
                <Play className="w-4 h-4 mr-1.5 inline fill-current" /> {t("ieltsTest.resumeExamBtn")}
              </button>
            </>
          ) : (
            <button
              type="button"
              className="ielts-btn ielts-btn-primary w-full"
              onClick={onStartExam}
            >
              <CheckCircle className="w-4 h-4 mr-1.5 inline" /> {t("ieltsTest.startExamBtn")}
            </button>
          )}
        </footer>
      </div>
    </div>
  );
};

