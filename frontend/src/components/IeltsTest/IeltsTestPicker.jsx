import React, { useMemo, useState } from "react";
import { GraduationCap, BookOpen, ChevronRight, CheckCircle, Clock } from "../../constants/icons.js";
import {
  IELTS_PICKER_ALL_BOOKS,
  groupIeltsTestsByBook,
  filterBookGroups,
  getTestProgressSummary
} from "../../utils/ieltsTestPickerUtils.js";
import { useLanguage } from "../../context/LanguageContext.jsx";
import "../../styles/ieltsTestPicker.css";

const STATUS_KEYS = {
  not_started: "ieltsTestPicker.statusNew",
  in_progress: "ieltsTestPicker.statusInProgress",
  completed: "ieltsTestPicker.statusCompleted"
};

/**
 * Landing list of the IELTS mock tests as cards, grouped by Cambridge book.
 * Picking a card hands the test id to the page, which then asks for the exam mode.
 */
export const IeltsTestPicker = ({ tests = [], onPickTest, refreshKey = 0 }) => {
  const { t } = useLanguage();
  const [selectedBook, setSelectedBook] = useState(IELTS_PICKER_ALL_BOOKS);

  const groups = useMemo(() => groupIeltsTestsByBook(tests), [tests]);
  const visibleGroups = filterBookGroups(groups, selectedBook);
  const progressById = useMemo(() => {
    const map = {};
    tests.forEach((test) => { map[test.id] = getTestProgressSummary(test.id); });
    return map;
    // refreshKey re-reads saved progress when the list is shown again
  }, [tests, refreshKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="ielts-picker">
      <header className="ielts-picker-head">
        <h2 className="ielts-picker-title">
          <GraduationCap size={20} />
          {t("ieltsTestPicker.title")}
        </h2>
        <p className="ielts-picker-subtitle">{t("ieltsTestPicker.subtitle", { count: tests.length })}</p>
        <div className="ielts-picker-books" role="tablist">
          {[IELTS_PICKER_ALL_BOOKS, ...groups.map((g) => g.book)].map((book) => (
            <button
              key={book}
              type="button"
              role="tab"
              aria-selected={selectedBook === book}
              className={`ielts-picker-book-chip ${selectedBook === book ? "active" : ""}`}
              onClick={() => setSelectedBook(book)}
            >
              {book === IELTS_PICKER_ALL_BOOKS ? t("ieltsTestPicker.allBooks") : book.replace("Cambridge ", "Cam ")}
            </button>
          ))}
        </div>
      </header>

      <div className="ielts-picker-body">
        {visibleGroups.map((group) => (
          <section key={group.book} className="ielts-picker-group">
            <h3 className="ielts-picker-group-title">
              <BookOpen size={15} />
              {group.book}
            </h3>
            <div className="ielts-picker-grid">
              {group.tests.map((test) => {
                const progress = progressById[test.id] || { status: "not_started", modes: [] };
                return (
                  <button
                    key={test.id}
                    type="button"
                    className={`ielts-picker-card status-${progress.status}`}
                    onClick={() => onPickTest?.(test.id)}
                  >
                    <span className="ielts-picker-card-top">
                      <span className="ielts-picker-card-book">{test.book}</span>
                      <span className={`ielts-picker-status status-${progress.status}`}>
                        {progress.status === "completed" && <CheckCircle size={12} />}
                        {progress.status === "in_progress" && <Clock size={12} />}
                        {t(STATUS_KEYS[progress.status])}
                      </span>
                    </span>
                    <strong className="ielts-picker-card-title">
                      {t("ieltsTestPicker.testLabel", { num: test.testNumber })}
                    </strong>
                    {test.pages && <span className="ielts-picker-card-meta">{test.pages}</span>}
                    {progress.modes.length > 0 && (
                      <span className="ielts-picker-mode-chips">
                        {progress.modes.map((m) => (
                          <span key={m.mode} className={`ielts-picker-mode-chip status-${m.status}`}>
                            {t(`ieltsSkillMode.${m.mode}`)}
                          </span>
                        ))}
                      </span>
                    )}
                    <span className="ielts-picker-card-cta">
                      {t("ieltsTestPicker.startBtn")}
                      <ChevronRight size={14} />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
