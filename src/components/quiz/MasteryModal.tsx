import React from "react";
import {
  COMPONENTS,
  ComponentId,
  LAYERS,
  ProteinRole,
  QUIZ_BY_ID,
} from "../../data/focalAdhesion";
import { MasteryMetrics, SessionProgress } from "../../state/sessionStore";
import { RobotMascot } from "../animations/RobotMascot";

const ROLE_LABELS: Record<ProteinRole, string> = {
  structural: "Structural",
  signaling: "Signaling",
  both: "Both",
};

// Display top-to-bottom matching the cell diagram (Actin -> Force -> Integrin)
const PRINT_LAYER_ORDER = [
  "actin-regulatory",
  "force-transduction",
  "integrin-signaling",
] as const;

interface MasteryModalProps {
  metrics: MasteryMetrics;
  progress: SessionProgress;
  showLayerHints: boolean;
  missedComponentIds: ComponentId[];
  resetArmed: boolean;
  onClose: () => void;
  onReviewComponent: (id: ComponentId) => void;
  onRetryMissed: () => void;
  onReset: () => void;
}

export const MasteryModal: React.FC<MasteryModalProps> = ({
  metrics,
  progress,
  showLayerHints,
  missedComponentIds,
  resetArmed,
  onClose,
  onReviewComponent,
  onRetryMissed,
  onReset,
}) => {
  const hasActivity = metrics.placedCount > 0 || metrics.quizzedCount > 0;

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const orderedLayers = PRINT_LAYER_ORDER.map((layerId) =>
    LAYERS.find((l) => l.id === layerId)
  ).filter((l): l is (typeof LAYERS)[number] => Boolean(l));

  return (
    <>
      <div
        className="modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mastery-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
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

          {/* Per-Protein Recap with Role Badges */}
          <div className="mastery-list">
            {COMPONENTS.map((comp) => {
              const isPlaced = progress.placedIds.includes(comp.id);
              const qp = progress.quizProgress[comp.id];
              const solved = qp.roleSolved && qp.mcqSolved;
              const firstTryBoth =
                qp.roleCorrectFirstTry === true &&
                qp.mcqCorrectFirstTry === true;
              const role = QUIZ_BY_ID[comp.id].roleQuestion.correctRole;
              return (
                <div key={comp.id} className="mastery-row">
                  <div className="mastery-row-main">
                    <div className="modal-kicker-row">
                      <strong>{comp.name}</strong>
                      <span
                        className={`part-status-pill pill-role-${role}`}
                      >
                        {ROLE_LABELS[role]}
                      </span>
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
                          : solved && qp.rechecked
                            ? "pill-rechecked"
                            : solved
                              ? "pill-start"
                              : "pill-quiz-pending"
                      }`}
                    >
                      {firstTryBoth
                        ? "★ First Try!"
                        : solved && qp.rechecked
                          ? "✓ Re-checked"
                          : solved
                            ? "✓ Done"
                            : "To Do"}
                    </span>
                    <button
                      type="button"
                      className="workshop-btn btn-subtle btn-compact"
                      disabled={!isPlaced}
                      title={
                        isPlaced
                          ? `Review ${comp.name} quiz`
                          : `Place ${comp.name} on the diagram first`
                      }
                      onClick={() => onReviewComponent(comp.id)}
                    >
                      {isPlaced ? "Review" : "Place First"}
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
              {missedComponentIds.length > 0 && (
                <button
                  type="button"
                  className="workshop-btn btn-toggle-on"
                  onClick={onRetryMissed}
                >
                  Retry Missed ({missedComponentIds.length})
                </button>
              )}
              <button
                type="button"
                className="workshop-btn btn-subtle"
                onClick={() => window.print()}
              >
                Print Study Sheet
              </button>
              <button
                type="button"
                className={`workshop-btn btn-danger ${
                  resetArmed ? "btn-danger-armed" : ""
                }`}
                onClick={onReset}
              >
                {resetArmed ? "Confirm Reset?" : "Reset"}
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

      {/* Print-Only 1-Page Study Sheet Grouped by Focal Adhesion Layer */}
      <section className="print-study-sheet" aria-hidden="true">
        <header className="print-sheet-header">
          <div>
            <h1>Focal Factory — BME 5420 Study Sheet</h1>
            <p className="print-sheet-subtitle">
              Focal Adhesion Architecture, Roles &amp; Mechanotransduction Summary
            </p>
          </div>
          <div className="print-sheet-score">
            <strong>
              Built: {metrics.placedCount}/{metrics.totalComponents} · Checked:{" "}
              {metrics.quizzedCount}/{metrics.totalComponents}
            </strong>
            <span>
              First-Try Score:{" "}
              {metrics.answeredChecks > 0
                ? `${metrics.firstTryCorrectCount}/${metrics.answeredChecks} (${metrics.accuracyPercent}%)`
                : "Not yet scored"}
            </span>
          </div>
        </header>

        {orderedLayers.map((layer) => {
          const layerComps = COMPONENTS.filter((c) => c.layer === layer.id);
          return (
            <div key={layer.id} className="print-layer-section">
              <div className="print-layer-head">
                <h2>{layer.label}</h2>
                <p>{layer.description}</p>
              </div>
              <div className="print-protein-list">
                {layerComps.map((comp) => {
                  const role = QUIZ_BY_ID[comp.id].roleQuestion.correctRole;
                  const qp = progress.quizProgress[comp.id];
                  const solved = qp.roleSolved && qp.mcqSolved;
                  const firstTryBoth =
                    qp.roleCorrectFirstTry === true &&
                    qp.mcqCorrectFirstTry === true;
                  const statusText = firstTryBoth
                    ? "First Try"
                    : solved && qp.rechecked
                      ? "Re-checked"
                      : solved
                        ? "Completed"
                        : "In Progress";
                  return (
                    <div key={comp.id} className="print-protein-row">
                      <div className="print-protein-top">
                        <strong>{comp.name}</strong>
                        <span className="print-badge">
                          Role: {ROLE_LABELS[role]}
                        </span>
                        {comp.mechanosensitive && (
                          <span className="print-badge">Mechanosensitive</span>
                        )}
                        <span className="print-status">{statusText}</span>
                      </div>
                      <p className="print-protein-summary">
                        {comp.roleSummary}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </section>
    </>
  );
};
