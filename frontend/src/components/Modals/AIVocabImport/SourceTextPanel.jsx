import React from "react";
import { FileText, Globe, GraduationCap, Loader2, Sparkles } from "../../Icons";
import { EXTRACT_LANGUAGES, VOCAB_LEVELS } from "../../../constants/aiVocabImport";
import {
  findVocabLevel,
  getPlaceholderForLang,
  getSamplesForLang,
} from "../../../utils/aiVocabImportUtils";

/** Language/level pickers, paste textarea and the "analyze" trigger. */
export const SourceTextPanel = ({
  selectedLang,
  onLangChange,
  vocabLevel,
  onLevelChange,
  inputText,
  onInputChange,
  wordCount,
  isOverWordLimit,
  isAnalyzing,
  onAnalyze,
}) => {
  const activeSamples = getSamplesForLang(selectedLang);
  const currentPlaceholder = getPlaceholderForLang(selectedLang);
  const currentLang = EXTRACT_LANGUAGES.find((l) => l.id === selectedLang);

  return (
    <>
      {/* Controls Bar: Tabs + 6 Languages Selector */}
      <div className="ai-import-controls-bar">
        {/* Tab Selector */}
        <div className="ai-import-tabs">
          <button className="ai-tab-btn active">
            <FileText size={16} />
            <span>Dán Văn bản / Bảng song ngữ</span>
          </button>
        </div>

        {/* 6 Languages Selector */}
        <div className="ai-lang-selector-group">
          <span className="ai-lang-label">
            <Globe size={14} /> Ngôn ngữ:
          </span>
          <div className="ai-lang-pills">
            {EXTRACT_LANGUAGES.map((lang) => (
              <button
                key={lang.id}
                type="button"
                className={`ai-lang-pill-btn ${selectedLang === lang.id ? "active" : ""}`}
                onClick={() => onLangChange(lang.id)}
                title={`${lang.label} (${lang.native})`}
              >
                <span className="ai-lang-flag">{lang.flag}</span>
                <span className="ai-lang-name">{lang.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Level Selector Bar */}
      <div className="ai-level-selector-bar">
        <div className="ai-level-label-group">
          <GraduationCap size={15} className="text-primary" />
          <span className="ai-level-title">Cấp độ từ vựng cần lọc:</span>
        </div>
        <div className="ai-level-pills">
          {VOCAB_LEVELS.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              className={`ai-level-pill-btn ${vocabLevel === lvl.id ? "active" : ""}`}
              onClick={() => onLevelChange(lvl.id)}
              title={lvl.desc}
            >
              <span className="ai-level-name">{lvl.label}</span>
              {lvl.badge && <span className="ai-level-badge">{lvl.badge}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Paste Text */}
      <div className="ai-paste-wrapper">
        <div className="ai-quick-samples-bar">
          <span style={{ fontSize: "0.82rem", color: "var(--text-muted, #64748b)" }}>
            Dán văn bản <strong>{currentLang?.label}</strong> (tối đa 5.000 từ):
          </span>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {activeSamples.map((sample, sIdx) => (
              <button
                key={sIdx}
                className="ai-sample-btn"
                onClick={() => onInputChange(sample.text)}
                title={`Dán mẫu: ${sample.label}`}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </div>
        <textarea
          className="ai-textarea"
          placeholder={currentPlaceholder}
          value={inputText}
          onChange={(e) => onInputChange(e.target.value)}
          rows={6}
        />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.8rem" }}>
          <span style={{ color: "var(--text-muted, #94a3b8)" }}>
            AI sẽ tự động nhận diện từ vựng đắt giá, collocations, phiên âm & dịch nghĩa tiếng Việt chuẩn xác.
          </span>
          <span
            style={{
              fontWeight: 700,
              color: isOverWordLimit ? "#ef4444" : wordCount > 0 ? "#10b981" : "var(--text-muted, #94a3b8)",
              background: isOverWordLimit ? "rgba(239, 68, 68, 0.1)" : "rgba(255, 255, 255, 0.05)",
              padding: "2px 8px",
              borderRadius: "6px",
            }}
          >
            {wordCount.toLocaleString()} / 5.000 từ {isOverWordLimit && "(sẽ lấy 5.000 từ đầu tiên)"}
          </span>
        </div>
      </div>

      {/* Action Trigger */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
        <div style={{ fontSize: "0.82rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span>Ngôn ngữ: <strong>{currentLang?.flag} {currentLang?.label}</strong></span>
          <span>•</span>
          <span>Cấp độ: <strong style={{ color: "#4f46e5" }}>{findVocabLevel(vocabLevel)?.label}</strong></span>
        </div>
        <button className="ai-btn-analyze" onClick={onAnalyze} disabled={isAnalyzing}>
          {isAnalyzing ? (
            <>
              <Loader2 size={18} className="spin" />
              <span>AI đang bóc tách từ vựng...</span>
            </>
          ) : (
            <>
              <Sparkles size={18} />
              <span>Bắt đầu AI Phân tích & Tách từ</span>
            </>
          )}
        </button>
      </div>
    </>
  );
};
