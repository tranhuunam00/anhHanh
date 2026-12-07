import React from "react";
import { Code2, PhoneCall, HelpCircle, MessageSquareHeart } from "../Icons";
import { useLanguage } from "../../context/LanguageContext";
import "./footer.css";

export const Footer = React.memo(function Footer({ onOpenShortcuts, onOpenFeedback }) {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();
  return (
    <footer className="shotlang-footer">
      <div className="footer-invite-banner">
        <span>{t("footer.inviteBanner")}</span>
        <a
          href="https://zalo.me/0961766816"
          target="_blank"
          rel="noopener noreferrer"
          className="footer-invite-contact-link"
          title={t("footer.inviteTitle")}
        >
          <PhoneCall size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
          <span>Zalo/Call: 0961.766.816</span>
        </a>
      </div>

      <div className="shotlang-footer-container">
        {/* Left: Brand Identity & Logo */}
        <div className="shotlang-footer-brand">
          <a href="/" className="footer-brand-link" onClick={(e) => e.preventDefault()}>
            <img
              src="/linguagun_logo.jpg"
              alt="ShotLang Logo"
              className="footer-brand-logo"
              style={{
                width: "28px",
                height: "28px",
                borderRadius: "6px",
                objectFit: "cover",
                flexShrink: 0,
                boxShadow: "0 0 8px rgba(37, 99, 235, 0.35)",
              }}
            />
            <span className="footer-brand-name">
              Shot<strong>Lang</strong>
            </span>
          </a>
          <p className="shotlang-footer-desc">
            {t("footer.slogan")}
          </p>
        </div>

        {/* Center: Developer & Contact */}
        <div className="shotlang-footer-center">
          <div className="footer-author-card">
            <div className="author-row">
              <Code2 className="footer-icon-dev" size={15} strokeWidth={2.2} />
              <span className="author-title">{t("footer.developedBy")}</span>
              <span className="author-badge-name">Namth</span>
            </div>
            
            <a href="tel:0961766816" className="footer-contact-link" title="Call or Zalo Namth">
              <PhoneCall className="footer-icon-phone" size={14} strokeWidth={2.2} />
              <span className="contact-number">0961.766.816</span>
            </a>
          </div>
        </div>

        {/* Right: Quick Action Buttons & Copyright */}
        <div className="shotlang-footer-right">
          <div className="footer-actions-row">
            {onOpenShortcuts && (
              <button
                type="button"
                className="footer-action-btn"
                onClick={onOpenShortcuts}
                title={t("footer.guideTitle")}
              >
                <HelpCircle size={14} strokeWidth={2} />
                <span>{t("footer.guide")}</span>
              </button>
            )}

            {onOpenFeedback && (
              <button
                type="button"
                className="footer-action-btn"
                onClick={onOpenFeedback}
                title={t("footer.feedbackTitle")}
              >
                <MessageSquareHeart size={14} strokeWidth={2} />
                <span>{t("footer.feedback")}</span>
              </button>
            )}
          </div>

          <div className="footer-copyright-text">
            {t("footer.copyright", { year: currentYear })}
          </div>
        </div>
      </div>
    </footer>
  );
});



