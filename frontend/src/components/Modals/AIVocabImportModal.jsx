import React, { useState } from "react";
import { Sparkles, X, Loader2, Check, Lightbulb } from "../Icons";
import { useAuth } from "../../context/AuthContext";
import {
  aiExtractVocabFromText,
  batchImportVocab,
  checkVocabDuplicates,
} from "../../services/authVocabService";
import { getVoiceLang } from "../../utils/languageVoices";
import {
  DEFAULT_CONFLICT_STRATEGY,
  DEFAULT_LANG,
  DEFAULT_VOCAB_LEVEL,
  MAX_WORD_LIMIT,
} from "../../constants/aiVocabImport";
import {
  buildAllSelectedIndices,
  buildSavePayload,
  buildSaveSummary,
  countWords,
  createBlankRow,
  findLanguage,
  hasDuplicateConflicts,
  isAllSelected,
  mergeDuplicateConflicts,
  normalizeExtractedItems,
  removeItemAt,
  shiftIndicesAfterRemoval,
  toggleIndex,
  toggleSelectAllIndices,
  updateItemAt,
} from "../../utils/aiVocabImportUtils";
import { AccessRestrictedScreen } from "./AIVocabImport/AccessRestrictedScreen";
import { SourceTextPanel } from "./AIVocabImport/SourceTextPanel";
import { ExtractedWordsTable } from "./AIVocabImport/ExtractedWordsTable";
import { DuplicateConflictModal } from "./AIVocabImport/DuplicateConflictModal";
import "./AIVocabImportModal.css";

// Re-exported for backwards compatibility with earlier imports from this module
export { EXTRACT_LANGUAGES, VOCAB_LEVELS } from "../../constants/aiVocabImport";

