import React from "react";
import { CheckSquare, Plus, Square, Trash2, Volume2 } from "../../Icons";

const CHECKBOX_BTN_STYLE = { background: "none", border: "none", cursor: "pointer", color: "inherit", padding: 0 };

// Editable text columns after the "word" column, in display order
const TEXT_COLUMNS = [
  { field: "phonetic", className: "ai-cell-input italic", placeholder: "Phiên âm" },
  { field: "part_of_speech", className: "ai-cell-input text-center", placeholder: "Loại từ" },
  { field: "meaning", className: "ai-cell-input bold text-success", placeholder: "Nghĩa tiếng Việt" },
  { field: "context_sentence", className: "ai-cell-input", placeholder: "Câu ví dụ thực tế..." },
];

const SelectionBox = ({ checked }) =>
  checked ? <CheckSquare size={16} color="#6366f1" /> : <Square size={16} color="var(--text-muted)" />;

/** Review/edit table for extracted words before saving to the notebook. */
export const ExtractedWordsTable = ({
  items,
  selectedIndices,
  allSelected,
  onToggleSelectAll,
  onToggleItem,
  onUpdateField,
  onRemoveItem,
  onAddRow,
  onSpeak,
}) => (
  <div className="ai-results-section">
    <div className="ai-results-toolbar">
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <button
          className="btn btn-secondary"
          onClick={onToggleSelectAll}
          style={{ padding: "5px 12px", fontSize: "0.8rem", borderRadius: "8px" }}
        >
          {allSelected ? "Bỏ chọn tất cả" : "Chọn tất cả"}
        </button>
        <span style={{ fontSize: "0.85rem", color: "var(--text-muted, #64748b)" }}>
          Đã chọn: <strong>{selectedIndices.size}</strong> / {items.length} từ
        </span>
      </div>

      <button
        className="btn btn-secondary"
        onClick={onAddRow}
        style={{ padding: "5px 12px", fontSize: "0.8rem", borderRadius: "8px", gap: "4px" }}
      >
        <Plus size={14} /> Thêm từ mới
      </button>
    </div>

    <div className="ai-table-container">
      <table className="ai-vocab-table">
        <thead>
          <tr>
            <th style={{ width: "40px", textAlign: "center" }}>
              <button type="button" onClick={onToggleSelectAll} style={CHECKBOX_BTN_STYLE}>
                <SelectionBox checked={allSelected} />
              </button>
            </th>
            <th style={{ width: "180px" }}>Thuật ngữ / Từ vựng</th>
            <th style={{ width: "130px" }}>Phiên âm / Cách đọc</th>
            <th style={{ width: "100px" }}>Loại từ</th>
            <th style={{ width: "220px" }}>Nghĩa Tiếng Việt</th>
            <th>Câu ngữ cảnh</th>
            <th style={{ width: "40px" }}></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => {
            const isChecked = selectedIndices.has(idx);
            return (
              <tr key={idx} className={isChecked ? "selected-row" : "unselected-row"}>
                <td style={{ textAlign: "center" }}>
                  <button type="button" onClick={() => onToggleItem(idx)} style={CHECKBOX_BTN_STYLE}>
                    <SelectionBox checked={isChecked} />
                  </button>
                </td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <input
                      type="text"
                      value={item.word}
                      onChange={(e) => onUpdateField(idx, "word", e.target.value)}
                      className="ai-cell-input bold"
                      placeholder="Từ / Cụm từ"
                    />
                    {item.word && (
                      <button
                        type="button"
                        onClick={() => onSpeak(item.word, item.source_lang)}
                        className="ai-speech-btn"
                        title="Phát âm"
                      >
                        <Volume2 size={13} />
                      </button>
                    )}
                  </div>
                </td>
                {TEXT_COLUMNS.map((col) => (
                  <td key={col.field}>
                    <input
                      type="text"
                      value={item[col.field] || ""}
                      onChange={(e) => onUpdateField(idx, col.field, e.target.value)}
                      className={col.className}
                      placeholder={col.placeholder}
                    />
                  </td>
                ))}
                <td style={{ textAlign: "center" }}>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(idx)}
                    className="ai-cell-delete-btn"
                    title="Xóa hàng này"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  </div>
);
