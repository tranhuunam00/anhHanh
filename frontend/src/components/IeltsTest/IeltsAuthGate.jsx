import React from "react";
import { GraduationCap, Headphones, BookOpen, PenTool, Mic } from "../../constants/icons.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

/**
 * Authentication Gate for IELTS Test
 * Displayed when user is not logged in.
 */
export const IeltsAuthGate = ({ onOpenAuth }) => {
  const { t } = useLanguage();

  return (
    <div className="ielts-auth-gate-container">
      <div className="ielts-auth-gate-card">
        <div className="ielts-auth-gate-icon-circle">
          <GraduationCap className="w-10 h-10 text-primary" />
        </div>

        <h2 className="ielts-auth-gate-title">
          {t("ieltsTest.authTitle")}
        </h2>
        <p className="ielts-auth-gate-subtitle">
          {t("ieltsTest.authSubtitle")}
        </p>

        <div className="ielts-features-grid">
          <div className="ielts-feature-item">
            <Headphones className="w-5 h-5 text-primary" />
            <div>
              <strong>IELTS Listening</strong>
              <p>{t("ieltsTest.authListeningDesc")}</p>
            </div>
          </div>
          <div className="ielts-feature-item">
            <BookOpen className="w-5 h-5 text-primary" />
            <div>
              <strong>IELTS Reading</strong>
              <p>{t("ieltsTest.authReadingDesc")}</p>
            </div>
          </div>
          <div className="ielts-feature-item">
            <PenTool className="w-5 h-5 text-primary" />
            <div>
              <strong>IELTS Writing</strong>
              <p>{t("ieltsTest.authWritingDesc")}</p>
            </div>
          </div>
          <div className="ielts-feature-item">
            <Mic className="w-5 h-5 text-primary" />
            <div>
              <strong>IELTS Speaking</strong>
              <p>{t("ieltsTest.authSpeakingDesc")}</p>
            </div>
          </div>
        </div>

        <div className="ielts-auth-gate-actions">
          <button
            type="button"
            className="ielts-auth-login-btn"
            onClick={onOpenAuth}
          >
            {t("ieltsTest.authLoginBtn")}
          </button>
        </div>
      </div>
    </div>
  );
};

