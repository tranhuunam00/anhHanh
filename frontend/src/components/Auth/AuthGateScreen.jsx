import React from "react";
import { Headphones, GraduationCap, MapPin, Flame, LogIn, UserPlus } from "../Icons";
import { useLanguage } from "../../context/LanguageContext";
import { UiLanguageToggle } from "../Header/UiLanguageToggle";
import "./authGate.css";

/**
 * AuthGateScreen - Màn hình yêu cầu đăng nhập bắt buộc
 * Hiển thị khi người dùng chưa đăng nhập, bảo vệ toàn bộ tính năng học tập
 * và khuyến khích người dùng đăng nhập/đăng ký qua Google hoặc Email.
 */
export const AuthGateScreen = ({ onOpenLogin, onOpenRegister }) => {
  const { t } = useLanguage();

  return (
    <div className="auth-gate-wrapper">
      <div className="auth-gate-card">
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <UiLanguageToggle variant="segmented" />
        </div>

        {/* Brand Icon Header */}
        <div className="auth-gate-header">
          <div className="auth-gate-logo-badge">
            <img
              src="/shotlang_logo.png"
              alt="ShotLang"
              className="auth-gate-logo-img"
            />
          </div>
          <h1 className="auth-gate-title">
            {t("authGate.welcomePrefix")}<span>ShotLang</span>
          </h1>
          <p className="auth-gate-subtitle">
            {t("authGate.subtitle")}
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="auth-gate-features-grid">
          <div className="auth-gate-feature-item">
            <div className="auth-gate-feature-icon" style={{ color: "#38bdf8" }}>
              <Headphones size={20} />
            </div>
            <div>
              <strong>{t("authGate.feat1Title")}</strong>
              <span>{t("authGate.feat1Desc")}</span>
            </div>
          </div>

          <div className="auth-gate-feature-item">
            <div className="auth-gate-feature-icon" style={{ color: "#f59e0b" }}>
              <GraduationCap size={20} />
            </div>
            <div>
              <strong>{t("authGate.feat2Title")}</strong>
              <span>{t("authGate.feat2Desc")}</span>
            </div>
          </div>

          <div className="auth-gate-feature-item">
            <div className="auth-gate-feature-icon" style={{ color: "#10b981" }}>
              <MapPin size={20} />
            </div>
            <div>
              <strong>{t("authGate.feat3Title")}</strong>
              <span>{t("authGate.feat3Desc")}</span>
            </div>
          </div>

          <div className="auth-gate-feature-item">
            <div className="auth-gate-feature-icon" style={{ color: "#ec4899" }}>
              <Flame size={20} />
            </div>
            <div>
              <strong>{t("authGate.feat4Title")}</strong>
              <span>{t("authGate.feat4Desc")}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="auth-gate-actions">
          <button
            type="button"
            className="auth-gate-btn-primary"
            onClick={onOpenLogin}
          >
            <LogIn size={18} />
            <span>{t("authGate.loginNow")}</span>
          </button>

          <button
            type="button"
            className="auth-gate-btn-secondary"
            onClick={onOpenRegister}
          >
            <UserPlus size={18} />
            <span>{t("authGate.createAccount")}</span>
          </button>
        </div>

        <div className="auth-gate-footer-note">
          <span>
            {t("authGate.googleNotePrefix")}
            <strong>Google</strong>
            {t("authGate.googleNoteSuffix")}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AuthGateScreen;

