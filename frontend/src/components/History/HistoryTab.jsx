import React, { useState, useEffect, useMemo, useCallback } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";
import { fetchLessonHistory, deleteLessonHistory } from "../../services/authVocabService";
import { Clock, History, BookOpen, Trash2, Play, RotateCcw, CheckCircle2 } from "../Icons";

export const HistoryTab = ({ onSelectLesson, onOpenAuth, isActive = false }) => {
  const { token, isAuthenticated, showToast } = useAuth();
  const { language, t } = useLanguage();
  const [historyList, setHistoryList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filter, setFilter] = useState("all"); // 'all' | 'in_progress' | 'completed'
  const [searchTerm, setSearchTerm] = useState("");

  const loadHistory = useCallback(async () => {
    if (!token) {
      setHistoryList([]);
      return;
    }
    setIsLoading(true);
    try {
      const data = await fetchLessonHistory(token);
      setHistoryList(Array.isArray(data) ? data : []);
    } catch (e) {
      console.warn("loadHistory error:", e);
    } finally {
      setIsLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  useEffect(() => {
    if (isActive) {
      loadHistory();
    }
  }, [isActive, loadHistory]);

  const handleDelete = async (id, videoId, title, sourceLang, targetLang, e) => {
    e.stopPropagation();
    const langLabel = `${(sourceLang || "en").toUpperCase()} ➔ ${(targetLang || "vi").toUpperCase()}`;
    if (!window.confirm(t("history.confirmDelete", { title: title || videoId, pair: langLabel }))) {
      return;
    }
    const success = await deleteLessonHistory(videoId, token, sourceLang, targetLang);
    if (success) {
      setHistoryList((prev) => prev.filter((item) => item.id !== id));
      showToast(t("history.deletedToast"), "info");
    } else {
      showToast(t("history.deleteFailToast"), "error");
    }
  };

  const filteredList = useMemo(() => {
    return historyList.filter((item) => {
      // Filter by status
      if (filter === "in_progress" && item.isCompleted) return false;
      if (filter === "completed" && !item.isCompleted) return false;

      // Filter by search term
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        const matchTitle = item.title && item.title.toLowerCase().includes(q);
        const matchId = item.videoId && item.videoId.toLowerCase().includes(q);
        if (!matchTitle && !matchId) return false;
      }
      return true;
    });
  }, [historyList, filter, searchTerm]);

  const stats = useMemo(() => {
    const total = historyList.length;
    const completed = historyList.filter((i) => i.isCompleted).length;
    const inProgress = total - completed;
    return { total, completed, inProgress };
  }, [historyList]);

  const formatTime = (isoString) => {
    if (!isoString) return t("history.notStarted");
    try {
      const d = new Date(isoString);
      const now = new Date();
      const diffMs = now - d;
      const diffMin = Math.floor(diffMs / 60000);
      const diffHour = Math.floor(diffMin / 60);
      const diffDay = Math.floor(diffHour / 24);

      if (diffMin < 2) return t("history.justNow");
      if (diffMin < 60) return t("history.minsAgo", { count: diffMin });
      if (diffHour < 24) return t("history.hoursAgo", { count: diffHour });
      if (diffDay < 7) return t("history.daysAgo", { count: diffDay });
      return d.toLocaleDateString(language === "en" ? "en-US" : "vi-VN");
    } catch {
      return isoString;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="vocab-tab-container" style={{ maxWidth: "800px", margin: "2rem auto", textAlign: "center", padding: "3rem 1.5rem" }}>
        <div style={{ display: 'inline-flex', padding: '18px', borderRadius: '50%', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary, #6366f1)', marginBottom: '1rem' }}>
          <Clock size={48} />
        </div>
        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.75rem", color: "var(--text-primary, #0f172a)" }}>
          {t("history.authTitle")}
        </h2>
        <p style={{ color: "var(--text-muted, #64748b)", fontSize: "1rem", maxWidth: "520px", margin: "0 auto 1.5rem", lineHeight: 1.6 }}>
          {t("history.authDesc")}
        </p>
        <button
          className="btn btn-primary"
          style={{ padding: "10px 24px", fontSize: "1rem", borderRadius: "10px", fontWeight: 600 }}
          onClick={onOpenAuth}
        >
          {t("history.loginBtn")}
        </button>
      </div>
    );
  }

  return (
    <div className="vocab-tab-container" style={{ maxWidth: "1050px", margin: "1.5rem auto", padding: "0 1rem" }}>
      {/* Header bar */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
        <div>
          <h2 style={{ fontSize: "1.5rem", fontWeight: 800, margin: 0, color: "var(--text-primary, #0f172a)", display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <History size={24} style={{ color: "var(--primary, #6366f1)" }} />
            <span>{t("history.title")}</span>
          </h2>
          <p style={{ margin: "4px 0 0", fontSize: "0.875rem", color: "var(--text-muted, #64748b)" }}>
            {t("history.subtitle")}
          </p>
        </div>

        {/* Filter Pills */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", background: "var(--bg-secondary, #f1f5f9)", padding: "4px", borderRadius: "10px" }}>
          <button
            className={`btn ${filter === "all" ? "btn-primary" : "btn-secondary"}`}
            style={{ padding: "6px 14px", fontSize: "0.85rem", borderRadius: "7px", border: "none" }}
            onClick={() => setFilter("all")}
          >
            {t("history.filterAll", { count: stats.total })}
          </button>
          <button
            className={`btn ${filter === "in_progress" ? "btn-primary" : "btn-secondary"}`}
            style={{ padding: "6px 14px", fontSize: "0.85rem", borderRadius: "7px", border: "none" }}
            onClick={() => setFilter("in_progress")}
          >
            {t("history.filterInProgress", { count: stats.inProgress })}
          </button>
          <button
            className={`btn ${filter === "completed" ? "btn-primary" : "btn-secondary"}`}
            style={{ padding: "6px 14px", fontSize: "0.85rem", borderRadius: "7px", border: "none" }}
            onClick={() => setFilter("completed")}
          >
            {t("history.filterCompleted", { count: stats.completed })}
          </button>
        </div>
      </div>

      {/* Search Input */}
      {historyList.length > 0 && (
        <div style={{ marginBottom: "1.5rem" }}>
          <input
            type="text"
            className="vocab-search-input"
            placeholder={t("history.searchPlaceholder")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: "10px",
              border: "1px solid var(--border, #cbd5e1)",
              background: "var(--surface, #ffffff)",
              color: "var(--text, #0f172a)",
              fontSize: "0.95rem"
            }}
          />
        </div>
      )}

      {/* Content list */}
      {isLoading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--text-muted, #64748b)" }}>
          {t("history.loading")}
        </div>
      ) : filteredList.length === 0 ? (
        <div style={{ textAlign: "center", padding: "3.5rem 1rem", background: "var(--surface, #ffffff)", borderRadius: "16px", border: "1px dashed var(--border, #cbd5e1)" }}>
          <div style={{ display: 'inline-flex', padding: '16px', borderRadius: '50%', background: 'rgba(100, 116, 139, 0.1)', color: 'var(--text-muted, #64748b)', marginBottom: '0.75rem' }}>
            <BookOpen size={36} />
          </div>
          <h3 style={{ fontSize: "1.15rem", fontWeight: 700, margin: "0 0 0.5rem", color: "var(--text-primary, #0f172a)" }}>
            {historyList.length === 0 ? t("history.emptyTitle") : t("history.emptyNoMatchTitle")}
          </h3>
          <p style={{ fontSize: "0.9rem", color: "var(--text-muted, #64748b)", margin: 0 }}>
            {historyList.length === 0
              ? t("history.emptyDesc")
              : t("history.emptyNoMatchDesc")}
          </p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.25rem" }}>
          {filteredList.map((item) => {
            const percent = item.percent || 0;
            return (
              <div
                key={item.id}
                style={{
                  background: "var(--surface, #ffffff)",
                  borderRadius: "14px",
                  overflow: "hidden",
                  border: "1px solid var(--border, #e2e8f0)",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  cursor: "pointer"
                }}
                onClick={() => onSelectLesson(item.videoId, item.currentPosition, item.sourceLang, item.targetLang)}
              >
                {/* Thumbnail Header */}
                <div style={{ position: "relative", width: "100%", paddingTop: "56.25%", background: "#000" }}>
                  <img
                    src={item.thumbnailUrl}
                    alt={item.title}
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover"
                    }}
                  />
                  {/* Language pair badge */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "8px",
                      left: "8px",
                      background: "rgba(15, 23, 42, 0.88)",
                      color: "#38bdf8",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: "6px",
                      backdropFilter: "blur(4px)",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      border: "1px solid rgba(56, 189, 248, 0.35)",
                      letterSpacing: "0.5px"
                    }}
                  >
                    <span>{(item.sourceLang || "en").toUpperCase()} ➔ {(item.targetLang || "vi").toUpperCase()}</span>
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      top: "8px",
                      right: "8px",
                      background: item.isCompleted ? "rgba(22, 163, 74, 0.9)" : "rgba(15, 23, 42, 0.8)",
                      color: "#ffffff",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      padding: "3px 8px",
                      borderRadius: "6px",
                      backdropFilter: "blur(4px)"
                    }}
                  >
                    {item.isCompleted ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle2 size={12} /> {t("history.badgeCompleted")}
                      </span>
                    ) : (
                      t("history.badgeProgress", { current: item.currentPosition, total: item.totalChallenges })
                    )}
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: "1rem", display: "flex", flexDirection: "column", flex: 1 }}>
                  <h4
                    style={{
                      margin: "0 0 0.75rem",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: "var(--text, #0f172a)",
                      lineHeight: 1.4,
                      display: "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden"
                    }}
                    title={item.title}
                  >
                    {item.title}
                  </h4>

                  {/* Progress Bar */}
                  <div style={{ marginTop: "auto" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--text-muted, #64748b)", marginBottom: "4px" }}>
                      <span>{t("history.progressLabel")}</span>
                      <strong style={{ color: item.isCompleted ? "#16a34a" : "var(--primary, #2563eb)" }}>
                        {percent}%
                      </strong>
                    </div>
                    <div style={{ width: "100%", height: "6px", background: "var(--bg-secondary, #e2e8f0)", borderRadius: "3px", overflow: "hidden" }}>
                      <div
                        style={{
                          width: `${percent}%`,
                          height: "100%",
                          background: item.isCompleted ? "#16a34a" : "var(--primary, #2563eb)",
                          borderRadius: "3px",
                          transition: "width 0.3s ease"
                        }}
                      />
                    </div>

                    {/* Footer Actions */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1rem", paddingTop: "0.75rem", borderTop: "1px solid var(--border, #f1f5f9)" }}>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted, #94a3b8)" }}>
                        {formatTime(item.lastStudiedAt)}
                      </span>

                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <button
                          className="btn btn-secondary"
                          style={{ padding: "4px 8px", fontSize: "0.8rem", color: "#ef4444", border: "none", background: "transparent", display: "inline-flex", alignItems: "center" }}
                          title={t("history.deleteBtnTitle")}
                          onClick={(e) => handleDelete(item.id, item.videoId, item.title, item.sourceLang, item.targetLang, e)}
                        >
                          <Trash2 size={15} />
                        </button>
                        <button
                          className="btn btn-primary"
                          style={{ padding: "5px 12px", fontSize: "0.8rem", borderRadius: "6px", fontWeight: 600 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectLesson(item.videoId, item.currentPosition, item.sourceLang, item.targetLang);
                          }}
                        >
                          {item.isCompleted ? t("history.retryBtn") : t("history.continueBtn")}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
