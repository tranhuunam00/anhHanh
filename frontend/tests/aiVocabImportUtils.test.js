import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  countWords,
  findLanguage,
  findVocabLevel,
  getSamplesForLang,
  getPlaceholderForLang,
  normalizeExtractedItems,
  buildAllSelectedIndices,
  isAllSelected,
  toggleSelectAllIndices,
  toggleIndex,
  updateItemAt,
  removeItemAt,
  shiftIndicesAfterRemoval,
  createBlankRow,
  buildSavePayload,
  normalizeWordKey,
  hasDuplicateConflicts,
  mergeDuplicateConflicts,
  buildSaveSummary,
} from "../src/utils/aiVocabImportUtils.js";
import {
  CONFLICT_STRATEGIES,
  DEFAULT_CONFLICT_STRATEGY,
  EXTRACT_LANGUAGES,
  MAX_WORD_LIMIT,
  PLACEHOLDERS,
  SAMPLES_BY_LANG,
  VOCAB_LEVELS,
} from "../src/constants/aiVocabImport.js";

const sorted = (set) => [...set].sort((a, b) => a - b);

describe("aiVocabImport constants", () => {
  it("has 6 languages, each with samples and a placeholder", () => {
    assert.equal(EXTRACT_LANGUAGES.length, 6);
    for (const lang of EXTRACT_LANGUAGES) {
      assert.ok(Array.isArray(SAMPLES_BY_LANG[lang.id]) && SAMPLES_BY_LANG[lang.id].length > 0, lang.id);
      assert.equal(typeof PLACEHOLDERS[lang.id], "string");
    }
  });

  it("has 4 vocab levels with unique ids and the default strategy is valid", () => {
    assert.deepEqual(VOCAB_LEVELS.map((v) => v.id), ["intermediate", "advanced", "expert", "all"]);
    assert.ok(CONFLICT_STRATEGIES.includes(DEFAULT_CONFLICT_STRATEGY));
    assert.equal(MAX_WORD_LIMIT, 5000);
  });
});

describe("countWords", () => {
  it("counts whitespace-separated words", () => {
    assert.equal(countWords("hello world"), 2);
    assert.equal(countWords("  a\tb\n\nc  "), 3);
    assert.equal(countWords("single"), 1);
  });

  it("returns 0 for empty, whitespace, null or non-string input", () => {
    assert.equal(countWords(""), 0);
    assert.equal(countWords("   \n\t"), 0);
    assert.equal(countWords(null), 0);
    assert.equal(countWords(undefined), 0);
    assert.equal(countWords(42), 0);
    assert.equal(countWords({}), 0);
  });

  it("handles the word-limit boundary", () => {
    const atLimit = Array(MAX_WORD_LIMIT).fill("w").join(" ");
    assert.equal(countWords(atLimit), MAX_WORD_LIMIT);
    assert.equal(countWords(`${atLimit} extra`), MAX_WORD_LIMIT + 1);
  });

  it("treats CJK text without spaces as one word", () => {
    assert.equal(countWords("人工知能の急速な普及"), 1);
  });
});

describe("findLanguage / findVocabLevel", () => {
  it("finds a known language", () => {
    const ja = findLanguage("ja");
    assert.equal(ja.id, "ja");
    assert.equal(ja.label, "Tiếng Nhật");
  });

  it("falls back to English for unknown, empty or null ids", () => {
    assert.equal(findLanguage("xx").id, "en");
    assert.equal(findLanguage("").id, "en");
    assert.equal(findLanguage(null).id, "en");
  });

  it("finds a known level and returns undefined for unknown ones", () => {
    assert.equal(findVocabLevel("expert").badge, "IELTS 8.0+");
    assert.equal(findVocabLevel("nope"), undefined);
    assert.equal(findVocabLevel(null), undefined);
  });
});

describe("getSamplesForLang / getPlaceholderForLang", () => {
  it("returns per-language content", () => {
    assert.equal(getSamplesForLang("de"), SAMPLES_BY_LANG.de);
    assert.equal(getPlaceholderForLang("ko"), PLACEHOLDERS.ko);
  });

  it("falls back to English for unknown or missing languages", () => {
    assert.equal(getSamplesForLang("xx"), SAMPLES_BY_LANG.en);
    assert.equal(getSamplesForLang(undefined), SAMPLES_BY_LANG.en);
    assert.equal(getPlaceholderForLang("xx"), PLACEHOLDERS.en);
    assert.equal(getPlaceholderForLang(null), PLACEHOLDERS.en);
  });
});