export const AIVocabImportModal = ({ isOpen, onClose, onSuccess }) => {
  const { user, token, showToast, refreshStreak, refreshSavedVocab } = useAuth();
  const [selectedLang, setSelectedLang] = useState(DEFAULT_LANG); // "en" | "ja" | "zh" | "ko" | "fr" | "de"
  const [vocabLevel, setVocabLevel] = useState(DEFAULT_VOCAB_LEVEL); // "intermediate" | "advanced" | "expert" | "all"
  const [inputText, setInputText] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [extractedItems, setExtractedItems] = useState([]);
  const [selectedIndices, setSelectedIndices] = useState(new Set());

  // Duplicate Conflict Resolution State
  const [showConflictModal, setShowConflictModal] = useState(false);
  const [duplicateList, setDuplicateList] = useState([]);
  const [pendingItems, setPendingItems] = useState([]);
  const [conflictStrategy, setConflictStrategy] = useState(DEFAULT_CONFLICT_STRATEGY); // "skip_existing" | "overwrite" | "keep_both"

  // Real-time word count calculation
  const wordCount = countWords(inputText);
  const isOverWordLimit = wordCount > MAX_WORD_LIMIT;

  if (!isOpen) return null;

  // Permission is decided by the backend (full-email allowlist), exposed as user.can_use_ai_import
  const isAllowed = Boolean(user?.can_use_ai_import);

  const handleSpeech = (text, itemLang = null) => {
    if (!text || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = getVoiceLang(itemLang || selectedLang, text);
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  };

  const handleRunAnalysis = async () => {
    if (!inputText.trim()) {
      showToast("Vui lòng dán nội dung văn bản hoặc danh sách từ vựng cần bóc tách", "warning");
      return;
    }

    setIsAnalyzing(true);
    setExtractedItems([]);
    setSelectedIndices(new Set());

    const currentLangObj = findLanguage(selectedLang);

    try {
      showToast(
        `AI đang trích xuất thuật ngữ & từ vựng (${currentLangObj.label} → Tiếng Việt)...`,
        "info"
      );
      const result = await aiExtractVocabFromText(
        inputText.trim(),
        selectedLang,
        "vi",
        "auto",
        token,
        vocabLevel
      );

      const items = normalizeExtractedItems(result.items || [], selectedLang);
      if (items.length === 0) {
        showToast("AI không tìm thấy từ vựng hoặc thuật ngữ nào trong nội dung này.", "warning");
      } else {
        setExtractedItems(items);
        setSelectedIndices(buildAllSelectedIndices(items.length));
        showToast(`AI đã bóc tách thành công ${items.length} từ vựng (${currentLangObj.label})!`, "success");
      }
    } catch (err) {
      console.error("AI Extraction failed:", err);
      showToast(err.message || "Lỗi khi AI bóc tách từ vựng", "error");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const toggleSelectAll = () => {
    setSelectedIndices(toggleSelectAllIndices(selectedIndices, extractedItems.length));
  };

  const toggleItem = (idx) => {
    setSelectedIndices((prev) => toggleIndex(prev, idx));
  };

  const updateItemField = (idx, field, value) => {
    setExtractedItems((prev) => updateItemAt(prev, idx, field, value));
  };

  const removeItem = (idx) => {
    setExtractedItems((prev) => removeItemAt(prev, idx));
    setSelectedIndices((prev) => shiftIndicesAfterRemoval(prev, idx));
  };

  const addNewBlankRow = () => {
    setExtractedItems((prev) => [...prev, createBlankRow(selectedLang)]);
    setSelectedIndices((prev) => new Set([...prev, extractedItems.length]));
  };

  const executeSaveToNotebook = async (listToSave, strategy = DEFAULT_CONFLICT_STRATEGY) => {
    setIsSaving(true);
    try {
      const res = await batchImportVocab(listToSave, token, strategy);
      const { added, updated, skipped, summaryText } = buildSaveSummary(res, listToSave.length);
      showToast(`Đã lưu thành công (${summaryText}) vào Sổ từ!`, "success");

      if (refreshStreak) refreshStreak();
      if (refreshSavedVocab) refreshSavedVocab();
      if (onSuccess) onSuccess({ added, updated, skipped });

      setShowConflictModal(false);
      onClose();
    } catch (err) {
      console.error("Batch save failed:", err);
      showToast(err.message || "Không thể lưu danh sách từ vựng", "error");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveToNotebook = async () => {
    const selectedList = buildSavePayload(extractedItems, selectedIndices, selectedLang);

    if (selectedList.length === 0) {
      showToast("Vui lòng chọn ít nhất một từ vựng hợp lệ để lưu vào Sổ từ", "warning");
      return;
    }

    setIsSaving(true);
    try {
      // 1. Kiểm tra xem các từ đã có trong Sổ từ của tài khoản hay chưa
      const wordsToCheck = selectedList.map((it) => it.word.trim());
      const checkRes = await checkVocabDuplicates(wordsToCheck, token);

      if (hasDuplicateConflicts(checkRes)) {
        // Có từ trùng lặp! Bật Modal lựa chọn 3 hướng giải quyết cho người dùng
        setDuplicateList(mergeDuplicateConflicts(selectedList, checkRes.duplicates));
        setPendingItems(selectedList);
        setConflictStrategy(DEFAULT_CONFLICT_STRATEGY); // mặc định phương án an toàn nhất
        setShowConflictModal(true);
        setIsSaving(false);
        return;
      }

      // Không có từ nào trùng: Lưu trực tiếp
      await executeSaveToNotebook(selectedList, DEFAULT_CONFLICT_STRATEGY);
    } catch (err) {
      console.warn("Check duplicates error, fallback saving directly:", err);
      await executeSaveToNotebook(selectedList, DEFAULT_CONFLICT_STRATEGY);
    }
  };

  return (
    <div className="ai-import-modal-overlay" onClick={onClose}>
      <div className="ai-import-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="ai-import-header">
          <div className="ai-import-title-group">
            <div className="ai-import-icon-badge">
              <Sparkles size={22} />
            </div>
            <div>
              <h2 className="ai-import-title">
                AI Smart Vocabulary Extractor
                <span className="ai-badge-vip">Gemini AI</span>
              </h2>
              <p className="ai-import-subtitle">
                Tự động nhận diện, bóc tách thuật ngữ, phiên âm & nghĩa từ văn bản hoặc danh sách song ngữ
              </p>
            </div>
          </div>
          <button className="ai-import-close-btn" onClick={onClose} title="Đóng">
            <X size={20} />
          </button>
        </div>

        {!isAllowed ? (
          <AccessRestrictedScreen user={user} onClose={onClose} />
        ) : (
          /* Main Workflow Screen */
          <>
            <div className="ai-import-body">
              <SourceTextPanel
                selectedLang={selectedLang}
                onLangChange={setSelectedLang}
                vocabLevel={vocabLevel}
                onLevelChange={setVocabLevel}
                inputText={inputText}
                onInputChange={setInputText}
                wordCount={wordCount}
                isOverWordLimit={isOverWordLimit}
                isAnalyzing={isAnalyzing}
                onAnalyze={handleRunAnalysis}
              />

              {extractedItems.length > 0 && (
                <ExtractedWordsTable
                  items={extractedItems}
                  selectedIndices={selectedIndices}
                  allSelected={isAllSelected(selectedIndices, extractedItems.length)}
                  onToggleSelectAll={toggleSelectAll}
                  onToggleItem={toggleItem}
                  onUpdateField={updateItemField}
                  onRemoveItem={removeItem}
                  onAddRow={addNewBlankRow}
                  onSpeak={(word, itemLang) => handleSpeech(word, itemLang || selectedLang)}
                />
              )}
            </div>

            {/* Footer */}
            <div className="ai-import-footer">
              <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.82rem", color: "var(--text-muted, #64748b)" }}>
                <Lightbulb size={14} style={{ flexShrink: 0 }} />
                <span>Từ vựng được lưu sẽ tự động gắn vào Sổ tay, hỗ trợ SRS và 20 dạng bài tập tương tác.</span>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button className="btn btn-secondary" onClick={onClose} disabled={isSaving}>
                  Hủy
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleSaveToNotebook}
                  disabled={isSaving || selectedIndices.size === 0}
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
                      <span>Lưu {selectedIndices.size} từ vào Sổ từ mới</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {showConflictModal && (
        <DuplicateConflictModal
          duplicateList={duplicateList}
          pendingCount={pendingItems.length}
          strategy={conflictStrategy}
          onStrategyChange={setConflictStrategy}
          isSaving={isSaving}
          onCancel={() => setShowConflictModal(false)}
          onConfirm={() => executeSaveToNotebook(pendingItems, conflictStrategy)}
        />
      )}
    </div>
  );
};
