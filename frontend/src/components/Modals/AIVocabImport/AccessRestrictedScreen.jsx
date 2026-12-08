import React from "react";
import { Lock } from "../../Icons";

/** Shown when the backend has not granted `user.can_use_ai_import`. */
export const AccessRestrictedScreen = ({ user, onClose }) => (
  <div className="ai-restricted-box">
    <div className="ai-restricted-icon">
      <Lock size={32} />
    </div>
    <h3 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700 }}>
      Tính năng Giới hạn Quyền Truy cập
    </h3>
    <p style={{ maxWidth: "520px", color: "var(--text-muted, #64748b)", lineHeight: 1.6, margin: 0 }}>
      Để kiểm soát chi phí API Gemini cao cấp, tính năng <strong>AI Tự động bóc tách & Import từ vựng</strong> chỉ được kích hoạt riêng cho 2 tài khoản quản trị viên:
    </p>
    <div
      style={{
        background: "rgba(99, 102, 241, 0.08)",
        padding: "10px 18px",
        borderRadius: "10px",
        border: "1px dashed #6366f1",
        fontWeight: 600,
        color: "#4f46e5",
        fontSize: "0.9rem",
      }}
    >
      tranhuunam23022000 & vuthiquynhtrangbl6d
    </div>
    <p style={{ fontSize: "0.85rem", color: "var(--text-muted, #94a3b8)" }}>
      Tài khoản hiện tại của bạn: <strong>{user?.email || user?.name || "Khách"}</strong>
    </p>
    <button className="btn btn-secondary" onClick={onClose} style={{ marginTop: "12px", borderRadius: "10px" }}>
      Đóng cửa sổ
    </button>
  </div>
);
