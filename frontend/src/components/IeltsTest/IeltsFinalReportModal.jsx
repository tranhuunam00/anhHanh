import React from "react";
import {
  CheckCircle,
  RotateCcw,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  Sparkles,
  X,
  Check,
  Clock
} from "../../constants/icons.js";
import { buildModeResultSummary } from "../../utils/ieltsSkillModeUtils.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

const SKILL_META = {
  listening: { label: "Listening", Icon: Headphones },
  reading: { label: "Reading", Icon: BookOpen },
  writing: { label: "Writing", Icon: PenTool, line: "Task 1 & Task 2", detail: "Đã lưu bài viết" },
  speaking: { label: "Speaking", Icon: Mic, line: "Part 1, 2, 3", detail: "Đã nộp bài nói" }
};

const getOverallComment = (band) => {
  if (band >= 8.5) return "Đạt trình độ Chuyên gia (Expert User). Năng lực tiếng Anh xuất sắc!";
  if (band >= 7.5) return "Đạt trình độ Rất tốt (Very Good User). Đáp ứng chuẩn đầu ra đại học hàng đầu thế giới!";
  if (band >= 6.5) return "Đạt trình độ Khá (Competent User). Nắm vững ngôn ngữ, sử dụng hiệu quả.";
  if (band >= 5.5) return "Đạt trình độ Trung bình khá (Modest User). Có thể giao tiếp trong hầu hết ngữ cảnh.";
  return "Cần tiếp tục trau dồi và làm quen thêm với cấu trúc đề thi IELTS.";
};

const SkillCard = ({ item, notSubmittedLabel }) => {
  const meta = SKILL_META[item.skill];
  const { Icon } = meta;
  const isScored = item.skill === "listening" || item.skill === "reading";
  return (
    <div className="ielts-final-skill-card">
      <div className="ielts-final-card-header">
        <span className={`ielts-final-card-icon ${item.skill}`}>
          <Icon className="w-4 h-4" />
        </span>
        <span className="ielts-final-skill-name">{meta.label}</span>
      </div>
      <div className="ielts-final-score-row">
        <strong className="ielts-final-band">
          {isScored ? `Band ${(item.bandScore ?? 1).toFixed(1)}` : meta.line}
        </strong>
        <span className="ielts-final-raw-score">
          {isScored ? `${item.rawScore ?? 0} / 40 câu` : meta.detail}
        </span>
      </div>
      {item.isCompleted ? (
        <span className="ielts-final-status-badge success">
          <Check className="w-3 h-3 inline mr-1" />
          Đã nộp bài
        </span>
      ) : (
        <span className="ielts-final-status-badge">
          <Clock className="w-3 h-3 inline mr-1" />
          {notSubmittedLabel}
        </span>
      )}
    </div>
  );
};

/**
 * IELTS Exam Completion Report Modal
 * Full mode: summarizes all 4 skills with the Overall band.
 * Single-skill mode: shows only that skill; no Overall band is calculated.
 */
export const IeltsFinalReportModal = ({
  isOpen,
  onClose,
  testTitle = "Cambridge IELTS 21 - Test 2",
  session = null,
  skillMode = "full",
  onReviewAnswers,
  onResetExam
}) => {
  const { t } = useLanguage();
  if (!isOpen || !session) return null;

  const summary = buildModeResultSummary(session, skillMode);
  const soloItem = summary.isFullExam ? null : summary.skills[0];
  const soloLabel = soloItem ? SKILL_META[soloItem.skill].label : "";
  const heroBand = summary.overallBand ?? soloItem?.bandScore ?? null;

  return (
    <div className="ielts-modal-overlay">
      <div className="ielts-modal-backdrop" onClick={onClose} />
      <div className="ielts-final-report-dialog">
        <header className="ielts-modal-header final-report-header">
          <div className="ielts-final-title-wrap">
            <span className="ielts-final-badge">
              <Sparkles className="w-4 h-4 mr-1 text-primary inline" />
              {soloItem
                ? t("ieltsSkillMode.soloReportBadge", { skill: soloLabel.toUpperCase() })
                : "HOÀN THÀNH TOÀN BỘ 4 KỸ NĂNG"}
            </span>
            <h3 className="ielts-modal-title">
              {soloItem
                ? t("ieltsSkillMode.soloReportTitle", { skill: soloLabel })
                : "Báo Cáo Tổng Kết Bài Thi IELTS"}
            </h3>
            <p className="ielts-modal-subtitle">{testTitle}</p>
          </div>
          <button
            type="button"
            className="ielts-modal-close-btn"
            onClick={onClose}
            title="Đóng bảng tổng kết"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="ielts-final-report-body">
          {/* Hero card: Overall band (full exam) or the single skill's band */}
          <div className="ielts-overall-band-card">
            <span className="ielts-overall-label">
              {soloItem
                ? t("ieltsSkillMode.soloHeroLabel", { skill: soloLabel.toUpperCase() })
                : "OVERALL ESTIMATED BAND"}
            </span>
            {heroBand !== null ? (
              <>
                <div className="ielts-overall-band-number">{heroBand.toFixed(1)}</div>
                <p className="ielts-overall-comment">{getOverallComment(heroBand)}</p>
              </>
            ) : (
              <div className="ielts-overall-band-number">
                <CheckCircle className="w-8 h-8 text-success inline" />
              </div>
            )}
            <div className="ielts-completion-tag">
              <CheckCircle className="w-4 h-4 mr-1.5 text-success inline" />
              {soloItem
                ? t("ieltsSkillMode.soloSubmitted")
                : "Đã nộp bài đầy đủ 4/4 kỹ năng theo đúng chuẩn thời gian thi thật"}
            </div>
            {soloItem && <p className="ielts-no-overall-note">{t("ieltsSkillMode.noOverallNote")}</p>}
          </div>

          <div className="ielts-final-skills-grid">
            {summary.skills.map((item) => (
              <SkillCard key={item.skill} item={item} notSubmittedLabel={t("ieltsSkillMode.notSubmitted")} />
            ))}
          </div>
        </div>

        <footer className="ielts-modal-footer final-report-footer">
          <button
            type="button"
            className="ielts-btn ielts-btn-outline"
            onClick={onResetExam}
            title="Làm mới bài thi để luyện tập lại từ đầu"
          >
            <RotateCcw className="w-4 h-4 mr-1.5 inline" />
            Làm lại bài thi mới (Reset đề)
          </button>

          <button
            type="button"
            className="ielts-btn ielts-btn-primary"
            onClick={onReviewAnswers}
            title="Mở khóa chế độ xem lại đáp án và bài làm của các kỹ năng đã làm"
          >
            <CheckCircle className="w-4 h-4 mr-1.5 inline" />
            Xem lại bài làm (Review Mode)
          </button>
        </footer>
      </div>
    </div>
  );
};
