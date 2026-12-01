import React from "react";
import {
  COMPONENT_BY_ID,
  ComponentId,
  OptionId,
  ProteinRole,
  QUIZ_BY_ID,
} from "./data/focalAdhesion";
import {
  clearSessionProgress,
  computeMasteryMetrics,
  loadSessionProgress,
  saveSessionProgress,
  SessionProgress,
} from "./state/sessionStore";
import { FocalAdhesionStage } from "./components/puzzle-builder/FocalAdhesionStage";
import { PartsTray } from "./components/puzzle-builder/PartsTray";
import { RobotCorner } from "./components/puzzle-builder/RobotCorner";
import { RobotMood } from "./components/animations/RobotMascot";
import { QuizModal } from "./components/quiz/QuizModal";
import { MasteryModal } from "./components/quiz/MasteryModal";

export const App: React.FC = () => {
  const [progress, setProgress] = React.useState<SessionProgress>(() =>
    loadSessionProgress()
  );
  const [selectedComponentId, setSelectedComponentId] =
    React.useState<ComponentId | null>(null);
  const [draggingComponentId, setDraggingComponentId] =
    React.useState<ComponentId | null>(null);
  const [showLayerHints, setShowLayerHints] = React.useState<boolean>(false);
  const [shakingSlotId, setShakingSlotId] = React.useState<ComponentId | null>(
    null
  );
  const [recentlyPlacedId, setRecentlyPlacedId] =
    React.useState<ComponentId | null>(null);

  const [activeQuizId, setActiveQuizId] = React.useState<ComponentId | null>(
    null
  );
  const [showSummary, setShowSummary] = React.useState<boolean>(false);

  const [robotMood, setRobotMood] = React.useState<RobotMood>("idle");
  const [robotHintLabel, setRobotHintLabel] = React.useState<string>("");
  const [robotMessage, setRobotMessage] = React.useState<string>(
    "Help! I need assistance building an integrin! Drag or click a piece to get started."
  );

  React.useEffect(() => {
    saveSessionProgress(progress);
  }, [progress]);

  const metrics = React.useMemo(
    () => computeMasteryMetrics(progress),
    [progress]
  );

  const hasActivity = metrics.placedCount > 0 || metrics.quizzedCount > 0;

  const handleSelectComponent = (id: ComponentId) => {
    const next = selectedComponentId === id ? null : id;
    setSelectedComponentId(next);
    if (next) {
      const comp = COMPONENT_BY_ID[next];
      setRobotMood("asking");
      setRobotHintLabel(comp.name.toUpperCase());
      setRobotMessage(
        `Click a dotted spot on the diagram to place ${comp.name}!`
      );
    }
  };

  const handleAttemptPlace = (
    componentId: ComponentId,
    targetSlotId: ComponentId
  ) => {
    setDraggingComponentId(null);
    setSelectedComponentId(null);

    if (componentId === targetSlotId) {
      const comp = COMPONENT_BY_ID[componentId];
      setProgress((prev) => {
        if (prev.placedIds.includes(componentId)) return prev;
        return {
          ...prev,
          placedIds: [...prev.placedIds, componentId],
          updatedAt: Date.now(),
        };
      });
      setRecentlyPlacedId(componentId);
      setRobotMood("happy");
      setRobotHintLabel(`${comp.name.toUpperCase()} PLACED`);
      setRobotMessage(`Nice! Let's check what ${comp.name} does.`);
      setActiveQuizId(componentId);
    } else {
      const comp = COMPONENT_BY_ID[componentId];
      setProgress((prev) => ({
        ...prev,
        wrongDrops: prev.wrongDrops + 1,
        updatedAt: Date.now(),
      }));
      setShakingSlotId(targetSlotId);
      window.setTimeout(() => {
        setShakingSlotId((curr) => (curr === targetSlotId ? null : curr));
      }, 450);
      setRobotMood("oops");
      setRobotHintLabel(`HINT · ${comp.name.toUpperCase()}`);
      setRobotMessage(comp.placementHint);
    }
  };

  const handleAnswerRole = (
    componentId: ComponentId,
    chosen: ProteinRole
  ): boolean => {
    const quiz = QUIZ_BY_ID[componentId];
    const isCorrect = quiz.roleQuestion.correctRole === chosen;

    setProgress((prev) => {
      const curr = prev.quizProgress[componentId];
      const nextAttempts = curr.roleAttempts + 1;
      const firstTry =
        curr.roleCorrectFirstTry === null ? isCorrect : curr.roleCorrectFirstTry;
      return {
        ...prev,
        quizProgress: {
          ...prev.quizProgress,
          [componentId]: {
            ...curr,
            roleAttempts: nextAttempts,
            roleSolved: curr.roleSolved || isCorrect,
            roleCorrectFirstTry: firstTry,
          },
        },
        updatedAt: Date.now(),
      };
    });

    setRobotMood(isCorrect ? "happy" : "oops");
    return isCorrect;
  };

  const handleAnswerMcq = (
    componentId: ComponentId,
    chosen: OptionId
  ): boolean => {
    const quiz = QUIZ_BY_ID[componentId];
    const isCorrect = quiz.functionQuestion.correctOptionId === chosen;

    setProgress((prev) => {
      const curr = prev.quizProgress[componentId];
      const nextAttempts = curr.mcqAttempts + 1;
      const firstTry =
        curr.mcqCorrectFirstTry === null ? isCorrect : curr.mcqCorrectFirstTry;
      return {
        ...prev,
        quizProgress: {
          ...prev.quizProgress,
          [componentId]: {
            ...curr,
            mcqAttempts: nextAttempts,
            mcqSolved: curr.mcqSolved || isCorrect,
            mcqCorrectFirstTry: firstTry,
          },
        },
        updatedAt: Date.now(),
      };
    });

    setRobotMood(isCorrect ? "celebrate" : "oops");
    return isCorrect;
  };

  const handleReset = () => {
    const fresh = clearSessionProgress();
    setProgress(fresh);
    setSelectedComponentId(null);
    setDraggingComponentId(null);
    setActiveQuizId(null);
    setShowSummary(false);
    setRecentlyPlacedId(null);
    setRobotMood("idle");
    setRobotHintLabel("");
    setRobotMessage(
      "Ready to start fresh! Grab α-integrin or β-integrin (or any piece) to begin."
    );
  };

  const progressPct = Math.round(
    ((metrics.placedCount + metrics.quizzedCount) /
      (metrics.totalComponents * 2)) *
      100
  );

  return (
    <div className="workshop-shell">
      {/* Slim Top Header with NO title */}
      <header className="workshop-header">
        <div className="progress-cluster">
          <span className="progress-pill">
            {metrics.placedCount}/{metrics.totalComponents} Built ·{" "}
            {metrics.quizzedCount}/{metrics.totalComponents} Checked
          </span>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Build and quiz progress"
          >
            <div
              className="progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {hasActivity && (
            <span className="saved-indicator">✓ Progress saved</span>
          )}
        </div>

        <div className="header-actions">
          <button
            type="button"
            className={`workshop-btn ${
              showLayerHints ? "btn-toggle-on" : "btn-subtle"
            }`}
            onClick={() => setShowLayerHints((v) => !v)}
          >
            {showLayerHints ? "Layer Hints: ON" : "Layer Hints: OFF"}
          </button>

          <button
            type="button"
            className={`workshop-btn ${
              metrics.isComplete ? "btn-primary" : "btn-subtle"
            }`}
            onClick={() => setShowSummary(true)}
          >
            {metrics.isComplete ? "Results ★" : "Your Score"}
          </button>

          <button
            type="button"
            className="workshop-btn btn-danger"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </header>

      {/* Main Workshop Grid */}
      <main className="workshop-grid">
        <div className="stage-column">
          <FocalAdhesionStage
            placedIds={progress.placedIds}
            quizProgress={progress.quizProgress}
            selectedComponentId={selectedComponentId}
            draggingComponentId={draggingComponentId}
            showLayerHints={showLayerHints}
            shakingSlotId={shakingSlotId}
            recentlyPlacedId={recentlyPlacedId}
            onAttemptPlace={handleAttemptPlace}
            onInspectPlaced={(id) => setActiveQuizId(id)}
          />
        </div>

        <PartsTray
          placedIds={progress.placedIds}
          quizProgress={progress.quizProgress}
          selectedComponentId={selectedComponentId}
          onSelectComponent={handleSelectComponent}
          onDragStartComponent={(id) => {
            setDraggingComponentId(id);
            setSelectedComponentId(null);
          }}
          onDragEndComponent={() => setDraggingComponentId(null)}
          onInspectPlaced={(id) => setActiveQuizId(id)}
        />

        <RobotCorner
          mood={robotMood}
          hintLabel={robotHintLabel || undefined}
          message={robotMessage}
        />
      </main>

      {/* Centered Robot Quiz Pop-Up */}
      {activeQuizId && (
        <QuizModal
          componentId={activeQuizId}
          progress={progress.quizProgress[activeQuizId]}
          allComplete={metrics.isComplete}
          onAnswerRole={handleAnswerRole}
          onAnswerMcq={handleAnswerMcq}
          onClose={() => setActiveQuizId(null)}
          onOpenSummary={() => {
            setActiveQuizId(null);
            setShowSummary(true);
          }}
        />
      )}

      {/* Results Summary Modal */}
      {showSummary && (
        <MasteryModal
          metrics={metrics}
          progress={progress}
          onClose={() => setShowSummary(false)}
          onReviewComponent={(id) => {
            setShowSummary(false);
            setActiveQuizId(id);
          }}
          onReset={handleReset}
        />
      )}
    </div>
  );
};
