// Pure helpers for the AI Vocabulary Import modal (paste-text extraction only).
import {
  DEFAULT_LANG,
  EXTRACT_LANGUAGES,
  PLACEHOLDERS,
  SAMPLES_BY_LANG,
  VOCAB_LEVELS,
} from "../constants/aiVocabImport.js";

const isValidIndex = (idx, length) => Number.isInteger(idx) && idx >= 0 && idx < length;

const toIndexSet = (indices) => (indices instanceof Set ? indices : new Set());

/** Counts whitespace-separated words; non-string or blank input counts as 0. */
export const countWords = (text) => {
  if (typeof text !== "string") return 0;
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
};

/** Returns the language entry for `langId`, falling back to the first (English). */
export const findLanguage = (langId) =>
  EXTRACT_LANGUAGES.find((l) => l.id === langId) || EXTRACT_LANGUAGES[0];

/** Returns the vocab level entry for `levelId`, or undefined when unknown. */
export const findVocabLevel = (levelId) => VOCAB_LEVELS.find((v) => v.id === levelId);

/** Sample texts for the language, falling back to English samples. */
export const getSamplesForLang = (langId) => SAMPLES_BY_LANG[langId] || SAMPLES_BY_LANG.en;

/** Textarea placeholder for the language, falling back to English. */
export const getPlaceholderForLang = (langId) => PLACEHOLDERS[langId] || PLACEHOLDERS.en;

/** Ensures every extracted item carries a source_lang (item's own, else selected, else "en"). */
export const normalizeExtractedItems = (items, selectedLang) => {
  if (!Array.isArray(items)) return [];
  return items
    .filter((it) => it && typeof it === "object")
    .map((it) => ({
      ...it,
      source_lang: it.source_lang || selectedLang || DEFAULT_LANG,
    }));
};

/** A Set holding every index 0..length-1. */
export const buildAllSelectedIndices = (length) => {
  const n = Number.isInteger(length) && length > 0 ? length : 0;
  return new Set(Array.from({ length: n }, (_, i) => i));
};

/** True when every row is selected (an empty table counts as all selected). */
export const isAllSelected = (selectedIndices, length) => toIndexSet(selectedIndices).size === length;

/** Select-all toggle: clears when all rows are selected, otherwise selects all. */
export const toggleSelectAllIndices = (selectedIndices, length) =>
  isAllSelected(selectedIndices, length) ? new Set() : buildAllSelectedIndices(length);

/** Returns a new Set with `idx` toggled. */
export const toggleIndex = (selectedIndices, idx) => {
  const next = new Set(toIndexSet(selectedIndices));
  if (next.has(idx)) next.delete(idx);
  else next.add(idx);
  return next;
};

/** Returns a copy of `items` with `items[idx][field] = value`; out-of-range idx leaves it unchanged. */
export const updateItemAt = (items, idx, field, value) => {
  if (!Array.isArray(items)) return [];
  const next = [...items];
  if (!isValidIndex(idx, next.length) || typeof field !== "string" || !field) return next;
  next[idx] = { ...next[idx], [field]: value };
  return next;
};

/** Returns a copy of `items` without the row at `idx`. */
export const removeItemAt = (items, idx) => {
  if (!Array.isArray(items)) return [];
  return items.filter((_, i) => i !== idx);
};

/** Re-maps selected indices after removing row `idx`: drops it and shifts later ones down. */
export const shiftIndicesAfterRemoval = (selectedIndices, idx) => {
  const next = new Set();
  toIndexSet(selectedIndices).forEach((i) => {
    if (i < idx) next.add(i);
    else if (i > idx) next.add(i - 1);
  });
  return next;
};

/** A new empty row for manual entry. */
export const createBlankRow = (selectedLang) => ({
  word: "",
  meaning: "",
  phonetic: "",
  part_of_speech: "phrase",
  context_sentence: "",
  source_lang: selectedLang || DEFAULT_LANG,
});

/** Selected rows with a non-blank word, each with a source_lang, ready for saving. */
export const buildSavePayload = (items, selectedIndices, selectedLang) => {
  if (!Array.isArray(items)) return [];
  const selected = toIndexSet(selectedIndices);
  return items
    .filter((_, idx) => selected.has(idx))
    .filter((item) => item && typeof item.word === "string" && item.word.trim())
    .map((item) => ({
      ...item,
      source_lang: item.source_lang || selectedLang || DEFAULT_LANG,
    }));
};

/** Lowercased, trimmed key used to match words against duplicates. */
export const normalizeWordKey = (word) => (typeof word === "string" ? word.toLowerCase().trim() : "");

/** True when a checkVocabDuplicates response reports at least one duplicate. */
export const hasDuplicateConflicts = (checkRes) =>
  Boolean(
    checkRes &&
      checkRes.has_duplicates &&
      Array.isArray(checkRes.duplicates) &&
      checkRes.duplicates.length > 0
  );

/** Pairs each pending item that already exists in the notebook with the existing entry. */
export const mergeDuplicateConflicts = (selectedList, duplicates) => {
  if (!Array.isArray(selectedList) || !Array.isArray(duplicates)) return [];
  const dupMap = new Map(
    duplicates
      .filter((d) => d && typeof d.word === "string")
      .map((d) => [normalizeWordKey(d.word), d])
  );
  return selectedList
    .filter((it) => it && dupMap.has(normalizeWordKey(it.word)))
    .map((it) => {
      const existing = dupMap.get(normalizeWordKey(it.word));
      return {
        word: it.word,
        existingMeaning: existing.meaning,
        existingPhonetic: existing.phonetic,
        newMeaning: it.meaning,
        newPhonetic: it.phonetic,
      };
    });
};

/** Counts and toast text from a batchImportVocab response. */
export const buildSaveSummary = (res, totalCount) => {
  const added = (res && res.added_count) || 0;
  const updated = (res && res.updated_count) || 0;
  const skipped = (res && res.skipped_count) || 0;

  const msgParts = [];
  if (added > 0) msgParts.push(`thêm ${added} từ mới`);
  if (updated > 0) msgParts.push(`cập nhật ${updated} từ`);
  if (skipped > 0) msgParts.push(`giữ nguyên ${skipped} từ cũ`);

  const summaryText = msgParts.length > 0 ? msgParts.join(", ") : `${totalCount} từ`;
  return { added, updated, skipped, summaryText };
};
