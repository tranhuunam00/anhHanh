import React, { useState, useEffect, useMemo, useCallback } from "react";
import { IELTS_TESTS, getDefaultIeltsTest } from "../data/ielts/index.js";
import { IeltsSkillModuleView } from "../components/IeltsTest/IeltsSkillModuleView.jsx";
import { IeltsResultModal } from "../components/IeltsTest/IeltsResultModal.jsx";
import { IeltsFinalReportModal } from "../components/IeltsTest/IeltsFinalReportModal.jsx";
import { IeltsAuthGate } from "../components/IeltsTest/IeltsAuthGate.jsx";
import { IeltsStartConfirmModal } from "../components/IeltsTest/IeltsStartConfirmModal.jsx";
import { IeltsTopHeader } from "../components/IeltsTest/IeltsTopHeader.jsx";
import { IeltsReviewBanner } from "../components/IeltsTest/IeltsReviewBanner.jsx";
import { IeltsTestPicker } from "../components/IeltsTest/IeltsTestPicker.jsx";
import {
  gradeListeningTest,
  gradeReadingTest,
  saveIeltsSubmission,
  getIeltsSubmission
} from "../utils/ieltsScoring.js";
import {
  getExamSessionState,
  activateSkillTimer,
  getSkillRemainingSeconds,
  completeAndLockSkill,
  isSkillCompletedAndLocked,
  resetExamSessionState
} from "../utils/ieltsExamTimer.js";
import {
  getSkillsForMode,
  getModeStorageId,
  getNextSkillInMode,
  getFirstIncompleteSkillInMode,
  resetSkillInSession,
  clearSkillModeArtifacts,
  loadSavedSkillMode,
  saveSkillMode
} from "../utils/ieltsSkillModeUtils.js";
import "../styles/ieltsTest.css";

/**
 * IELTS Real Test Practice Page
 * Features sequential per-skill progression: Listening -> Reading -> Writing -> Speaking,
 * or a single-skill mode (only one of the 4 skills, no Overall band).
 * Per-skill submission, browser localStorage persistence, and auto-submission on timeout.
 * Prevents returning to completed skills during exam mode.
 */
