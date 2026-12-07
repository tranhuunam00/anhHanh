import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLanguage } from "../../context/LanguageContext";

export const AuthModal = ({ isOpen, onClose, initialRegister = false }) => {
  const [isRegister, setIsRegister] = useState(initialRegister);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const rememberMeRef = useRef(true);

  useEffect(() => {
    rememberMeRef.current = rememberMe;
  }, [rememberMe]);

  const { isAuthenticated, loginEmail, registerEmail, loginGoogle, googleClientId } = useAuth();
  const { t } = useLanguage();
  const googleBtnRef = useRef(null);

  // Auto-close modal whenever user is authenticated
  useEffect(() => {
    if (isAuthenticated && isOpen) {
      setIsLoading(false);
      onClose();
    }
  }, [isAuthenticated, isOpen, onClose]);

  useEffect(() => {
    setIsRegister(initialRegister);
    setError("");
  }, [initialRegister, isOpen]);

  // Render Google Sign-in button when modal opens
  useEffect(() => {
    if (!isOpen || !googleBtnRef.current) return;

    if (typeof window.google !== "undefined" && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.initialize({
          client_id: googleClientId,
          callback: async (res) => {
            if (res && res.credential) {
              try {
                setIsLoading(true);
                await loginGoogle(res.credential, rememberMeRef.current);
                onClose();
              } catch (e) {
                setError(e.message || t("authModal.googleFail"));
              } finally {
                setIsLoading(false);
              }
            }
          },
        });

        window.google.accounts.id.renderButton(googleBtnRef.current, {
          theme: "outline",
          size: "large",
          text: isRegister ? "signup_with" : "signin_with",
          shape: "rectangular",
          width: 320,
        });
      } catch (err) {
        console.warn("Error rendering Google button:", err);
      }
    }
  }, [isOpen, isRegister, googleClientId, loginGoogle, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      if (isRegister) {
        await registerEmail(email.trim(), password, name.trim(), honeypot, rememberMe);
      } else {
        await loginEmail(email.trim(), password, rememberMe);
      }
      onClose();
    } catch (err) {
      setError(err.message || t("authModal.genericError"));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="preview-card-modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="preview-card-content" style={{ maxWidth: "420px", padding: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h3 style={{ margin: 0, fontSize: "1.25rem", color: "var(--text-primary)" }}>
            {isRegister ? t("authModal.registerTitle") : t("authModal.loginTitle")}
          </h3>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", fontSize: "1.5rem", cursor: "pointer", color: "#64748b" }}
          >
            &times;
          </button>
        </div>

        {error && (
          <div
            style={{
              background: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#dc2626",
              padding: "10px 14px",
              borderRadius: "8px",
              fontSize: "0.85rem",
              marginBottom: "1rem",
            }}
          >
            {error}
          </div>
        )}

        {/* Google Sign-in Container */}
        <div style={{ marginBottom: "1.25rem", display: "flex", justifyContent: "center" }}>
          <div ref={googleBtnRef}></div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "12px", margin: "1.25rem 0", color: "var(--text-muted)", fontSize: "0.8rem" }}>
          <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--border-color)" }} />
          <span>{t("authModal.orEmail")}</span>
          <hr style={{ flex: 1, border: "none", borderTop: "1px solid var(--border-color)" }} />
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {isRegister && (
            <div>
              <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)" }}>{t("authModal.fullName")}</label>
              <input
                type="text"
                className="form-control"
                placeholder={t("authModal.namePlaceholder")}
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid var(--border-color)", marginTop: "4px" }}
              />
            </div>
          )}

          <div>
            <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)" }}>{t("authModal.emailLabel")}</label>
            <input
              type="email"
              required
              className="form-control"
              placeholder={t("authModal.emailPlaceholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid var(--border-color)", marginTop: "4px" }}
            />
          </div>

          <div>
            <label style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)" }}>{t("authModal.passwordLabel")}</label>
            <input
              type="password"
              required
              minLength={6}
              className="form-control"
              placeholder={t("authModal.passwordPlaceholder")}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid var(--border-color)", marginTop: "4px" }}
            />
          </div>

          {/* Honeypot field */}
          <input
            type="text"
            name="b_trap"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          {/* Ghi nhớ đăng nhập 1 tháng */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px", margin: "2px 0 6px 0" }}>
            <label style={{ display: "inline-flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "0.85rem", color: "#475569", userSelect: "none" }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ width: "16px", height: "16px", cursor: "pointer", accentColor: "#2563eb" }}
              />
              <span>{t("authModal.rememberMe")}<strong>{t("authModal.rememberDuration")}</strong></span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn btn-primary"
            style={{ padding: "10px", fontWeight: 700, marginTop: "4px" }}
          >
            {isLoading ? t("authModal.processing") : isRegister ? t("authModal.submitRegister") : t("authModal.submitLogin")}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "1rem", fontSize: "0.85rem", color: "var(--text-muted)" }}>
          <span>{isRegister ? t("authModal.hasAccount") : t("authModal.noAccount")}</span>
          <a
            href="#switch"
            onClick={(e) => {
              e.preventDefault();
              setIsRegister(!isRegister);
              setError("");
            }}
            style={{ color: "var(--primary)", fontWeight: 600, marginLeft: "4px", textDecoration: "none" }}
          >
            {isRegister ? t("authModal.switchLogin") : t("authModal.switchRegister")}
          </a>
        </div>
      </div>
    </div>
  );
};
