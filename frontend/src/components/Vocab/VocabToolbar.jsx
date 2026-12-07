import React, { useState, useRef, useEffect } from "react";
import {
  BookOpen,
  Search,
  Zap,
  Sparkles,
  ChevronDown,
  HelpCircle,
  Plus,
  Download,
  FileSpreadsheet,
  Layers,
} from "../Icons";
import { exportVocabToCSV, exportVocabToAnki } from "../../utils/vocabExporter";
import { useLanguage } from "../../context/LanguageContext";

/**
 * Top toolbar for Vocabulary Notebook: Title, Search, Filter pills, and Action buttons
 */
export const VocabToolbar = ({
  total = 0,
  searchQuery = "",
  onSearchChange,
  filterStatus = "ALL",
  onFilterChange,
  onOpenGuide,
  onOpenAdd,
  onOpenBatchImport,
  onOpenAIImport,
  onOpenPractice,
  onOpenThemeExplorer,
  items = [],
  showToast,
}) => {
  const { t } = useLanguage();
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);
  const exportMenuRef = useRef(null);

  // Close export dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(e.target)) {
        setIsExportMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="vocab-header-bar">
      <div className="vocab-title-wrap">
        <BookOpen size={22} color="var(--primary, #6366f1)" />
        <h2 style={{ margin: 0, fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary, #0f172a)" }}>
          {t("vocab.title")}
        </h2>
        <span style={{ fontSize: "0.85rem", color: "var(--text-muted, #64748b)" }}>
          {t("vocab.savedCount", { count: total })}
        </span>
      </div>

      <div className="vocab-toolbar-container">
        {/* Search Box */}
        <div className="vocab-search-wrap">
          <Search size={15} className="vocab-search-icon" />
          <input
            type="text"
            placeholder={t("vocab.searchPlaceholder")}
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="vocab-search-input"
          />
        </div>

        {/* Filter Pills */}
        <div className="vocab-filter-group">
          {[
            { key: "ALL", label: t("vocab.filterAll"), color: null },
            { key: "NEW", label: t("vocab.filterNew"), color: "#ef4444" },
            { key: "LEARNING", label: t("vocab.filterLearning"), color: "#f59e0b" },
            { key: "MASTERED", label: t("vocab.filterMastered"), color: "#10b981" },
          ].map((f) => (
            <button
              key={f.key}
              type="button"
              className={`vocab-filter-btn ${filterStatus === f.key ? "active" : ""}`}
              onClick={() => onFilterChange(f.key)}
              style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}
            >
              {f.color && (
                <span
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    backgroundColor: f.color,
                    display: "inline-block",
                  }}
                />
              )}
              {f.label}
            </button>
          ))}
        </div>

        {/* Action Buttons Group */}
        <div className="vocab-actions-group">
          {onOpenGuide && (
            <button
              type="button"
              className="btn btn-secondary btn-with-icon vocab-action-btn vocab-guide-btn"
              onClick={onOpenGuide}
              title={t("vocab.guideTitle")}
            >
              <HelpCircle size={14} color="var(--primary, #6366f1)" />
              <span>{t("vocab.guideBtn")}</span>
            </button>
          )}

          {/* Manual Add Word Button */}
          <button
            type="button"
            className="btn btn-primary btn-with-icon vocab-action-btn vocab-add-btn"
            onClick={onOpenAdd}
            title={t("vocab.addTitle")}
          >
            <Plus size={14} strokeWidth={2.5} />
            <span>{t("vocab.addBtn")}</span>
          </button>

          {/* Batch / Bulk Text Import from Excel/TSV Button */}
          {onOpenBatchImport && (
            <button
              type="button"
              className="btn btn-primary btn-with-icon vocab-action-btn vocab-batch-import-btn"
              onClick={onOpenBatchImport}
              title={t("vocab.batchTitle")}
            >
              <FileSpreadsheet size={14} />
              <span>{t("vocab.batchBtn")}</span>
            </button>
          )}

          {/* AI Extract & Import Vocabulary Button */}
          <button
            type="button"
            className="btn btn-primary btn-with-icon vocab-action-btn vocab-ai-import-btn"
            onClick={onOpenAIImport}
            title={t("vocab.aiImportTitle")}
          >
            <Sparkles size={14} />
            <span>{t("vocab.aiImportBtn")}</span>
          </button>

          {/* Practice Vocabulary Button */}
          <button
            type="button"
            className="btn btn-primary btn-with-icon vocab-action-btn vocab-practice-btn"
            onClick={onOpenPractice}
            title={t("vocab.practiceTitle")}
          >
            <Zap size={14} fill="currentColor" />
            <span>{t("vocab.practiceBtn")}</span>
          </button>

          {/* Theme Vocab Explorer Button */}
          <button
            type="button"
            className="btn btn-primary btn-with-icon vocab-action-btn vocab-theme-btn"
            onClick={onOpenThemeExplorer}
            title={t("vocab.themeTitle")}
          >
            <Layers size={14} />
            <span>{t("vocab.themeBtn")}</span>
          </button>

          {/* Export Dropdown Menu */}
          <div className="vocab-export-container" ref={exportMenuRef}>
            <button
              type="button"
              className="btn btn-secondary btn-with-icon vocab-action-btn vocab-export-btn"
              onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
              title={t("vocab.exportTitle")}
            >
              <Download size={14} />
              <span>{t("vocab.exportBtn")}</span>
              <ChevronDown size={13} />
            </button>

            {isExportMenuOpen && (
              <div className="vocab-export-menu">
                <button
                  type="button"
                  className="vocab-export-item"
                  onClick={() => {
                    setIsExportMenuOpen(false);
                    const ok = exportVocabToCSV(items);
                    if (ok && showToast) showToast(t("vocab.exportCsvOk"), "success");
                    else if (showToast) showToast(t("vocab.exportEmpty"), "warning");
                  }}
                >
                  <FileSpreadsheet size={16} color="#10b981" />
                  <div>
                    <div>{t("vocab.exportCsvTitle")}</div>
                    <small style={{ color: "var(--text-muted, #64748b)", fontSize: "0.72rem" }}>{t("vocab.exportCsvSub")}</small>
                  </div>
                </button>

                <button
                  type="button"
                  className="vocab-export-item"
                  onClick={() => {
                    setIsExportMenuOpen(false);
                    const ok = exportVocabToAnki(items);
                    if (ok && showToast) showToast(t("vocab.exportAnkiOk"), "success");
                    else if (showToast) showToast(t("vocab.exportEmpty"), "warning");
                  }}
                >
                  <Layers size={16} color="#6366f1" />
                  <div>
                    <div>{t("vocab.exportAnkiTitle")}</div>
                    <small style={{ color: "var(--text-muted, #64748b)", fontSize: "0.72rem" }}>{t("vocab.exportAnkiSub")}</small>
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
