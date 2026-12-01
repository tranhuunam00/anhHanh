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
import { SOURCE_LANGUAGES, TARGET_LANGUAGES } from "../../constants/languages";
import { useAuth } from "../../context/AuthContext";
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
                placeholder="Dán link YouTube (ví dụ: https://www.youtube.com/watch?v=qe9QSCF-d88)..."
                value={urlInput}
                onChange={(e) => handleUrlChange(e.target.value)}
                onPaste={handlePasteUrl}
                disabled={isLoading}
              />
            </div>

            <div className="url-form-actions-row">
              {/* Language Selector Group */}
              <div className="lang-selector-group" title="Chọn ngôn ngữ bài nghe và ngôn ngữ dịch">
                <div className="lang-select-wrapper" title="Ngôn ngữ bài nghe">
                  <span className="lang-select-label">Nghe:</span>
                  <select
                    className="header-lang-select"
                    value={sourceLang}
                    onChange={(e) => setSourceLang(e.target.value)}
                    disabled={isLoading}
                  >
                    {SOURCE_LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.code === "auto" && autoDetectedLang
                          ? `Tự động (${autoDetectedLang.toUpperCase()})`
                          : lang.label}
                      </option>
                    ))}
                  </select>
                </div>

                <ArrowRight size={13} className="lang-arrow-icon" style={{ color: "var(--text-muted, #94a3b8)", flexShrink: 0 }} />

                <div className="lang-select-wrapper" title="Ngôn ngữ dịch">
                  <span className="lang-select-label">Dịch:</span>
                  <select
                    className="header-lang-select"
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    disabled={isLoading}
                  >
                    {TARGET_LANGUAGES.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-with-icon btn-load-lesson" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <span className="spinner-sm"></span>
                    <span>Đang tải...</span>
                  </>
                ) : (
                  <>
                    <Play size={15} fill="currentColor" />
                    <span>Tải bài tập</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Right Header Actions */}
        <div className="header-actions">
          {/* Daily Streak & Unlearned Vocab Badge */}
          <div className="header-streak-badge" title="Chuỗi ngày học liên tục và số từ chưa học xong">
            <span className="streak-fire" style={{ display: "inline-flex", alignItems: "center", gap: "4px" }} title="Chuỗi ngày học liên tục">
              <Flame size={14} color="#f97316" fill="#f97316" />
              <span>{streak}</span>
              <span className="streak-label-text"> ngày</span>
            </span>
            <div
              className="header-vocab-badge"
              title={`${unlearnedWords} từ chưa học xong trong Sổ tay (Nhấp để mở Sổ tay)`}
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
                      <span>Sổ tay từ vựng</span>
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
                      <span>Bạn học quanh đây</span>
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
                        <span>Bảng Quản trị</span>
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
                      <span>Đăng xuất</span>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                className="btn btn-primary btn-with-icon btn-login-compact"
                onClick={onOpenAuth}
                title="Đăng nhập / Đăng ký"
              >
                <LogIn size={14} />
                <span className="login-btn-text">Đăng nhập</span>
              </button>
            )}
          </div>

          {/* Feedback Button */}
          <button
            className={`btn btn-secondary btn-icon-text btn-feedback ${isAdmin ? "has-admin-badge" : ""}`}
            onClick={isAdmin ? () => (onOpenAdminTab ? onOpenAdminTab() : onOpenFeedback()) : onOpenFeedback}
            title={
              isAdmin
                ? `Góp ý: ${adminFeedbackStats.total_active} cần xử lý (${adminFeedbackStats.pending} mới, ${adminFeedbackStats.unread_messages || 0} tin nhắn mới từ học viên, ${adminFeedbackStats.in_progress} đang xử lý)`
                : userUnreadCount > 0
                ? `Bạn có ${userUnreadCount} phản hồi mới từ Quản trị viên!`
                : "Gửi góp ý & báo lỗi"
            }
          >
            <MessageSquarePlus size={15} />
            <span className="feedback-btn-text">Góp ý</span>
            {isAdmin ? (
              <span
                className={`admin-feedback-badge ${(adminFeedbackStats.unread_messages > 0 || adminFeedbackStats.total_active > 0) ? "active-badge" : "zero-badge"}`}
                title={`${adminFeedbackStats.pending} góp ý mới, ${adminFeedbackStats.unread_messages || 0} tin nhắn mới từ học viên, ${adminFeedbackStats.in_progress} đang xử lý`}
              >
                {adminFeedbackStats.unread_messages > 0
                  ? `${adminFeedbackStats.total_active} (+${adminFeedbackStats.unread_messages})`
                  : adminFeedbackStats.total_active}
              </span>
            ) : userUnreadCount > 0 ? (
              <span
                className="user-unread-feedback-badge"
                title={`Bạn có ${userUnreadCount} phản hồi mới từ Quản trị viên`}
              >
                {userUnreadCount}
              </span>
            ) : null}
          </button>

          {/* Theme Toggle */}
          <button
            className="btn btn-secondary btn-icon-text btn-theme-toggle"
            onClick={onToggleTheme}
            title="Chuyển giao diện: Sáng / Tối / Cây cối"
          >
            {theme === "forest" ? (
              <>
                <Trees size={15} style={{ color: "#f59e0b" }} />
                <span className="theme-btn-text">Cây cối</span>
              </>
            ) : theme === "dark" ? (
              <>
                <Moon size={15} />
                <span className="theme-btn-text">Tối</span>
              </>
            ) : (
              <>
                <Sun size={15} />
                <span className="theme-btn-text">Sáng</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
});


