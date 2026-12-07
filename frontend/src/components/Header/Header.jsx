import React, { useState, useEffect, useRef } from "react";
import {
  Link2,
  Play,
  Flame,
  BookOpen,
  Shield,
  LogOut,
  LogIn,
  MessageSquarePlus,
  Sun,
  Moon,
  Trees,
  ArrowRight,
  Globe,
  Users,
} from "../Icons";
import { SOURCE_LANGUAGES, TARGET_LANGUAGES, getLanguageOptionLabel } from "../../constants/languages";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { UiLanguageToggle } from "./UiLanguageToggle";
import { fetchAdminFeedbackCount } from "../../services/adminService";
import { fetchUnreadFeedbackCount } from "../../services/feedbackService";
import { cleanYouTubeUrl } from "../../utils/textNormalizer";

export const Header = React.memo(({
  urlInput,
  setUrlInput,
  sourceLang,
  setSourceLang,
  targetLang,
  setTargetLang,
  autoDetectedLang,
  isLoading,
  onLoadLesson,
  theme,
  onToggleTheme,
  onOpenSettings,
  onOpenAuth,
  onOpenVocabTab,
  onOpenFeedback,
  onOpenAdminTab,
  onOpenBuddyTab,
  hideUrlForm = false,
}) => {

  const { user, token, isAuthenticated, streak, unlearnedWords, logout } = useAuth();
  const { language, t } = useLanguage();
  const isAdmin = user && user.role === "ADMIN";
  const [adminFeedbackStats, setAdminFeedbackStats] = useState({ pending: 0, in_progress: 0, unread_messages: 0, total_active: 0 });
  const [userUnreadCount, setUserUnreadCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Fetch feedback count for Admin badge or User unread notification badge
  useEffect(() => {
    if (!token) return;

    let isMounted = true;
    const loadStats = async () => {
      try {
        if (isAdmin) {
          const stats = await fetchAdminFeedbackCount(token);
          if (isMounted && stats) {
            setAdminFeedbackStats({
              pending: stats.pending || 0,
              in_progress: stats.in_progress || 0,
              unread_messages: stats.unread_messages || 0,
              total_active: stats.total_active || 0,
            });
          }
        } else {
          const unread = await fetchUnreadFeedbackCount(token);
          if (isMounted) {
            setUserUnreadCount(unread || 0);
          }
        }
      } catch (err) {
        console.debug("Error fetching feedback stats:", err);
      }
    };

    loadStats();

    const handleUpdated = () => {
      loadStats();
    };
    window.addEventListener("shotlang:feedback-updated", handleUpdated);
    const interval = setInterval(loadStats, 10000);

    return () => {
      isMounted = false;
      window.removeEventListener("shotlang:feedback-updated", handleUpdated);
      clearInterval(interval);
    };
  }, [isAdmin, token]);

  const handleUrlChange = (value) => {
    // If user enters or pastes a YouTube URL with list/playlist/tracking parameters
    if (value && (value.includes("list=") || value.includes("&list") || value.includes("youtube.com") || value.includes("youtu.be"))) {
      const cleaned = cleanYouTubeUrl(value);
      if (cleaned && (cleaned.startsWith("http") || cleaned.length === 11)) {
        setUrlInput(cleaned);
        return;
      }
    }
    setUrlInput(value);
  };

  const handlePasteUrl = (e) => {
    const pasted = e.clipboardData?.getData("text") || "";
    if (pasted && (pasted.includes("youtube.com") || pasted.includes("youtu.be") || pasted.includes("list="))) {
      const cleaned = cleanYouTubeUrl(pasted);
      if (cleaned && (cleaned.startsWith("http") || cleaned.length === 11)) {
        e.preventDefault();
        setUrlInput(cleaned);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (urlInput && !isLoading) {
      const cleaned = cleanYouTubeUrl(urlInput);
      if (cleaned && cleaned !== urlInput) {
        setUrlInput(cleaned);
      }
      onLoadLesson(cleaned || urlInput);
    }
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <header className="app-header">
      <div className="header-inner">
        <a href="/" className="brand" onClick={(e) => e.preventDefault()}>
          <img
            src="/linguagun_logo.jpg"
            alt="ShotLang Logo"
            className="brand-logo-img"
          />
          <span className="brand-text">Shot<strong style={{ color: "var(--primary)" }}>Lang</strong></span>
        </a>

        {/* URL Input Form */}
        {!hideUrlForm && (
          <form className="url-input-form" onSubmit={handleSubmit}>
            <div className="url-input-container">
              <Link2 className="input-url-icon" size={16} strokeWidth={2.2} />
              <input
                type="text"
                className="url-input"
                placeholder={t("header.urlPlaceholder")}
                value={urlInput}
                onChange={(e) => handleUrlChange(e.target.value)}
                onPaste={handlePasteUrl}
                disabled={isLoading}
              />
            </div>

            <div className="url-form-actions-row">
              {/* Language Selector Group */}
              <div className="lang-selector-group" title={t("header.langGroupTitle")}>
                <div className="lang-select-wrapper" title={t("header.sourceLangTitle")}>
                  <span className="lang-select-label">{t("header.listenLabel")}</span>
                  <select
                    className="header-lang-select"
                    value={sourceLang}
                    onChange={(e) => setSourceLang(e.target.value)}
                    disabled={isLoading}
                  >
                    {SOURCE_LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.code === "auto" && autoDetectedLang
                          ? t("header.autoLabel", { code: autoDetectedLang.toUpperCase() })
                          : getLanguageOptionLabel(lang, language)}
                      </option>
                    ))}
                  </select>
                </div>

                <ArrowRight size={13} className="lang-arrow-icon" style={{ color: "var(--text-muted, #94a3b8)", flexShrink: 0 }} />

                <div className="lang-select-wrapper" title={t("header.targetLangTitle")}>
                  <span className="lang-select-label">{t("header.translateLabel")}</span>
                  <select
                    className="header-lang-select"
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    disabled={isLoading}
                  >
                    {TARGET_LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {getLanguageOptionLabel(lang, language)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-with-icon btn-load-lesson" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="spinner-sm"></span>
                    <span>{t("header.loadingLesson")}</span>
                  </>
                ) : (
                  <>
                    <Play size={15} fill="currentColor" />
                    <span>{t("header.loadLesson")}</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Right Header Actions */}
        <div className="header-actions">
          {/* Daily Streak & Unlearned Vocab Badge */}
          <div className="header-streak-badge" title={t("header.streakBadgeTitle")}>
            <span className="streak-fire" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }} title={t("header.streakTitle")}>
              <Flame size={14} color="#f97316" fill="#f97316" />
              <span>{streak}</span>
              <span className="streak-label-text">{t("header.streakDays")}</span>
            </span>
            <div
              className="header-vocab-badge"
              title={t("header.vocabBadgeTitle", { count: unlearnedWords })}
              onClick={() => onOpenVocabTab && onOpenVocabTab()}
              style={{
                cursor: "pointer",
                userSelect: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                borderLeft: "1px solid var(--border, #e2e8f0)",
                paddingLeft: "8px",
              }}
            >
              <BookOpen size={14} color="#6366f1" />
              <strong style={{ color: "#6366f1", fontWeight: 700 }}>{unlearnedWords}</strong>
            </div>
          </div>

          {/* User Auth Container */}
          <div ref={menuRef} style={{ display: "flex", alignItems: "center" }}>
            {isAuthenticated ? (
              <div className="user-profile-menu">
                <button
                  className="user-avatar-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMenuOpen((prev) => !prev);
                  }}
                  title={user.name || user.email}
                >
                  {user.avatar_url ? (
                    <img src={user.avatar_url} className="user-avatar-img" alt={user.name} />
                  ) : (
                    <div className="user-avatar-img">
                      {(user.name || user.email || "U").charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span className="user-name-text">{user.name || user.email}</span>
                  {user.role === "ADMIN" && (
                    <small style={{ color: "#0284c7", fontWeight: 700 }}>★ ADMIN</small>
                  )}
                </button>

                {isMenuOpen && (
                  <div className="user-dropdown-menu show">
                    <div style={{ padding: "8px 16px", fontSize: "0.75rem", color: "#64748b", borderBottom: "1px solid #f1f5f9" }}>
                      {user.email}
                    </div>
                    <div
                      className="user-dropdown-item"
                      style={{ display: "flex", alignItems: "center", gap: "8px" }}
                      onClick={() => {
                        setIsMenuOpen(false);
                        onOpenVocabTab && onOpenVocabTab();
                      }}
                    >
                      <BookOpen size={15} color="#6366f1" />
                      <span>{t("header.menuVocab")}</span>
                    </div>
                    <div
                      className="user-dropdown-item"
                      style={{ display: "flex", alignItems: "center", gap: "8px", color: "var(--text-primary)" }}
                      onClick={() => {
                        setIsMenuOpen(false);
                        onOpenBuddyTab && onOpenBuddyTab();
                      }}
                    >
                      <Users size={15} color="#10b981" />
                      <span>{t("header.menuBuddies")}</span>
                    </div>
                    {user.role === "ADMIN" && (
                      <div
                        className="user-dropdown-item"
                        style={{ color: "#0284c7", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px" }}
                        onClick={() => {
                          setIsMenuOpen(false);
                          onOpenAdminTab && onOpenAdminTab();
                        }}
                      >
                        <Shield size={15} color="#0284c7" />
                        <span>{t("header.menuAdmin")}</span>
                      </div>
                    )}
                    <div className="user-dropdown-divider"></div>
                    <div
                      className="user-dropdown-item"
                      style={{ color: "#dc2626", display: "flex", alignItems: "center", gap: "8px" }}
                      onClick={() => {
                        setIsMenuOpen(false);
                        logout();
                      }}
                    >
                      <LogOut size={15} color="#dc2626" />
                      <span>{t("header.menuLogout")}</span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                className="btn btn-primary btn-with-icon btn-login-compact"
                onClick={onOpenAuth}
                title={t("header.loginBtnTitle")}
              >
                <LogIn size={14} />
                <span className="login-btn-text">{t("header.loginBtn")}</span>
              </button>
            )}
          </div>

          {/* Feedback Button */}
          <button
            className={`btn btn-secondary btn-icon-text btn-feedback ${isAdmin ? "has-admin-badge" : ""}`}
            onClick={isAdmin ? () => (onOpenAdminTab ? onOpenAdminTab() : onOpenFeedback()) : onOpenFeedback}
            title={
              isAdmin
                ? t("header.feedbackAdminTitle", {
                    total: adminFeedbackStats.total_active,
                    pending: adminFeedbackStats.pending,
                    unread: adminFeedbackStats.unread_messages || 0,
                    inProgress: adminFeedbackStats.in_progress,
                  })
                : userUnreadCount > 0
                ? t("header.feedbackUserUnreadTitle", { count: userUnreadCount })
                : t("header.feedbackDefaultTitle")
            }
          >
            <MessageSquarePlus size={15} />
            <span className="feedback-btn-text">{t("header.feedbackBtn")}</span>
            {isAdmin ? (
              <span
                className={`admin-feedback-badge ${(adminFeedbackStats.unread_messages > 0 || adminFeedbackStats.total_active > 0) ? "active-badge" : "zero-badge"}`}
                title={t("header.feedbackAdminBadgeTitle", {
                  pending: adminFeedbackStats.pending,
                  unread: adminFeedbackStats.unread_messages || 0,
                  inProgress: adminFeedbackStats.in_progress,
                })}
              >
                {adminFeedbackStats.unread_messages > 0
                  ? `${adminFeedbackStats.total_active} (+${adminFeedbackStats.unread_messages})`
                  : adminFeedbackStats.total_active}
              </span>
            ) : userUnreadCount > 0 ? (
              <span
                className="user-unread-feedback-badge"
                title={t("header.feedbackUnreadBadgeTitle", { count: userUnreadCount })}
              >
                {userUnreadCount}
              </span>
            ) : null}
          </button>

          {/* UI Language Toggle */}
          <UiLanguageToggle />

          {/* Theme Toggle */}
          <button
            className="btn btn-secondary btn-icon-text btn-theme-toggle"
            onClick={onToggleTheme}
            title={t("header.themeTitle")}
          >
            {theme === "forest" ? (
              <>
                <Trees size={15} style={{ color: "#f59e0b" }} />
                <span className="theme-btn-text">{t("header.themeForest")}</span>
              </>
            ) : theme === "dark" ? (
              <>
                <Moon size={15} />
                <span className="theme-btn-text">{t("header.themeDark")}</span>
              </>
            ) : (
              <>
                <Sun size={15} />
                <span className="theme-btn-text">{t("header.themeLight")}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
});


