import React, { useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  ListFilter,
  RefreshCw,
  Mic,
  MicOff,
  Check,
  SkipForward,
  Volume2,
  Lightbulb,
  KeyRound,
  ArrowRight,
  Sparkles,
  BookOpen,
  Trophy,
} from "../Icons";
import { evaluateMasked, getNextLetterHint, getNextWordHint } from "../../utils/diffCalculator";
import { analyzeSentencePhonology } from "../../utils/phonologyEngine";
import { translateText } from "../../services/api";
import { HighlightedVocabSentence } from "../Vocab/HighlightedVocabSentence";
import { useLanguage } from "../../context/LanguageContext";

// Sub-component: Masked Character & Word Preview (Memoized to prevent DOM thrashing)
const MaskedPreview = React.memo(({ maskedWords, hasInput, placeholder }) => {
  if (!hasInput && (!maskedWords || maskedWords.length === 0)) {
    return (
      <div className="diff-preview-container">
        <span className="token-missing">{placeholder}</span>
      </div>
    );
  }

  return (
    <div className="diff-preview-container">
      <div className="masked-sentence">
        {maskedWords.map((word, wIdx) => (
          <span key={wIdx} className="masked-word">
            {word.map((item, cIdx) => (
              <span key={cIdx} className={`char-box char-${item.status}`}>
                {item.display}
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
});

export const DictationStudio = React.memo(({
  currentChallenge,
  currentIndex,
  totalChallenges,
  videoId = "",
  targetLang = "vi",
  sourceLang = "en",
  userInput = "",
  setUserInput,
  onInputChange,
  isListening,
  isPlaying = false,
  onToggleMic,
  onCheck,
  onSkip,
  onReplay,
  onPlayPause,
  onSpeakSentence,
  onHintLetter,
  onHintWord,
  onPrev,
  onNext,
  onOpenDrawer,
  onRestartLesson,
  onReloadSubtitles,
  isCompleted,
  strictPunctuation = false,
  onNextChallenge,
  onRetryChallenge,
  onCompleteLesson,
  inputVersion = 0,
}) => {
  const { t } = useLanguage();
  const isLastChallenge = totalChallenges > 0 && currentIndex >= totalChallenges - 1;
  const targetText = currentChallenge ? currentChallenge.text : "";

  const [dynamicTranslation, setDynamicTranslation] = React.useState(null);

  React.useEffect(() => {
    setDynamicTranslation(null);
  }, [currentChallenge?.id, currentChallenge?.text]);

  React.useEffect(() => {
    if (
      isCompleted &&
      currentChallenge &&
      !currentChallenge.translation &&
      !dynamicTranslation &&
      targetLang &&
      targetLang !== "none"
    ) {
      let isMounted = true;
      translateText(currentChallenge.text, sourceLang || "auto", targetLang)
        .then((res) => {
          if (isMounted && res?.translation) {
            setDynamicTranslation(res.translation);
            currentChallenge.translation = res.translation;
          }
        })
        .catch(() => { });
      return () => {
        isMounted = false;
      };
    }
  }, [isCompleted, currentChallenge, targetLang, sourceLang, dynamicTranslation]);

  // Cô lập local state để khi gõ phím CHỈ re-render DictationStudio, không re-render toàn bộ App
  const [localInput, setLocalInput] = React.useState(userInput || "");

  // Đồng bộ khi cha truyền input mới (chuyển câu, gợi ý, bỏ qua, làm lại, mic nói)
  React.useEffect(() => {
    setLocalInput(userInput || "");
  }, [userInput, inputVersion]);

  // Hoãn nhẹ phần diff sang frame sau bằng useDeferredValue để ưu tiên gõ phím mượt 60fps
  const deferredInput = React.useDeferredValue(localInput);
  const maskedEvaluation = useMemo(() => {
    if (!targetText) return { words: [], isCompleted: false };
    return evaluateMasked(targetText, deferredInput, strictPunctuation);
  }, [targetText, deferredInput, strictPunctuation]);

  const phonologyData = useMemo(() => {
    if (!isCompleted || !targetText) return null;
    return analyzeSentencePhonology(targetText);
  }, [isCompleted, targetText]);

  const progressPercent = totalChallenges > 0 ? Math.round(((currentIndex + 1) / totalChallenges) * 100) : 0;

  const formatTime = (seconds) => {
    if (typeof seconds !== "number") return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleTriggerHintLetter = () => {
    if (!targetText) return;
    const nextVal = getNextLetterHint(targetText, localInput, strictPunctuation);
    setLocalInput(nextVal);
    if (onInputChange) {
      onInputChange(nextVal);
    }
  };

  const handleTriggerHintWord = () => {
    if (!targetText) return;
    const nextVal = getNextWordHint(targetText, localInput);
    setLocalInput(nextVal);
    if (onInputChange) {
      onInputChange(nextVal);
    }
  };

  const handleInputChange = (e) => {
    // Triệt tiêu nhiều dấu cách liên tiếp (2 space trở lên) ngay khi gõ
    const cleanVal = e.target.value.replace(/ {2,}/g, " ");
    setLocalInput(cleanVal);
    if (onInputChange) {
      onInputChange(cleanVal);
    }
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      if (onCheck) onCheck(localInput);
      return;
    }

    // Esc -> Bỏ qua / Điền đáp án / Sang câu tiếp
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      if (onSkip) onSkip();
      return;
    }

    // Tab -> Hint 1 Word
    if (e.key === "Tab" || e.code === "Tab") {
      e.preventDefault();
      e.stopPropagation();
      handleTriggerHintWord();
      return;
    }

    // Backquote / Tilde (` or ~) -> Hint 1 Letter
    if (e.code === "Backquote" || e.key === "`" || e.key === "~") {
      e.preventDefault();
      e.stopPropagation();
      handleTriggerHintLetter();
      return;
    }

    // Ctrl+H or Alt+H -> Hint 1 Letter
    if (((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === "h") || (e.altKey && e.key.toLowerCase() === "h")) {
      e.preventDefault();
      e.stopPropagation();
      handleTriggerHintLetter();
      return;
    }

    // Alt+W or Ctrl+Shift+H -> Hint 1 Word
    if (
      ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "h") ||
      (e.altKey && e.key.toLowerCase() === "w")
    ) {
      e.preventDefault();
      e.stopPropagation();
      handleTriggerHintWord();
      return;
    }
  };

  return (
    <section className="card dictation-card">
      <div className="challenge-header">
        <div className="challenge-meta">
          <div className="challenge-title-row">
            <h2 className="challenge-title">
              {t("dictation.sentenceLabel", { num: currentIndex + 1 })} <span className="challenge-title-total">/ {totalChallenges || "..."}</span>
            </h2>
            <div className="challenge-time">
              [{currentChallenge ? formatTime(currentChallenge.time_start) : "00:00"} -{" "}
              {currentChallenge ? formatTime(currentChallenge.time_end) : "00:00"}]
            </div>
          </div>

          {(onRestartLesson || onReloadSubtitles) && (
            <div className="challenge-secondary-actions">
              {onRestartLesson && (
                <button
                  className="btn btn-secondary btn-compact-action btn-restart"
                  title={t("dictation.restartTitle")}
                  onClick={onRestartLesson}
                >
                  <RefreshCw size={13} strokeWidth={2.2} />
                  <span className="btn-label-desktop">{t("dictation.restartDesktop")}</span>
                  <span className="btn-label-mobile">{t("dictation.restartMobile")}</span>
                </button>
              )}
              {onReloadSubtitles && (
                <button
                  className="btn btn-secondary btn-compact-action btn-sync"
                  title={t("dictation.syncTitle")}
                  onClick={onReloadSubtitles}
                >
                  <RefreshCw size={13} strokeWidth={2.2} />
                  <span className="btn-label-desktop">{t("dictation.syncDesktop")}</span>
                  <span className="btn-label-mobile">{t("dictation.syncMobile")}</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="challenge-nav-buttons">
          <div className="challenge-nav-group">
            <button className="btn btn-secondary btn-icon" title={t("dictation.prevTitle")} onClick={onPrev} disabled={currentIndex === 0}>
              <ChevronLeft size={16} strokeWidth={2.2} />
            </button>

            <button className="btn btn-secondary btn-icon" title={isPlaying ? t("dictation.pauseTitle") : t("dictation.playTitle")} onClick={onPlayPause}>
              {isPlaying ? (
                <Pause size={15} fill="currentColor" />
              ) : (
                <Play size={15} fill="currentColor" style={{ marginLeft: "2px" }} />
              )}
            </button>

            <button className="btn btn-secondary btn-icon" title={t("dictation.replayTitle")} onClick={onReplay}>
              <RotateCcw size={15} strokeWidth={2.2} />
            </button>

            <button
              className="btn btn-secondary btn-icon"
              title={isLastChallenge ? (isCompleted ? t("dictation.nextCompleteTitle") : t("dictation.nextEndTitle")) : t("dictation.nextTitle")}
              onClick={isLastChallenge ? (isCompleted ? (onCompleteLesson || onNextChallenge) : undefined) : onNext}
              disabled={isLastChallenge && !isCompleted}
            >
              <ChevronRight size={16} strokeWidth={2.2} />
            </button>
          </div>

          <button className="btn btn-secondary btn-with-icon btn-drawer-toggle" title={t("dictation.drawerTitle")} onClick={onOpenDrawer}>
            <ListFilter size={15} strokeWidth={2} />
            <span className="btn-label-desktop">{t("dictation.drawerDesktop")}</span>
            <span className="btn-label-mobile">{t("dictation.drawerMobile")}</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar-container">
        <div className="progress-bar-fill" style={{ width: `${progressPercent}%` }}></div>
      </div>

      {/* Live Diff / Masked Card */}
      <div className="masked-card">
        <MaskedPreview
          maskedWords={maskedEvaluation.words}
          hasInput={Boolean(localInput)}
          placeholder={t("dictation.promptPlaceholder")}
        />
      </div>

      {/* Textarea Input */}
      <div className="input-wrapper">
        <textarea
          id="dictation-input"
          className="dictation-input"
          rows={3}
          placeholder={t("dictation.inputPlaceholder")}
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          value={localInput}
          onChange={handleInputChange}
          onKeyDown={handleInputKeyDown}
        />
        <button
          type="button"
          className={`mic-btn ${isListening ? "listening" : ""}`}
          title={isListening ? t("dictation.micActiveTitle") : t("dictation.micIdleTitle")}
          aria-label={isListening ? t("dictation.micDisableAria") : t("dictation.micEnableAria")}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (onToggleMic) {
              onToggleMic(localInput);
            }
          }}
        >
          {isListening ? (
            <MicOff size={18} strokeWidth={2.2} className="mic-icon-active" />
          ) : (
            <Mic size={18} strokeWidth={2.2} />
          )}
        </button>
        {isListening && (
          <div className="mic-listening-pill" title={t("dictation.micListeningTitle")}>
            <span className="mic-listening-dot"></span>
            <span>{t("dictation.micListeningLabel")}</span>
          </div>
        )}
      </div>

      {/* Action Buttons Toolbar */}
      <div className="dictation-actions">
        <button
          className="btn btn-secondary btn-with-icon"
          title={t("dictation.checkTitle")}
          onClick={() => onCheck && onCheck(localInput)}
        >
          <Check size={15} strokeWidth={2.5} />
          <span>{t("dictation.checkBtn")} <span className="btn-shortcut-hint">(Enter)</span></span>
        </button>

        <button className="btn btn-secondary btn-with-icon" title={t("dictation.skipTitle")} onClick={onSkip}>
          <SkipForward size={15} strokeWidth={2.2} />
          <span>{t("dictation.skipBtn")} <span className="btn-shortcut-hint">(Esc)</span></span>
        </button>

        <button className="btn btn-secondary btn-with-icon" title={t("dictation.replayTitle")} onClick={onReplay}>
          <RotateCcw size={15} strokeWidth={2.2} />
          <span>{t("dictation.replayBtn")} <span className="btn-shortcut-hint">(Ctrl)</span></span>
        </button>

        <button className="btn btn-secondary btn-with-icon" title={t("dictation.speakTitle")} onClick={onSpeakSentence}>
          <Volume2 size={15} strokeWidth={2} />
          <span>{t("dictation.speakBtn")} <span className="btn-shortcut-hint">(Space)</span></span>
        </button>

        <button className="btn btn-secondary btn-with-icon" title={t("dictation.hintLetterTitle")} onClick={handleTriggerHintLetter}>
          <KeyRound size={15} strokeWidth={2} />
          <span>{t("dictation.hintLetterBtn")} <span className="btn-shortcut-hint">(`)</span></span>
        </button>

        <button className="btn btn-secondary btn-with-icon" title={t("dictation.hintWordTitle")} onClick={handleTriggerHintWord}>
          <Lightbulb size={15} strokeWidth={2} />
          <span>{t("dictation.hintWordBtn")} <span className="btn-shortcut-hint">(Tab)</span></span>
        </button>
      </div>

      {/* Sentence Completion Card */}
      {isCompleted && (
        <div className="completion-card active">
          <div className="original-sentence">
            <HighlightedVocabSentence
              text={currentChallenge?.text}
              contextSentence={currentChallenge?.text}
              contextTranslation={currentChallenge?.translation || dynamicTranslation}
              videoId={videoId || currentChallenge?.video_id || ""}
              timestamp={currentChallenge?.time_start || 0}
              sourceLang={sourceLang}
              targetLang={targetLang}
            />
          </div>
          {(currentChallenge?.translation || dynamicTranslation) && (
            <div className="translation-sentence">{currentChallenge?.translation || dynamicTranslation}</div>
          )}
          <div className="vocab-save-hint-card" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Lightbulb size={15} color="var(--primary, #6366f1)" style={{ flexShrink: 0 }} />
            <span>{t("dictation.vocabHint")}</span>
          </div>
          <div style={{ marginTop: "10px", display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
            {isLastChallenge ? (
              <button
                className="btn btn-primary btn-with-icon"
                style={{
                  padding: "8px 22px",
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  border: "none",
                  color: "#ffffff",
                  fontWeight: 600,
                  borderRadius: "10px",
                  boxShadow: "0 4px 14px rgba(16, 185, 129, 0.4)",
                  cursor: "pointer",
                }}
                onClick={onCompleteLesson || onNextChallenge}
                title={t("dictation.completeLessonTitle")}
              >
                <Trophy size={17} strokeWidth={2.4} style={{ color: "#fef08a" }} />
                <span>{t("dictation.completeLessonBtn")}</span>
                <kbd style={{ fontSize: "0.72rem", opacity: 0.9, padding: "1px 6px", background: "rgba(255,255,255,0.25)", borderRadius: "4px", marginLeft: "6px" }}>Enter</kbd>
              </button>
            ) : (
              <button
                className="btn btn-primary btn-with-icon"
                style={{ padding: "7px 18px" }}
                onClick={onNextChallenge}
                title={t("dictation.nextChallengeTitle")}
              >
                <span>{t("dictation.nextChallengeBtn")}</span>
                <ArrowRight size={16} strokeWidth={2.2} />
                <kbd style={{ fontSize: "0.72rem", opacity: 0.85, padding: "1px 6px", background: "rgba(255,255,255,0.25)", borderRadius: "4px", marginLeft: "4px" }}>Enter</kbd>
              </button>
            )}
            <button className="btn btn-secondary btn-with-icon" style={{ padding: "7px 14px", fontSize: "0.85rem" }} onClick={onRetryChallenge}>
              <RotateCcw size={14} strokeWidth={2} />
              <span>{t("dictation.retryChallengeBtn")}</span>
            </button>
          </div>
        </div>
      )}
    </section>
  );
});