describe("normalizeExtractedItems", () => {
  it("keeps an item's own source_lang and fills missing ones from the selected language", () => {
    const out = normalizeExtractedItems(
      [{ word: "a", source_lang: "fr" }, { word: "b" }, { word: "c", source_lang: "" }],
      "ja"
    );
    assert.deepEqual(out.map((it) => it.source_lang), ["fr", "ja", "ja"]);
    assert.equal(out[1].word, "b");
  });

  it("falls back to 'en' when no language is selected", () => {
    assert.equal(normalizeExtractedItems([{ word: "x" }], "")[0].source_lang, "en");
    assert.equal(normalizeExtractedItems([{ word: "x" }], null)[0].source_lang, "en");
  });

  it("does not mutate the input items", () => {
    const input = [{ word: "x" }];
    normalizeExtractedItems(input, "de");
    assert.equal(input[0].source_lang, undefined);
  });

  it("returns [] for non-array input and drops non-object entries", () => {
    assert.deepEqual(normalizeExtractedItems(null, "en"), []);
    assert.deepEqual(normalizeExtractedItems("abc", "en"), []);
    assert.deepEqual(normalizeExtractedItems([], "en"), []);
    assert.equal(normalizeExtractedItems([null, 5, "s", { word: "ok" }], "en").length, 1);
  });
});

describe("buildAllSelectedIndices / isAllSelected / toggleSelectAllIndices", () => {
  it("builds every index for a positive length", () => {
    assert.deepEqual(sorted(buildAllSelectedIndices(3)), [0, 1, 2]);
    assert.equal(buildAllSelectedIndices(1).size, 1);
  });

  it("returns an empty set for 0, negative, fractional or non-number lengths", () => {
    for (const bad of [0, -1, 2.5, NaN, null, undefined, "3"]) {
      assert.equal(buildAllSelectedIndices(bad).size, 0, String(bad));
    }
  });

  it("isAllSelected compares selection size with row count", () => {
    assert.equal(isAllSelected(new Set([0, 1]), 2), true);
    assert.equal(isAllSelected(new Set([0]), 2), false);
    assert.equal(isAllSelected(new Set(), 0), true);
    assert.equal(isAllSelected(null, 0), true);
    assert.equal(isAllSelected(null, 2), false);
  });

  it("toggleSelectAllIndices clears when all are selected, otherwise selects all", () => {
    assert.equal(toggleSelectAllIndices(new Set([0, 1, 2]), 3).size, 0);
    assert.deepEqual(sorted(toggleSelectAllIndices(new Set([1]), 3)), [0, 1, 2]);
    assert.deepEqual(sorted(toggleSelectAllIndices(undefined, 2)), [0, 1]);
  });
});

describe("toggleIndex", () => {
  it("adds a missing index and removes a present one without mutating the input", () => {
    const input = new Set([1]);
    assert.deepEqual(sorted(toggleIndex(input, 2)), [1, 2]);
    assert.deepEqual(sorted(toggleIndex(input, 1)), []);
    assert.deepEqual(sorted(input), [1]);
  });

  it("treats a non-Set selection as empty", () => {
    assert.deepEqual(sorted(toggleIndex(null, 0)), [0]);
    assert.deepEqual(sorted(toggleIndex([3], 0)), [0]);
  });
});

