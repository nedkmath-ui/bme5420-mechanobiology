import React from "react";
import {
  COMPONENT_BY_ID,
  ComponentId,
  OptionId,
  ProteinRole,
  QUIZ_BY_ID,
  SLOT_GEOMETRY,
} from "../../data/focalAdhesion";
import { ComponentQuizProgress } from "../../state/sessionStore";
import { ProteinArt } from "../animations/ProteinArt";
import { RobotMascot, RobotMood } from "../animations/RobotMascot";

interface QuizModalProps {
  componentId: ComponentId;
  progress: ComponentQuizProgress;
  allComplete: boolean;
  showLayerHints: boolean;
  retryRemainingCount?: number;
  onNextRetry?: () => void;
  onAnswerRole: (componentId: ComponentId, chosen: ProteinRole) => boolean;
  onAnswerMcq: (componentId: ComponentId, chosen: OptionId) => boolean;
  onClose: () => void;
  onOpenSummary: () => void;
}

const ROLE_OPTIONS: { id: ProteinRole; label: string }[] = [
  { id: "structural", label: "Structural" },
  { id: "signaling", label: "Signaling" },
  { id: "both", label: "Both" },
];

export const QuizModal: React.FC<QuizModalProps> = ({
  componentId,
  progress,
  allComplete,
  showLayerHints,
  retryRemainingCount = 0,
  onNextRetry,
  onAnswerRole,
  onAnswerMcq,
  onClose,
  onOpenSummary,
}) => {
  const comp = COMPONENT_BY_ID[componentId];
  const quiz = QUIZ_BY_ID[componentId];
  const slot = SLOT_GEOMETRY[componentId];

  const [wrongRoles, setWrongRoles] = React.useState<ProteinRole[]>([]);
  const [wrongOptions, setWrongOptions] = React.useState<OptionId[]>([]);
  const [roleFeedback, setRoleFeedback] = React.useState<{
    correct: boolean;
    text: string;
  } | null>(
    progress.roleSolved
      ? { correct: true, text: quiz.roleQuestion.explanation }
      : null
  );
  const [mcqFeedback, setMcqFeedback] = React.useState<{
    correct: boolean;
    text: string;
  } | null>(
    progress.mcqSolved
      ? { correct: true, text: quiz.functionQuestion.explanation }
      : null
  );

  React.useEffect(() => {
    setWrongRoles([]);
    setWrongOptions([]);
    setRoleFeedback(
      progress.roleSolved
        ? { correct: true, text: quiz.roleQuestion.explanation }
        : null
    );
    setMcqFeedback(
      progress.mcqSolved
        ? { correct: true, text: quiz.functionQuestion.explanation }
        : null
    );
  }, [componentId, progress.roleSolved, progress.mcqSolved, quiz]);

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const bothSolved = progress.roleSolved && progress.mcqSolved;

  let robotMood: RobotMood = "asking";
  if (bothSolved) {
    robotMood = "celebrate";
  } else if (
    (roleFeedback && !roleFeedback.correct) ||
    (mcqFeedback && !mcqFeedback.correct)
  ) {
    robotMood = "oops";
  } else if (roleFeedback?.correct || mcqFeedback?.correct) {
    robotMood = "happy";
  }

  const handleRolePick = (chosen: ProteinRole) => {
    if (progress.roleSolved) return;
    const isCorrect = onAnswerRole(componentId, chosen);
    if (isCorrect) {
      setRoleFeedback({
        correct: true,
        text: quiz.roleQuestion.explanation,
      });
    } else {
      setWrongRoles((prev) =>
        prev.includes(chosen) ? prev : [...prev, chosen]
      );
      setRoleFeedback({
        correct: false,
        text: `Not quite! Think about whether ${comp.name} mainly provides physical support, sends signals, or does both, and try again.`,
      });
    }
  };

  const handleMcqPick = (chosen: OptionId) => {
    if (progress.mcqSolved) return;
    const isCorrect = onAnswerMcq(componentId, chosen);
    if (isCorrect) {
      setMcqFeedback({
        correct: true,
        text: quiz.functionQuestion.explanation,
      });
    } else {
      setWrongOptions((prev) =>
        prev.includes(chosen) ? prev : [...prev, chosen]
      );
      setMcqFeedback({
        correct: false,
        text: `Not quite — give another choice a try!`,
      });
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="workshop-modal quiz-modal">
        <div className="modal-plaque">
          <div className="modal-plaque-left">
            <div
              className="modal-protein-badge"
              style={{ borderColor: slot.accentColor }}
            >
              <svg viewBox="-50 -106 100 212" className="modal-protein-svg">
                <ProteinArt id={componentId} idPrefix="modal" />
              </svg>
            </div>
            <div>
              <div className="modal-kicker-row">
                <span className="modal-kicker">QUICK CHECK</span>
                {showLayerHints && comp.mechanosensitive && (
                  <span className="part-status-pill pill-mechano">
                    Mechanosensitive Adaptor
                  </span>
                )}
              </div>
              <h2 id="quiz-modal-title" className="modal-title">
                {comp.name}
              </h2>
            </div>
          </div>

          <button
            type="button"
            className="workshop-btn btn-subtle"
            onClick={onClose}
            aria-label="Close quiz popup"
          >
            ✕
          </button>
        </div>

        {/* Robot Mascot Question Banner */}
        <div className="modal-robot-banner">
          <RobotMascot mood={robotMood} size={76} className="modal-robot-art" />
          <div className="modal-robot-speech">
            <p>{quiz.robotPrompt}</p>
          </div>
        </div>

        <div className="quiz-sections">
          {/* Question 1: Structural vs. Signaling */}
          <div className="quiz-card">
            <div className="quiz-card-header">
              <span className="quiz-step-pill">Question 1 of 2 · Role</span>
              {progress.roleSolved && (
                <span className="quiz-solved-pill">✓ Done</span>
              )}
            </div>
            <p className="quiz-question-text">{quiz.roleQuestion.prompt}</p>
            <div className="role-btn-row">
              {ROLE_OPTIONS.map((opt) => {
                const isSolvedChoice =
                  progress.roleSolved && quiz.roleQuestion.correctRole === opt.id;
                const isWrongTried = wrongRoles.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={progress.roleSolved || isWrongTried}
                    onClick={() => handleRolePick(opt.id)}
                    className={`workshop-btn role-choice-btn ${
                      isSolvedChoice
                        ? "choice-correct"
                        : isWrongTried
                          ? "choice-wrong"
                          : "choice-neutral"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            {roleFeedback && (
              <div
                className={`quiz-feedback ${
                  roleFeedback.correct ? "feedback-ok" : "feedback-retry"
                }`}
              >
                <strong>
                  {roleFeedback.correct ? "Nice! " : "Try again: "}
                </strong>
                {roleFeedback.text}
              </div>
            )}
          </div>

          {/* Question 2: Protein-Specific Function MCQ */}
          <div className="quiz-card">
            <div className="quiz-card-header">
              <span className="quiz-step-pill">
                Question 2 of 2 · Function
              </span>
              {progress.mcqSolved && (
                <span className="quiz-solved-pill">✓ Done</span>
              )}
            </div>
            <p className="quiz-question-text">{quiz.functionQuestion.prompt}</p>
            <div className="mcq-options">
              {quiz.functionQuestion.options.map((opt) => {
                const isSolvedChoice =
                  progress.mcqSolved &&
                  quiz.functionQuestion.correctOptionId === opt.id;
                const isWrongTried = wrongOptions.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={progress.mcqSolved || isWrongTried}
                    onClick={() => handleMcqPick(opt.id)}
                    className={`mcq-choice-btn ${
                      isSolvedChoice
                        ? "choice-correct"
                        : isWrongTried
                          ? "choice-wrong"
                          : ""
                    }`}
                  >
                    <span className="mcq-letter">{opt.id.toUpperCase()}</span>
                    <span className="mcq-text">{opt.text}</span>
                  </button>
                );
              })}
            </div>
            {mcqFeedback && (
              <div
                className={`quiz-feedback ${
                  mcqFeedback.correct ? "feedback-ok" : "feedback-retry"
                }`}
              >
                <strong>
                  {mcqFeedback.correct ? "Nice! " : "Try again: "}
                </strong>
                {mcqFeedback.text}
              </div>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <span className="modal-footer-note">
            {bothSolved
              ? "All set! Ready for the next piece."
              : "Answer both questions above to finish this piece."}
          </span>
          <div className="modal-footer-actions">
            {bothSolved && retryRemainingCount > 0 && onNextRetry ? (
              <button
                type="button"
                className="workshop-btn btn-primary"
                onClick={onNextRetry}
              >
                Next Missed ({retryRemainingCount}) →
              </button>
            ) : bothSolved && allComplete ? (
              <button
                type="button"
                className="workshop-btn btn-primary"
                onClick={onOpenSummary}
              >
                See Your Results ★
              </button>
            ) : (
              <button
                type="button"
                className={`workshop-btn ${
                  bothSolved ? "btn-primary" : "btn-subtle"
                }`}
                onClick={onClose}
              >
                {bothSolved ? "Keep Building →" : "Back to Diagram"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
