import React, { useMemo, useState } from "react";
import {
  GraduationCap,
  ChevronRight,
  CheckCircle,
  Clock,
  Headphones,
  BookOpen,
  PenTool,
  Mic
} from "../../constants/icons.js";
import { IELTS_SKILL_ORDER } from "../../utils/ieltsExamTimer.js";
import {
  IELTS_PICKER_ALL_BOOKS,
  groupIeltsTestsByBook,
  filterBookGroups,
  getTestProgressSummary,
  getTestSkillProgress,
  countCompletedSkills,
  countBookProgress,
  formatPageRange
} from "../../utils/ieltsTestPickerUtils.js";
import { useLanguage } from "../../context/LanguageContext.jsx";
import "../../styles/ieltsTestPicker.css";
import "../../styles/ieltsTestPickerCard.css";

const SKILL_ICONS = { listening: Headphones, reading: BookOpen, writing: PenTool, speaking: Mic };
const STATUS_KEYS = {
  not_started: "ieltsTestPicker.statusNew",
  in_progress: "ieltsTestPicker.statusInProgress",
  completed: "ieltsTestPicker.statusCompleted"
};
const CTA_KEYS = {
  not_started: "ieltsTestPicker.ctaStart",
  in_progress: "ieltsTestPicker.ctaContinue",
  completed: "ieltsTestPicker.ctaReview"
};
const EMPTY = { status: "not_started", skills: {} };

const TestCard = ({ test, tone, progress, onPick, t }) => {
  const { status, skills } = progress;
  const done = countCompletedSkills(skills);
  return (
    <button
      type="button"
      className={`ielts-pk-card tone-${tone} is-${status}`}
      onClick={() => onPick?.(test.id)}
      aria-label={`${test.title} — ${t(STATUS_KEYS[status])}`}
    >
      <span className="ielts-pk-banner">
        <span className="ielts-pk-banner-top">
          <span className="ielts-pk-book">{test.book}</span>
          {status !== "not_started" && (
            <span className="ielts-pk-pill">
              {status === "completed" ? <CheckCircle size={12} /> : <Clock size={12} />}
              {t(STATUS_KEYS[status])}
            </span>
          )}
        </span>
        <span className="ielts-pk-test">{t("ieltsTestPicker.testLabel", { num: test.testNumber })}</span>
        <span className="ielts-pk-bignum" aria-hidden="true">{String(test.testNumber).padStart(2, "0")}</span>
      </span>

      <span className="ielts-pk-body">
        <span className="ielts-pk-skills">
          {IELTS_SKILL_ORDER.map((sk) => {
            const Icon = SKILL_ICONS[sk];
            const skStatus = skills[sk] || "not_started";
            return (
              <span key={sk} className={`ielts-pk-skill is-${skStatus}`} title={`${t(`ieltsSkillMode.${sk}`)} · ${t(STATUS_KEYS[skStatus])}`}>
                <Icon size={14} />
                <span className="ielts-pk-skill-name">{t(`ieltsSkillMode.${sk}`)}</span>
              </span>
            );
          })}
        </span>

        <span className="ielts-pk-progress-row">
          <span className="ielts-pk-progress" aria-hidden="true">
            <span className="ielts-pk-progress-fill" style={{ width: `${(done / 4) * 100}%` }} />
          </span>
          <span className="ielts-pk-progress-text">{t("ieltsTestPicker.skillsDone", { done })}</span>
        </span>

        <span className="ielts-pk-foot">
          <span className="ielts-pk-pages">{formatPageRange(test.pages)}</span>
          <span className="ielts-pk-cta">
            {t(CTA_KEYS[status])}
            <ChevronRight size={14} />
          </span>
        </span>
      </span>
    </button>
  );
};

/**
 * Landing list of the IELTS mock tests, grouped by Cambridge book.
 * Picking a card hands the test id to the page, which then asks for the exam mode.
 */
export const IeltsTestPicker = ({ tests = [], onPickTest, refreshKey = 0 }) => {
  const { t } = useLanguage();
  const [selectedBook, setSelectedBook] = useState(IELTS_PICKER_ALL_BOOKS);

  const groups = useMemo(() => groupIeltsTestsByBook(tests), [tests]);
  const visibleGroups = filterBookGroups(groups, selectedBook);
  const progressById = useMemo(() => {
    const map = {};
    tests.forEach((test) => {
      map[test.id] = {
        status: getTestProgressSummary(test.id).status,
        skills: getTestSkillProgress(test.id)
      };
    });
    return map;
    // refreshKey re-reads saved progress when the list is shown again
  }, [tests, refreshKey]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="ielts-pk">
      <div className="ielts-pk-inner">
        <header className="ielts-pk-hero">
          <span className="ielts-pk-hero-icon"><GraduationCap size={22} /></span>
          <div>
            <h2 className="ielts-pk-title">{t("ieltsTestPicker.title")}</h2>
            <p className="ielts-pk-subtitle">{t("ieltsTestPicker.subtitle", { count: tests.length })}</p>
          </div>
        </header>

        <nav className="ielts-pk-books" role="tablist">
          {[IELTS_PICKER_ALL_BOOKS, ...groups.map((g) => g.book)].map((book) => (
            <button
              key={book}
              type="button"
              role="tab"
              aria-selected={selectedBook === book}
              className={`ielts-pk-chip ${selectedBook === book ? "active" : ""}`}
              onClick={() => setSelectedBook(book)}
            >
              {book === IELTS_PICKER_ALL_BOOKS ? t("ieltsTestPicker.allBooks") : book.replace("Cambridge ", "Cam ")}
            </button>
          ))}
        </nav>

        {visibleGroups.map((group) => {
          const { done, total } = countBookProgress(group.tests, progressById);
          const tone = groups.indexOf(group) % 4;
          return (
            <section key={group.book} className={`ielts-pk-group tone-${tone}`}>
              <div className="ielts-pk-group-head">
                <h3 className="ielts-pk-group-title">{group.book}</h3>
                <span className="ielts-pk-group-count">
                  {t("ieltsTestPicker.bookProgress", { done, total })}
                </span>
              </div>
              <div className="ielts-pk-grid">
                {group.tests.map((test) => (
                  <TestCard
                    key={test.id}
                    test={test}
                    tone={tone}
                    progress={progressById[test.id] || EMPTY}
                    onPick={onPickTest}
                    t={t}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
