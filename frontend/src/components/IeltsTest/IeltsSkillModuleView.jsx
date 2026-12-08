import React from "react";
import { IeltsListeningModule } from "./IeltsListeningModule.jsx";
import { IeltsReadingModule } from "./IeltsReadingModule.jsx";
import { IeltsWritingModule } from "./IeltsWritingModule.jsx";
import { IeltsSpeakingModule } from "./IeltsSpeakingModule.jsx";
import { getSpeakingNotesKey, isFullExamMode } from "../../utils/ieltsSkillModeUtils.js";

/**
 * Renders the module of the active IELTS skill. `storageId` namespaces saved work per
 * exam mode, so the full exam and single-skill practice never share essays or notes.
 */
export const IeltsSkillModuleView = ({
  testData,
  testId,
  skillMode = "full",
  storageId,
  resetKey = 0,
  activeSkill,
  user = null,
  token = null,
  isReviewMode = false,
  isCurrentSkillLocked = false,
  listeningAnswers,
  onListeningAnswerChange,
  listeningEval,
  readingAnswers,
  onReadingAnswerChange,
  readingEval
}) => {
  if (!testData) return null;
  const isReview = isReviewMode || isCurrentSkillLocked;
  const isFull = isFullExamMode(skillMode);
  const keySuffix = `${storageId || testId}_${resetKey}`;

  return (
    <>
      {activeSkill === "listening" && (
        <IeltsListeningModule
          key={`listening_${keySuffix}`}
          listeningData={testData.skills.listening}
          answers={listeningAnswers}
          onAnswerChange={onListeningAnswerChange}
          evaluation={listeningEval}
          isReview={isReview}
        />
      )}
      {activeSkill === "reading" && (
        <IeltsReadingModule
          key={`reading_${keySuffix}`}
          readingData={testData.skills.reading}
          answers={readingAnswers}
          onAnswerChange={onReadingAnswerChange}
          evaluation={readingEval}
          isReview={isReview}
        />
      )}
      {activeSkill === "writing" && (
        <IeltsWritingModule
          key={`writing_${keySuffix}`}
          writingData={testData.skills.writing}
          user={user}
          token={token}
          isLocked={isCurrentSkillLocked}
          isReview={isReview}
          storageId={isFull ? null : storageId}
        />
      )}
      {activeSkill === "speaking" && (
        <IeltsSpeakingModule
          key={`speaking_${keySuffix}`}
          speakingData={testData.skills.speaking}
          user={user}
          isLocked={isCurrentSkillLocked && !isReviewMode}
          isReview={isReview}
          notesStorageKey={getSpeakingNotesKey(testId, skillMode)}
        />
      )}
    </>
  );
};
