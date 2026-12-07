import React, { useState } from "react";
import { BookOpen, Lock, Copy, Check } from "../../constants/icons.js";
import { generateIeltsCopyText, copyTextToClipboard } from "../../utils/ieltsCopyUtils.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

/**
 * Banner displayed at the top of the IELTS Test area when a skill is locked or in Review Mode.
 * In Review Mode, provides a prominent 1-click button to copy the entire test and answer key.
 */
export const IeltsReviewBanner = ({
  isReviewMode = false,
  isCurrentSkillLocked = false,
  activeSkill = "reading",
  currentTestMeta = null,
  testData = null,
  readingAnswers = {},
  readingEval = null,
  listeningAnswers = {},
  listeningEval = null,
  showToast = null
}) => {
  const { t } = useLanguage();
  const [isCopied, setIsCopied] = useState(false);

  // If neither review mode nor locked, render nothing
  if (!isReviewMode && !isCurrentSkillLocked) {
    return null;
  }

  // Locked Skill Warning Banner during exam
  if (isCurrentSkillLocked && !isReviewMode) {
    return (
      <div className="ielts-locked-skill-banner" role="status">
        <span className="ielts-banner-text" title={t("ieltsTest.lockedBannerTitle", { skill: activeSkill.toUpperCase() })}>
          <Lock className="w-3.5 h-3.5 mr-1.5 inline" />
          {t("ieltsTest.lockedBanner", { skill: activeSkill.toUpperCase() })}
        </span>
      </div>
    );
  }

  // Handle copying full test content & answer key
  const handleCopyFullTest = async () => {
    const userAns = activeSkill === "reading" ? readingAnswers : activeSkill === "listening" ? listeningAnswers : {};
    const evalMap = activeSkill === "reading" ? readingEval : activeSkill === "listening" ? listeningEval : null;

    const text = generateIeltsCopyText({
      testMeta: currentTestMeta,
      testData,
      activeSkill,
      userAnswers: userAns,
      evaluation: evalMap
    });

    const success = await copyTextToClipboard(text);
    if (success) {
      setIsCopied(true);
      if (showToast) {
        showToast(t("ieltsTest.copyToast", { skill: activeSkill.toUpperCase() }), "success");
      }
      setTimeout(() => setIsCopied(false), 2500);
    }
  };

  // Review Mode Banner with Copy Button
  return (
    <div className="ielts-locked-skill-banner review-mode" role="status">
      <div
        className="ielts-banner-text"
        title={t("ieltsTest.reviewTitle")}
      >
        <BookOpen className="w-3.5 h-3.5 text-primary flex-shrink-0" />
        <span>
          <strong>Review Mode</strong>
          <span className="ielts-review-subtitle">{t("ieltsTest.reviewSubtitle")}</span>
        </span>
      </div>

      <button
        type="button"
        className={`ielts-copy-full-test-btn ${isCopied ? "copied" : ""}`}
        onClick={handleCopyFullTest}
        title={t("ieltsTest.copyTitle", { skill: activeSkill.toUpperCase() })}
      >
        {isCopied ? <Check size={14} /> : <Copy size={14} />}
        <span>
          {isCopied ? t("ieltsTest.copyDone") : t("ieltsTest.copyBtn")}
          {!isCopied && <span className="ielts-copy-skill-tag"> ({activeSkill.toUpperCase()})</span>}
        </span>
      </button>
    </div>
  );
};