describe("updateItemAt", () => {
  const rows = [{ word: "a", meaning: "x" }, { word: "b" }];

  it("updates one field of one row immutably", () => {
    const out = updateItemAt(rows, 1, "meaning", "mới");
    assert.deepEqual(out[1], { word: "b", meaning: "mới" });
    assert.equal(out[0], rows[0]);
    assert.equal(rows[1].meaning, undefined);
    assert.notEqual(out, rows);
  });

  it("allows empty-string values", () => {
    assert.equal(updateItemAt(rows, 0, "word", "")[0].word, "");
  });

  it("leaves the list unchanged for out-of-range or non-integer indices", () => {
    assert.deepEqual(updateItemAt(rows, 2, "word", "z"), rows);
    assert.deepEqual(updateItemAt(rows, -1, "word", "z"), rows);
    assert.deepEqual(updateItemAt(rows, 0.5, "word", "z"), rows);
    assert.deepEqual(updateItemAt(rows, "0", "word", "z"), rows);
  });

  it("leaves the list unchanged for an empty or non-string field", () => {
    assert.deepEqual(updateItemAt(rows, 0, "", "z"), rows);
    assert.deepEqual(updateItemAt(rows, 0, null, "z"), rows);
  });

  it("returns [] for non-array input", () => {
    assert.deepEqual(updateItemAt(null, 0, "word", "z"), []);
    assert.deepEqual(updateItemAt({}, 0, "word", "z"), []);
  });
});

describe("removeItemAt / shiftIndicesAfterRemoval", () => {
  it("removes the row at the index", () => {
    assert.deepEqual(removeItemAt(["a", "b", "c"], 1), ["a", "c"]);
    assert.deepEqual(removeItemAt(["a", "b", "c"], 0), ["b", "c"]);
    assert.deepEqual(removeItemAt(["a", "b", "c"], 2), ["a", "b"]);
  });

  it("returns a copy for out-of-range indices and [] for non-arrays", () => {
    assert.deepEqual(removeItemAt(["a"], 5), ["a"]);
    assert.deepEqual(removeItemAt([], 0), []);
    assert.deepEqual(removeItemAt(null, 0), []);
  });

  it("drops the removed index and shifts later ones down", () => {
    assert.deepEqual(sorted(shiftIndicesAfterRemoval(new Set([0, 1, 3, 4]), 1)), [0, 2, 3]);
    assert.deepEqual(sorted(shiftIndicesAfterRemoval(new Set([0, 2]), 1)), [0, 1]);
  });

  it("handles first/last boundaries and empty/non-Set selections", () => {
    assert.deepEqual(sorted(shiftIndicesAfterRemoval(new Set([0, 1, 2]), 0)), [0, 1]);
    assert.deepEqual(sorted(shiftIndicesAfterRemoval(new Set([0, 1, 2]), 2)), [0, 1]);
    assert.equal(shiftIndicesAfterRemoval(new Set(), 0).size, 0);
    assert.equal(shiftIndicesAfterRemoval(null, 0).size, 0);
  });
});

describe("createBlankRow", () => {
  it("creates an empty phrase row in the selected language", () => {
    assert.deepEqual(createBlankRow("ko"), {
      word: "",
      meaning: "",
      phonetic: "",
      part_of_speech: "phrase",
      context_sentence: "",
      source_lang: "ko",
    });
  });

  it("defaults the language to 'en' and returns a fresh object each time", () => {
    assert.equal(createBlankRow("").source_lang, "en");
    assert.equal(createBlankRow(undefined).source_lang, "en");
    assert.notEqual(createBlankRow("en"), createBlankRow("en"));
  });
});

describe("buildSavePayload", () => {
  const items = [
    { word: "alpha", meaning: "a" },
    { word: "   ", meaning: "blank" },
    { word: "gamma", source_lang: "fr" },
    { word: "delta" },
    { meaning: "no word" },
  ];

  it("keeps only selected rows with a non-blank word and fills source_lang", () => {
    const out = buildSavePayload(items, new Set([0, 1, 2, 4]), "ja");
    assert.deepEqual(out.map((it) => it.word), ["alpha", "gamma"]);
    assert.deepEqual(out.map((it) => it.source_lang), ["ja", "fr"]);
  });

  it("falls back to 'en' when no language is selected", () => {
    assert.equal(buildSavePayload(items, new Set([3]), null)[0].source_lang, "en");
  });

  it("returns [] when nothing valid is selected or input is bad", () => {
    assert.deepEqual(buildSavePayload(items, new Set(), "en"), []);
    assert.deepEqual(buildSavePayload(items, new Set([1, 4, 99]), "en"), []);
    assert.deepEqual(buildSavePayload(items, null, "en"), []);
    assert.deepEqual(buildSavePayload(null, new Set([0]), "en"), []);
    assert.deepEqual(buildSavePayload([null, { word: 5 }], new Set([0, 1]), "en"), []);
  });
});

