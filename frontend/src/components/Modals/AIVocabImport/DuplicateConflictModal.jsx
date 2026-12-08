import React from "react";
import { Check, Layers, Loader2, X } from "../../Icons";

const buildStrategyOptions = (dupCount, pendingCount) => [
  {
    id: "skip_existing",
    name: "1. Giữ từ cũ, bỏ từ vừa mới extract",
    badge: "Giữ tiến độ SRS",
    badgeClass: "badge-green",
    desc: `Bỏ qua ${dupCount} từ trùng lặp, giữ nguyên nghĩa cũ và tiến độ học SRS đã có trong sổ từ. Chỉ lưu ${Math.max(0, pendingCount - dupCount)} từ hoàn toàn mới.`,
  },
  {
    id: "overwrite",
    name: "2. Bỏ từ cũ, lưu từ vừa extract",
    badge: "Cập nhật nghĩa mới",
    badgeClass: "badge-blue",
    desc: `Ghi đè ${dupCount} từ cũ trong Sổ tay bằng nghĩa tiếng Việt, phiên âm và câu ví dụ mới do AI vừa bóc tách.`,
  },
  {
    id: "keep_both",
    name: "3. Giữ cả 2",
    badge: "Lưu bản ghi song song",
    badgeClass: "badge-purple",
    desc: `Lưu thêm ${dupCount} từ vừa bóc tách thành các bản ghi mới độc lập. Sổ tay sẽ có cả bản ghi cũ lẫn mới để bạn đối chiếu nhiều ngữ cảnh.`,
  },
];

/** Lets the user pick how to handle words already present in their notebook. */
export const DuplicateConflictModal = ({
  duplicateList,
  pendingCount,
  strategy,
  onStrategyChange,
  isSaving,
  onCancel,
  onConfirm,
}) => {
  const options = buildStrategyOptions(duplicateList.length, pendingCount);
  const handleDismiss = () => !isSaving && onCancel();

  return (
    <div className="ai-conflict-modal-overlay" onClick={handleDismiss}>
      <div className="ai-conflict-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="ai-conflict-header">
          <div className="ai-conflict-header-left">
            <div className="ai-conflict-badge-icon">
              <Layers size={20} />
            </div>
            <div>
              <h3 className="ai-conflict-title">
                Phát hiện {duplicateList.length} từ đã có trong Sổ từ
              </h3>
              <p className="ai-conflict-subtitle">
                Có <strong>{duplicateList.length}</strong> trong số <strong>{pendingCount}</strong> từ bạn chọn đã tồn tại trong Sổ tay từ vựng. Vui lòng chọn cách xử lý:
              </p>
            </div>
          </div>
          <button
            type="button"
            className="ai-modal-close-btn"
            onClick={handleDismiss}
            disabled={isSaving}
            aria-label="Đóng"
          >
            <X size={18} />
          </button>
        </div>

        <div className="ai-conflict-body">
          {/* 3 Lựa chọn Card */}
          <div className="ai-conflict-options-list">
            {options.map((opt) => (
              <div
                key={opt.id}
                className={`ai-conflict-card ${strategy === opt.id ? "selected" : ""}`}
                onClick={() => onStrategyChange(opt.id)}
              >
                <div className="ai-conflict-radio">
                  <span className={`ai-radio-dot ${strategy === opt.id ? "active" : ""}`} />
                </div>
                <div className="ai-conflict-card-info">
                  <div className="ai-conflict-card-head">
                    <span className="ai-conflict-card-name">{opt.name}</span>
                    <span className={`ai-strategy-badge ${opt.badgeClass}`}>{opt.badge}</span>
                  </div>
                  <p className="ai-conflict-card-desc">{opt.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Danh sách các từ trùng lặp */}
          <div className="ai-conflict-preview-box">
            <div className="ai-conflict-preview-title">
              <span>Chi tiết {duplicateList.length} từ trùng lặp:</span>
            </div>
            <div className="ai-conflict-table-wrapper">
              <table className="ai-conflict-table">
                <thead>
                  <tr>
                    <th style={{ width: "26%" }}>Từ vựng</th>
                    <th style={{ width: "37%" }}>Nghĩa cũ trong Sổ tay</th>
                    <th style={{ width: "37%" }}>Nghĩa mới vừa bóc tách</th>
                  </tr>
                </thead>
                <tbody>
                  {duplicateList.map((item, idx) => (
                    <tr key={idx}>
                      <td>
                        <strong>{item.word}</strong>
                        {item.newPhonetic && <span className="ai-dup-ipa"> /{item.newPhonetic}/</span>}
                      </td>
                      <td className="ai-dup-old">{item.existingMeaning || "—"}</td>
                      <td className="ai-dup-new">{item.newMeaning || "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="ai-conflict-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSaving}
          >
            Quay lại kiểm tra
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={onConfirm}
            disabled={isSaving}
            style={{ minWidth: "180px", gap: "6px" }}
          >
            {isSaving ? (
              <>
                <Loader2 size={16} className="spin" />
                <span>Đang lưu từ vựng...</span>
              </>
            ) : (
              <>
                <Check size={16} />
                <span>Xác nhận &amp; Lưu</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
