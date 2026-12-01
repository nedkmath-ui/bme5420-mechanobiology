import React from "react";
import { COMPONENTS, ComponentId } from "../../data/focalAdhesion";
import { MasteryMetrics, SessionProgress } from "../../state/sessionStore";
import { RobotMascot } from "../animations/RobotMascot";

interface MasteryModalProps {
  metrics: MasteryMetrics;
  progress: SessionProgress;
  showLayerHints: boolean;
  onClose: () => void;
  onReviewComponent: (id: ComponentId) => void;
  onReset: () => void;
}

export const MasteryModal: React.FC<MasteryModalProps> = ({
  metrics,
  progress,
  showLayerHints,
  onClose,
  onReviewComponent,
  onReset,
}) => {
  const hasActivity = metrics.placedCount > 0 || metrics.quizzedCount > 0;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mastery-modal-title"
    >
      <div className="workshop-modal mastery-modal">
        <div className="modal-plaque">
          <div className="modal-plaque-left">
            <RobotMascot
              mood={metrics.isKnowledgeable ? "celebrate" : "happy"}
              size={64}
            />
            <div>
              <span className="modal-kicker">YOUR RESULTS</span>
              <h2 id="mastery-modal-title" className="modal-title">
                {metrics.isComplete
                  ? metrics.isKnowledgeable
                    ? "Master Builder!"
                    : "Great Build — Keep Practicing!"
                  : "Your Progress"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            className="workshop-btn btn-subtle"
            onClick={onClose}
            aria-label="Close results"
          >
            ✕
          </button>
        </div>

        {/* Key Progress Stats */}
        <div className="mastery-stats-grid">
          <div className="stat-tile">
            <span className="stat-value">
              {metrics.placedCount} / {metrics.totalComponents}
            </span>
            <span className="stat-label">Proteins Placed</span>
          </div>
          <div className="stat-tile">
            <span className="stat-value">
              {metrics.quizzedCount} / {metrics.totalComponents}
            </span>
            <span className="stat-label">Quizzes Done</span>
          </div>
          <div className="stat-tile">
            <span className="stat-value">
              {metrics.answeredChecks > 0
                ? `${metrics.firstTryCorrectCount} / ${metrics.answeredChecks} (${metrics.accuracyPercent}%)`
                : "—"}
            </span>
            <span className="stat-label">First-Try Score</span>
          </div>
          <div className="stat-tile">
            <span className="stat-value">
              {metrics.isComplete
                ? metrics.isKnowledgeable
                  ? "Mastered!"
                  : "Keep Practicing"
                : "In Progress"}
            </span>
            <span className="stat-label">
              {metrics.isComplete && metrics.isKnowledgeable
                ? "80%+ Goal Reached"
                : "Goal: 80%+ First-Try"}
            </span>
          </div>
        </div>

        {/* Per-Protein Recap */}
        <div className="mastery-list">
          {COMPONENTS.map((comp) => {
            const qp = progress.quizProgress[comp.id];
            const solved = qp.roleSolved && qp.mcqSolved;
            const firstTryBoth =
              qp.roleCorrectFirstTry === true && qp.mcqCorrectFirstTry === true;
            return (
              <div key={comp.id} className="mastery-row">
                <div className="mastery-row-main">
                  <div className="modal-kicker-row">
                    <strong>{comp.name}</strong>
                    {showLayerHints && comp.mechanosensitive && (
                      <span className="part-status-pill pill-mechano">
                        Mechanosensitive
                      </span>
                    )}
                  </div>
                  <p>{comp.roleSummary}</p>
                </div>
                <div className="mastery-row-actions">
                  <span
                    className={`part-status-pill ${
                      firstTryBoth
                        ? "pill-mastered"
                        : solved
                          ? "pill-start"
                          : "pill-quiz-pending"
                    }`}
                  >
                    {firstTryBoth
                      ? "★ First Try!"
                      : solved
                        ? "✓ Done"
                        : "To Do"}
                  </span>
                  <button
                    type="button"
                    className="workshop-btn btn-subtle btn-compact"
                    onClick={() => onReviewComponent(comp.id)}
                  >
                    Review
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="modal-footer">
          <span className="modal-footer-note">
            {hasActivity ? "✓ Progress saved" : ""}
          </span>
          <div className="modal-footer-actions">
            <button
              type="button"
              className="workshop-btn btn-danger"
              onClick={onReset}
            >
              Reset
            </button>
            <button
              type="button"
              className="workshop-btn btn-primary"
              onClick={onClose}
            >
              Back to Diagram
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