describe("normalizeWordKey", () => {
  it("lowercases and trims strings", () => {
    assert.equal(normalizeWordKey("  Comrade "), "comrade");
    assert.equal(normalizeWordKey("人工知能"), "人工知能");
  });

  it("returns '' for non-strings", () => {
    assert.equal(normalizeWordKey(null), "");
    assert.equal(normalizeWordKey(7), "");
  });
});

describe("hasDuplicateConflicts", () => {
  it("is true only when has_duplicates is set and the list is non-empty", () => {
    assert.equal(hasDuplicateConflicts({ has_duplicates: true, duplicates: [{ word: "a" }] }), true);
    assert.equal(hasDuplicateConflicts({ has_duplicates: true, duplicates: [] }), false);
    assert.equal(hasDuplicateConflicts({ has_duplicates: false, duplicates: [{ word: "a" }] }), false);
    assert.equal(hasDuplicateConflicts({ has_duplicates: true, duplicates: "a" }), false);
  });

  it("is false for null/empty responses", () => {
    assert.equal(hasDuplicateConflicts(null), false);
    assert.equal(hasDuplicateConflicts(undefined), false);
    assert.equal(hasDuplicateConflicts({}), false);
  });
});

describe("mergeDuplicateConflicts", () => {
  const pending = [
    { word: "Comrade", meaning: "đồng chí", phonetic: "ˈkɒmreɪd" },
    { word: "passport", meaning: "hộ chiếu" },
    { word: "new word", meaning: "mới" },
  ];
  const dups = [
    { word: "comrade ", meaning: "bạn đồng chí", phonetic: "old" },
    { word: "PASSPORT", meaning: "hộ chiếu cũ" },
  ];

  it("pairs pending items with existing entries case-insensitively, in pending order", () => {
    assert.deepEqual(mergeDuplicateConflicts(pending, dups), [
      {
        word: "Comrade",
        existingMeaning: "bạn đồng chí",
        existingPhonetic: "old",
        newMeaning: "đồng chí",
        newPhonetic: "ˈkɒmreɪd",
      },
      {
        word: "passport",
        existingMeaning: "hộ chiếu cũ",
        existingPhonetic: undefined,
        newMeaning: "hộ chiếu",
        newPhonetic: undefined,
      },
    ]);
  });

  it("returns [] when nothing overlaps or lists are empty", () => {
    assert.deepEqual(mergeDuplicateConflicts(pending, [{ word: "other" }]), []);
    assert.deepEqual(mergeDuplicateConflicts([], dups), []);
    assert.deepEqual(mergeDuplicateConflicts(pending, []), []);
  });

  it("ignores malformed entries and non-array input", () => {
    assert.deepEqual(mergeDuplicateConflicts(null, dups), []);
    assert.deepEqual(mergeDuplicateConflicts(pending, null), []);
    assert.deepEqual(mergeDuplicateConflicts(pending, [null, { meaning: "no word" }]), []);
    assert.equal(mergeDuplicateConflicts([null, { word: "passport" }], dups).length, 1);
  });
});

describe("buildSaveSummary", () => {
  it("lists every non-zero count in order", () => {
    assert.deepEqual(buildSaveSummary({ added_count: 3, updated_count: 2, skipped_count: 1 }, 6), {
      added: 3,
      updated: 2,
      skipped: 1,
      summaryText: "thêm 3 từ mới, cập nhật 2 từ, giữ nguyên 1 từ cũ",
    });
  });

  it("omits zero counts", () => {
    assert.equal(buildSaveSummary({ added_count: 0, skipped_count: 4 }, 4).summaryText, "giữ nguyên 4 từ cũ");
    assert.equal(buildSaveSummary({ updated_count: 1 }, 1).summaryText, "cập nhật 1 từ");
  });

  it("falls back to the total when the response has no counts", () => {
    assert.deepEqual(buildSaveSummary({}, 5), { added: 0, updated: 0, skipped: 0, summaryText: "5 từ" });
    assert.equal(buildSaveSummary(null, 2).summaryText, "2 từ");
    assert.equal(buildSaveSummary(undefined, 0).summaryText, "0 từ");
  });
});