export const IeltsTestPage = ({
  isActive = true,
  user = null,
  token = null,
  onOpenAuth,
  showToast = null
}) => {
  // Test selection (Defaults to Cambridge 21 Test 2)
  const [selectedTestId, setSelectedTestId] = useState(() => getDefaultIeltsTest().id);
  const currentTestMeta = useMemo(() => {
    return IELTS_TESTS.find((t) => t.id === selectedTestId) || getDefaultIeltsTest();
  }, [selectedTestId]);
  const testData = currentTestMeta.data;

  // Exam mode: "full" (all 4 skills, default) or a single skill. Saved work is namespaced per mode.
  const [skillMode, setSkillMode] = useState(() => loadSavedSkillMode(getDefaultIeltsTest().id));
  const storageId = getModeStorageId(selectedTestId, skillMode);

  // Active skill: 'listening' | 'reading' | 'writing' | 'speaking'
  const [activeSkill, setActiveSkill] = useState("listening");

  // Exam session persistence (Countdown, status per skill)
  const [examSession, setExamSession] = useState(() => getExamSessionState(storageId));
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  // "picker": card list of tests (landing); "exam": taking the chosen test
  const [view, setView] = useState("picker");
  const [pickerRefreshKey, setPickerRefreshKey] = useState(0);
  const [, setTimerTick] = useState(0);

  // Answers state for Listening & Reading: { [questionNumber]: answerValue }
  const [listeningAnswers, setListeningAnswers] = useState({});
  const [readingAnswers, setReadingAnswers] = useState({});

  // Evaluation states
  const [listeningEval, setListeningEval] = useState(null);
  const [readingEval, setReadingEval] = useState(null);
  const [isReviewMode, setIsReviewMode] = useState(false);

  // Result & Final modals
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalData, setModalData] = useState({ skill: "listening", rawScore: 0, bandScore: 1.0 });
  const [isFinalReportOpen, setIsFinalReportOpen] = useState(false);

  // Force re-mount key for child components on exam reset
  const [examResetKey, setExamResetKey] = useState(0);

  // Load saved answers & session on test or mode change
  useEffect(() => {
    const sess = getExamSessionState(storageId);
    setExamSession(sess);

    const savedL = getIeltsSubmission(storageId, "listening");
    if (savedL?.answers) {
      setListeningAnswers(savedL.answers);
      setListeningEval(savedL.evalMap || null);
    } else {
      setListeningAnswers({});
      setListeningEval(null);
    }
    const savedR = getIeltsSubmission(storageId, "reading");
    if (savedR?.answers) {
      setReadingAnswers(savedR.answers);
      setReadingEval(savedR.evalMap || null);
    } else {
      setReadingAnswers({});
      setReadingEval(null);
    }

    setActiveSkill(getFirstIncompleteSkillInMode(sess, skillMode));
  }, [storageId, skillMode]);

  // Activate timer for current skill when session is confirmed or uncompleted
  useEffect(() => {
    if (isConfirmOpen || view !== "exam") return;
    if (!isSkillCompletedAndLocked(examSession, activeSkill)) {
      if (examSession.skills[activeSkill]?.status !== "in_progress") {
        const next = activateSkillTimer(examSession, activeSkill);
        setExamSession(next);
      }
    }
  }, [activeSkill, examSession, isConfirmOpen, view]);

  const remainingSeconds = getSkillRemainingSeconds(examSession, activeSkill);
  const isCurrentSkillLocked = isSkillCompletedAndLocked(examSession, activeSkill);

  const handleListeningAnswerChange = (qNum, val) => {
    if (isCurrentSkillLocked) return;
    setListeningAnswers((prev) => {
      const next = { ...prev, [qNum]: val };
      saveIeltsSubmission(storageId, "listening", { answers: next });
      return next;
    });
  };

  const handleReadingAnswerChange = (qNum, val) => {
    if (isCurrentSkillLocked) return;
    setReadingAnswers((prev) => {
      const next = { ...prev, [qNum]: val };
      saveIeltsSubmission(storageId, "reading", { answers: next });
      return next;
    });
  };

  // Grade Listening & immediately advance to Reading with timer active
  const gradeListening = useCallback(() => {
    if (!testData?.skills?.listening) return;
    const { correctCount, bandScore, evalMap } = gradeListeningTest(
      testData.skills.listening,
      listeningAnswers
    );

    setListeningEval(evalMap);
    saveIeltsSubmission(storageId, "listening", {
      answers: listeningAnswers,
      evalMap,
      rawScore: correctCount,
      bandScore
    });

    const lockedSession = completeAndLockSkill(examSession, "listening", {
      rawScore: correctCount,
      bandScore
    });
    const nextSkill = getNextSkillInMode(skillMode, "listening");
    const nextSession = nextSkill ? activateSkillTimer(lockedSession, nextSkill) : lockedSession;
    setExamSession(nextSession);
    if (nextSkill) {
      setActiveSkill(nextSkill);
    }
    setIsReviewMode(false);
    setModalData({ skill: "listening", rawScore: correctCount, bandScore });
    setIsModalOpen(true);
  }, [testData, listeningAnswers, storageId, examSession, skillMode]);

  // Grade Reading & immediately advance to Writing with timer active
  const gradeReading = useCallback(() => {
    if (!testData?.skills?.reading) return;
    const { correctCount, bandScore, evalMap } = gradeReadingTest(
      testData.skills.reading,
      readingAnswers
    );

    setReadingEval(evalMap);
    saveIeltsSubmission(storageId, "reading", {
      answers: readingAnswers,
      evalMap,
      rawScore: correctCount,
      bandScore
    });

    const lockedSession = completeAndLockSkill(examSession, "reading", {
      rawScore: correctCount,
      bandScore
    });
    const nextSkill = getNextSkillInMode(skillMode, "reading");
    const nextSession = nextSkill ? activateSkillTimer(lockedSession, nextSkill) : lockedSession;
    setExamSession(nextSession);
    if (nextSkill) {
      setActiveSkill(nextSkill);
    }
    setIsReviewMode(false);
    setModalData({ skill: "reading", rawScore: correctCount, bandScore });
    setIsModalOpen(true);
  }, [testData, readingAnswers, storageId, examSession, skillMode]);

  // Submit current skill and advance in order: Listening -> Reading -> Writing -> Speaking
  const handleSubmitSkill = useCallback(() => {
    if (activeSkill === "listening") {
      gradeListening();
    } else if (activeSkill === "reading") {
      gradeReading();
    } else if (activeSkill === "writing" || activeSkill === "speaking") {
      const lockedSession = completeAndLockSkill(examSession, activeSkill, {
        submitted: true,
        savedAt: new Date().toISOString()
      });
      const nextSkill = getNextSkillInMode(skillMode, activeSkill);
      const nextSession = nextSkill ? activateSkillTimer(lockedSession, nextSkill) : lockedSession;
      setExamSession(nextSession);
      setIsReviewMode(false);
      if (nextSkill) {
        setActiveSkill(nextSkill);
      } else {
        setIsFinalReportOpen(true);
      }
    }
  }, [activeSkill, gradeListening, gradeReading, examSession, skillMode]);

  // 1-second countdown interval
  useEffect(() => {
    if (!isActive) return;
    const interval = setInterval(() => {
      setTimerTick((t) => t + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isActive]);

  // Auto-submit on timeout
  useEffect(() => {
    if (
      view === "exam" &&
      examSession.skills?.[activeSkill]?.status === "in_progress" &&
      remainingSeconds <= 0
    ) {
      handleSubmitSkill();
    }
  }, [remainingSeconds, activeSkill, examSession, handleSubmitSkill, view]);

  const clearSkillAnswers = (skill) => {
    if (!skill || skill === "listening") { setListeningAnswers({}); setListeningEval(null); }
    if (!skill || skill === "reading") { setReadingAnswers({}); setReadingEval(null); }
  };

  // Picking a test (card list or header dropdown) opens the mode picker / start modal
  const handlePickTest = (id) => {
    setSelectedTestId(id);
    setSkillMode(loadSavedSkillMode(id));
    setIsReviewMode(false);
    setIsModalOpen(false);
    setIsFinalReportOpen(false);
    setView("exam");
    setIsConfirmOpen(true);
  };

  const handleBackToList = () => {
    setIsConfirmOpen(false);
    setIsModalOpen(false);
    setIsFinalReportOpen(false);
    setIsReviewMode(false);
    setPickerRefreshKey((k) => k + 1);
    setView("picker");
  };

  const handleChangeSkillMode = (mode) => {
    setSkillMode(saveSkillMode(selectedTestId, mode));
    setIsReviewMode(false);
  };

  const handleStartExamConfirm = () => {
    let sess = examSession;
    if (sess.skills?.[activeSkill]?.status === "completed") {
      clearSkillModeArtifacts(selectedTestId, skillMode, activeSkill);
      clearSkillAnswers(activeSkill);
      sess = resetSkillInSession(sess, activeSkill);
    }
    const activated = activateSkillTimer(sess, activeSkill);
    setExamSession(activated);
    setIsReviewMode(false);
    setIsConfirmOpen(false);
    setExamResetKey((k) => k + 1);
  };

  const handleResetExam = () => {
    const firstSkill = getSkillsForMode(skillMode)[0];
    clearSkillModeArtifacts(selectedTestId, skillMode);
    const activated = activateSkillTimer(resetExamSessionState(storageId), firstSkill);
    setExamSession(activated);
    clearSkillAnswers(null);
    setIsReviewMode(false);
    setIsModalOpen(false);
    setIsFinalReportOpen(false);
    setIsConfirmOpen(false);
    setActiveSkill(firstSkill);
    setModalData({ skill: firstSkill, rawScore: 0, bandScore: 1.0 });
    setExamResetKey((k) => k + 1);
  };

  const handleRetakeSkill = (skillToRetake) => {
    const targetSkill = skillToRetake || activeSkill;
    clearSkillModeArtifacts(selectedTestId, skillMode, targetSkill);
    clearSkillAnswers(targetSkill);
    const activated = activateSkillTimer(resetSkillInSession(examSession, targetSkill), targetSkill);
    setExamSession(activated);
    setActiveSkill(targetSkill);
    setIsReviewMode(false);
    setIsModalOpen(false);
    setIsFinalReportOpen(false);
    setIsConfirmOpen(false);
    setExamResetKey((k) => k + 1);
  };

  const nextSkillForModal = useMemo(() => {
    return getNextSkillInMode(skillMode, modalData.skill);
  }, [modalData.skill, skillMode]);

  const handleGoToNextSkill = () => {
    const nextSkill = nextSkillForModal || getNextSkillInMode(skillMode, activeSkill);
    if (nextSkill) {
      setActiveSkill(nextSkill);
      const nextActivated = activateSkillTimer(examSession, nextSkill);
      setExamSession(nextActivated);
      setIsReviewMode(false);
    }
    setIsModalOpen(false);
  };

  const handleReviewFromFinalReport = () => {
    setIsReviewMode(true);
    setIsFinalReportOpen(false);
    setActiveSkill(getSkillsForMode(skillMode)[0]);
  };

  if (!user) {
    return <IeltsAuthGate onOpenAuth={onOpenAuth} />;
  }

  if (view === "picker") {
    return (
      <div className="ielts-test-page-container">
        <IeltsTestPicker tests={IELTS_TESTS} onPickTest={handlePickTest} refreshKey={pickerRefreshKey} />
      </div>
    );
  }

  return (
    <div className="ielts-test-page-container">
      {/* Top Header */}
      <IeltsTopHeader
        selectedTestId={selectedTestId}
        onSelectTest={handlePickTest}
        onBackToList={handleBackToList}
        onOpenInfo={() => setIsConfirmOpen(true)}
        activeSkill={activeSkill}
        onSelectSkill={(sk) => {
          setActiveSkill(sk);
          if (!isSkillCompletedAndLocked(examSession, sk)) {
            setIsReviewMode(false);
            const activated = activateSkillTimer(examSession, sk);
            setExamSession(activated);
          }
        }}
        examSession={examSession}
        isReviewMode={isReviewMode}
        remainingSeconds={remainingSeconds}
        isCurrentSkillLocked={isCurrentSkillLocked}
        onSubmitSkill={handleSubmitSkill}
        onOpenModal={() => setIsModalOpen(true)}
        onOpenFinalReport={() => setIsFinalReportOpen(true)}
        skillMode={skillMode}
      />

      {/* Locked Skill Warning or Review Mode Banner with Copy All button */}
      <IeltsReviewBanner
        isReviewMode={isReviewMode}
        isCurrentSkillLocked={isCurrentSkillLocked}
        activeSkill={activeSkill}
        currentTestMeta={currentTestMeta}
        testData={testData}
        readingAnswers={readingAnswers}
        readingEval={readingEval}
        listeningAnswers={listeningAnswers}
        listeningEval={listeningEval}
        showToast={showToast}
      />

      {/* Main Skill Module View */}
      <main className="ielts-test-content-area" key={`exam_body_${examResetKey}`}>
        <IeltsSkillModuleView
          testData={testData}
          testId={selectedTestId}
          skillMode={skillMode}
          storageId={storageId}
          resetKey={examResetKey}
          activeSkill={activeSkill}
          user={user}
          token={token}
          isReviewMode={isReviewMode}
          isCurrentSkillLocked={isCurrentSkillLocked}
          listeningAnswers={listeningAnswers}
          onListeningAnswerChange={handleListeningAnswerChange}
          listeningEval={listeningEval}
          readingAnswers={readingAnswers}
          onReadingAnswerChange={handleReadingAnswerChange}
          readingEval={readingEval}
        />
      </main>

      {/* Start Exam Confirmation Modal */}
      <IeltsStartConfirmModal
        isOpen={isConfirmOpen}
        testTitle={currentTestMeta.title}
        session={examSession}
        onStartExam={handleStartExamConfirm}
        onResumeExam={() => setIsConfirmOpen(false)}
        onResetExam={handleResetExam}
        skillMode={skillMode}
        onChangeSkillMode={handleChangeSkillMode}
        onClose={() => {
          if (!examSession.isConfirmed) {
            handleBackToList();
          } else {
            setIsConfirmOpen(false);
          }
        }}
      />

      {/* Skill Result Modal */}
      <IeltsResultModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        skill={modalData.skill}
        rawScore={modalData.rawScore}
        bandScore={modalData.bandScore}
        totalQuestions={40}
        nextSkill={nextSkillForModal}
        onReviewAnswers={() => {
          setIsReviewMode(true);
          setIsModalOpen(false);
        }}
        onRetakeTest={() => handleRetakeSkill(modalData.skill)}
        onGoToNextSkill={handleGoToNextSkill}
      />

      {/* Final Overall Exam Completion Report Modal */}
      <IeltsFinalReportModal
        isOpen={isFinalReportOpen}
        onClose={() => setIsFinalReportOpen(false)}
        testTitle={currentTestMeta.title}
        session={examSession}
        skillMode={skillMode}
        onReviewAnswers={handleReviewFromFinalReport}
        onResetExam={handleResetExam}
      />
    </div>
  );
};
