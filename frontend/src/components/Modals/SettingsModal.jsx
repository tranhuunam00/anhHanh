import React, { useState, useEffect } from "react";
import { SlidersHorizontal, X, RefreshCw, Bell, ShieldCheck, AlertCircle, PlayCircle, Globe } from "../Icons";
import { useLanguage } from "../../context/LanguageContext";
import {
  getReminderSettings,
  saveReminderSettings,
  getNotificationPermissionStatus,
  requestNotificationPermission,
  sendTestNotification,
} from "../../utils/dailyReminderManager";

export const SettingsModal = ({ isOpen, onClose, settings, onUpdateSetting, onResetSettings }) => {
  const { language, setLanguage, options: uiLanguageOptions, t } = useLanguage();
  const [activeTab, setActiveTab] = useState("player"); // "player" | "reminder"
  const [reminderConfig, setReminderConfig] = useState(getReminderSettings);
  const [permStatus, setPermStatus] = useState(getNotificationPermissionStatus);
  const [testSent, setTestSent] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setReminderConfig(getReminderSettings());
      setPermStatus(getNotificationPermissionStatus());
      setTestSent(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleUpdateReminder = (key, value) => {
    const next = { ...reminderConfig, [key]: value };
    setReminderConfig(next);
    saveReminderSettings(next);
  };

  const handleRequestPermission = async () => {
    const res = await requestNotificationPermission();
    setPermStatus(res);
  };

  const handleTestNotification = async () => {
    setTestSent(true);
    await sendTestNotification();
    setTimeout(() => setTestSent(false), 3000);
  };

  return (
    <div className={`modal-overlay ${isOpen ? "active" : ""}`} onClick={onClose}>
      <div className="settings-modal" style={{ maxWidth: "560px" }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <SlidersHorizontal size={20} strokeWidth={2} />
            <h3 className="modal-title" style={{ margin: 0 }}>{t("settings.title")}</h3>
          </div>
          <button className="btn btn-secondary btn-icon" onClick={onClose}>
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {/* Tab navigation */}
        <div style={{
          display: "flex",
          borderBottom: "1px solid var(--border-color)",
          padding: "0 20px",
          background: "var(--bg-secondary)",
          gap: "8px",
        }}>
          <button
            style={{
              padding: "10px 14px",
              background: "none",
              border: "none",
              borderBottom: activeTab === "player" ? "2px solid var(--primary)" : "2px solid transparent",
              color: activeTab === "player" ? "var(--primary)" : "var(--text-muted)",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "0.9rem",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
            onClick={() => setActiveTab("player")}
          >
            <SlidersHorizontal size={15} />
            <span>{t("settings.tabPlayer")}</span>
          </button>
          <button
            style={{
              padding: "10px 14px",
              background: "none",
              border: "none",
              borderBottom: activeTab === "reminder" ? "2px solid var(--primary)" : "2px solid transparent",
              color: activeTab === "reminder" ? "var(--primary)" : "var(--text-muted)",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "0.9rem",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
            onClick={() => setActiveTab("reminder")}
          >
            <Bell size={15} />
            <span>{t("settings.tabReminder")}</span>
          </button>
        </div>

        <div className="modal-body">
          {activeTab === "player" && (
            <>
              <table className="settings-table">
                <tbody>
                  <tr>
                    <td className="settings-label">
                      <strong style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                        <Globe size={14} style={{ color: "var(--primary)" }} />
                        <span>{t("languageSelector.label")}</span>
                      </strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t("languageSelector.description")}</div>
                    </td>
                    <td>
                      <select
                        className="settings-select"
                        aria-label={t("languageSelector.label")}
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                      >
                        {uiLanguageOptions.map((opt) => (
                          <option key={opt.code} value={opt.code}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">{t("settings.replayKeyLabel")}</td>
                    <td>
                      <select
                        className="settings-select"
                        value={settings.replayKey}
                        onChange={(e) => onUpdateSetting("replayKey", e.target.value)}
                      >
                        <option value="Control">Ctrl</option>
                        <option value="Alt">Alt</option>
                        <option value="KeyR">R</option>
                        <option value="Space">Space</option>
                      </select>
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">{t("settings.playPauseKeyLabel")}</td>
                    <td>
                      <select
                        className="settings-select"
                        value={settings.playPauseKey}
                        onChange={(e) => onUpdateSetting("playPauseKey", e.target.value)}
                      >
                        <option value="Backquote">{t("settings.playPauseBackquote")}</option>
                        <option value="Escape">Escape</option>
                        <option value="Space">Alt + Space</option>
                      </select>
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">
                      <strong>{t("settings.autoReplayTitle")}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t("settings.autoReplayDesc")}</div>
                    </td>
                    <td>
                      <select
                        className="settings-select"
                        value={settings.autoReplay}
                        onChange={(e) => onUpdateSetting("autoReplay", e.target.value)}
                      >
                        <option value="yes">{t("settings.autoReplayYes")}</option>
                        <option value="no">{t("settings.autoReplayNo")}</option>
                      </select>
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">
                      <strong>{t("settings.replayIntervalTitle")}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t("settings.replayIntervalDesc")}</div>
                    </td>
                    <td>
                      <select
                        className="settings-select"
                        value={settings.replayInterval}
                        onChange={(e) => onUpdateSetting("replayInterval", parseFloat(e.target.value))}
                      >
                        <option value="0.5">0.5s</option>
                        <option value="1.0">1.0s</option>
                        <option value="1.5">1.5s</option>
                        <option value="2.0">2.0s</option>
                      </select>
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">
                      <strong>{t("settings.autoAdvanceTitle")}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t("settings.autoAdvanceDesc")}</div>
                    </td>
                    <td>
                      <select
                        className="settings-select"
                        value={settings.autoAdvance}
                        onChange={(e) => onUpdateSetting("autoAdvance", e.target.value)}
                      >
                        <option value="no">{t("settings.autoAdvanceNo")}</option>
                        <option value="yes">{t("settings.autoAdvanceYes")}</option>
                      </select>
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">
                      <strong>{t("settings.audioPaddingTitle")}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t("settings.audioPaddingDesc")}</div>
                    </td>
                    <td>
                      <select
                        className="settings-select"
                        value={settings.audioPadding}
                        onChange={(e) => onUpdateSetting("audioPadding", parseFloat(e.target.value))}
                      >
                        <option value="0.0">{t("settings.paddingTight")}</option>
                        <option value="0.05">0.05s</option>
                        <option value="0.1">{t("settings.paddingRecommended")}</option>
                        <option value="0.15">0.15s</option>
                        <option value="0.2">{t("settings.paddingWide")}</option>
                      </select>
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">{t("settings.strictPunctLabel")}</td>
                    <td>
                      <select
                        className="settings-select"
                        value={settings.strictPunctuation ? "yes" : "no"}
                        onChange={(e) => onUpdateSetting("strictPunctuation", e.target.value === "yes")}
                      >
                        <option value="no">{t("settings.strictPunctNo")}</option>
                        <option value="yes">{t("settings.strictPunctYes")}</option>
                      </select>
                    </td>
                  </tr>
                </tbody>
              </table>

              <div style={{ marginTop: "20px", paddingTop: "15px", borderTop: "1px solid var(--border-color)", display: "flex", justifyContent: "flex-end" }}>
                <button
                  className="btn btn-secondary btn-with-icon"
                  style={{ fontSize: "0.85rem" }}
                  onClick={() => {
                    if (onResetSettings) {
                      onResetSettings();
                      alert(t("settings.resetAlert"));
                    }
                  }}
                >
                  <RefreshCw size={14} strokeWidth={2} />
                  <span>{t("settings.resetBtn")}</span>
                </button>
              </div>
            </>
          )}

          {activeTab === "reminder" && (
            <div>
              <div style={{
                background: "var(--bg-secondary)",
                borderRadius: "10px",
                padding: "14px 16px",
                marginBottom: "16px",
                fontSize: "0.85rem",
                color: "var(--text-muted)",
                lineHeight: 1.5,
                border: "1px solid var(--border-color)",
              }}>
                <div style={{ fontWeight: 600, color: "var(--text-primary)", marginBottom: "4px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Bell size={16} style={{ color: "var(--primary)" }} />
                  <span>{t("settings.reminderBannerTitle")}</span>
                </div>
                {language === "en" ? (
                  <>
                    Runs locally in your browser using <strong>Web Notification & Service Worker</strong> to check daily practice progress and help maintain your study streak at zero cost.
                  </>
                ) : (
                  <>
                    Chạy hoàn toàn trên trình duyệt bằng <strong>Web Notification & Service Worker</strong>. Tự động kiểm tra và nhắc nhở ôn luyện từ vựng mỗi ngày để giữ vững chuỗi Streak mà không tốn bất kỳ chi phí nào.
                  </>
                )}
              </div>

              <table className="settings-table">
                <tbody>
                  <tr>
                    <td className="settings-label">
                      <strong>{t("settings.reminderEnableTitle")}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t("settings.reminderEnableDesc")}</div>
                    </td>
                    <td>
                      <select
                        className="settings-select"
                        value={reminderConfig.enabled ? "yes" : "no"}
                        onChange={(e) => handleUpdateReminder("enabled", e.target.value === "yes")}
                      >
                        <option value="yes">{t("settings.reminderEnableYes")}</option>
                        <option value="no">{t("settings.reminderEnableNo")}</option>
                      </select>
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">
                      <strong>{t("settings.reminderTimeTitle")}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t("settings.reminderTimeDesc")}</div>
                    </td>
                    <td>
                      <input
                        type="time"
                        className="settings-select"
                        value={reminderConfig.reminderTime || "20:00"}
                        onChange={(e) => handleUpdateReminder("reminderTime", e.target.value)}
                        style={{ width: "100%", padding: "6px 10px" }}
                      />
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">
                      <strong>{t("settings.reminderSoundTitle")}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t("settings.reminderSoundDesc")}</div>
                    </td>
                    <td>
                      <select
                        className="settings-select"
                        value={reminderConfig.sound ? "yes" : "no"}
                        onChange={(e) => handleUpdateReminder("sound", e.target.value === "yes")}
                      >
                        <option value="yes">{t("settings.reminderSoundYes")}</option>
                        <option value="no">{t("settings.reminderSoundNo")}</option>
                      </select>
                    </td>
                  </tr>

                  <tr>
                    <td className="settings-label">
                      <strong>{t("settings.reminderPermTitle")}</strong>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{t("settings.reminderPermDesc")}</div>
                    </td>
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        {permStatus === "granted" && (
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--success)", fontSize: "0.85rem", fontWeight: 600 }}>
                            <ShieldCheck size={16} />
                            <span>{t("settings.permGranted")}</span>
                          </div>
                        )}
                        {permStatus === "default" && (
                          <button
                            type="button"
                            className="btn btn-primary"
                            style={{ fontSize: "0.8rem", padding: "6px 12px" }}
                            onClick={handleRequestPermission}
                          >
                            {t("settings.permGrantBtn")}
                          </button>
                        )}
                        {permStatus === "denied" && (
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#ef4444", fontSize: "0.8rem" }}>
                            <AlertCircle size={15} />
                            <span>{t("settings.permDenied")}</span>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>

              <div style={{ marginTop: "20px", paddingTop: "15px", borderTop: "1px solid var(--border-color)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  {t("settings.reminderTip")}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-with-icon"
                  style={{ fontSize: "0.85rem" }}
                  onClick={handleTestNotification}
                  disabled={testSent}
                >
                  <PlayCircle size={15} />
                  <span>{testSent ? t("settings.testNotifSending") : t("settings.testNotifBtn")}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


