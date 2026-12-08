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
import {
  FactoryDoorMode,
  FactoryDoorOverlay,
  FactoryDoorPhase,
} from "./components/animations/FactoryDoorOverlay";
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
  const [explodedView, setExplodedView] = React.useState<boolean>(true);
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
    "I need help building a focal adhesion! Move the components into their correct locations on the FA."
  );

  // Factory door intro & reset transition state (Option 1: starts closed on initial launch)
  const [doorPhase, setDoorPhase] = React.useState<FactoryDoorPhase>("closed");
  const [doorMode, setDoorMode] = React.useState<FactoryDoorMode>("launch");
  const [robotWelcomeSpotlight, setRobotWelcomeSpotlight] =
    React.useState<boolean>(false);

  // Track whether the user launched into a completely fresh session (for welcome spotlight)
  const startedFreshOnLaunchRef = React.useRef<boolean>(
    progress.placedIds.length === 0 &&
      Object.values(progress.quizProgress).every(
        (qp) => !qp.roleSolved && !qp.mcqSolved && qp.roleAttempts === 0 && qp.mcqAttempts === 0
      )
  );
  const doorTimersRef = React.useRef<number[]>([]);

  const clearDoorTimers = React.useCallback(() => {
    doorTimersRef.current.forEach((id) => window.clearTimeout(id));
    doorTimersRef.current = [];
  }, []);

  const scheduleDoorTimer = React.useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    doorTimersRef.current.push(id);
  }, []);

  const dismissWelcomeSpotlight = React.useCallback(() => {
    setRobotWelcomeSpotlight(false);
  }, []);

  // Prevents drag-end cleanup from clobbering feedback just set by a drop handler
  const handledDropInDragRef = React.useRef<boolean>(false);

  // Initial launch choreography: door starts closed with gear spinning, then lifts smoothly
  React.useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const holdMs = prefersReducedMotion ? 350 : 1650;
    const liftMs = prefersReducedMotion ? 220 : 640;

    scheduleDoorTimer(() => {
      setDoorPhase("opening");
    }, holdMs);

    scheduleDoorTimer(() => {
      setDoorPhase("open");
      if (startedFreshOnLaunchRef.current) {
        setRobotWelcomeSpotlight(true);
      }
    }, holdMs + liftMs);

    return () => {
      clearDoorTimers();
    };
  }, [clearDoorTimers, scheduleDoorTimer]);

  // Allow Escape key to dismiss the initial welcome spotlight smoothly
  React.useEffect(() => {
    if (!robotWelcomeSpotlight) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setRobotWelcomeSpotlight(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [robotWelcomeSpotlight]);

  React.useEffect(() => {
    saveSessionProgress(progress);
  }, [progress]);

  const metrics = React.useMemo(
    () => computeMasteryMetrics(progress),
    [progress]
  );

  const hasActivity = metrics.placedCount > 0 || metrics.quizzedCount > 0;

  const setIdleGuidance = React.useCallback(
    (
      nextPlacedCount: number,
      nextQuizzedCount: number,
      total: number
    ) => {
      if (nextPlacedCount === total && nextQuizzedCount === total) {
        setRobotMood("celebrate");
        setRobotHintLabel("ALL DONE");
        setRobotMessage(
          "Awesome work! Every protein is built and checked. Click Results ★ to see your score!"
        );
      } else if (nextPlacedCount === total) {
        setRobotMood("happy");
        setRobotHintLabel("FINISH QUIZZES");
        setRobotMessage(
          `All ${total} pieces are placed! Click any piece marked Needs Quiz to finish up.`
        );
      } else if (nextPlacedCount === 0) {
        setRobotMood("idle");
        setRobotHintLabel("");
        setRobotMessage(
          "I need help building a focal adhesion! Move the components into their correct locations on the FA."
        );
      } else {
        setRobotMood("idle");
        setRobotHintLabel("");
        setRobotMessage(
          "Drag or click another protein from the Parts list to keep building!"
        );
      }
    },
    []
  );

  const handleSelectComponent = (id: ComponentId) => {
    dismissWelcomeSpotlight();
    const next = selectedComponentId === id ? null : id;
    setSelectedComponentId(next);
    if (next) {
      const comp = COMPONENT_BY_ID[next];
      setRobotMood("asking");
      setRobotHintLabel(comp.name.toUpperCase());
      setRobotMessage(
        `Click a dotted spot on the diagram to place ${comp.name}!`
      );
    } else {
      setIdleGuidance(
        metrics.placedCount,
        metrics.quizzedCount,
        metrics.totalComponents
      );
    }
  };

  const handleDragStartComponent = (id: ComponentId) => {
    dismissWelcomeSpotlight();
    handledDropInDragRef.current = false;
    setDraggingComponentId(id);
    setSelectedComponentId(null);
    const comp = COMPONENT_BY_ID[id];
    setRobotMood("asking");
    setRobotHintLabel(comp.name.toUpperCase());
    setRobotMessage(`Drop ${comp.name} onto its matching dotted spot!`);
  };

  const handleDragEndComponent = () => {
    setDraggingComponentId(null);
    if (!handledDropInDragRef.current) {
      setIdleGuidance(
        metrics.placedCount,
        metrics.quizzedCount,
        metrics.totalComponents
      );
    }
    handledDropInDragRef.current = false;
  };

  const handleClickSlotWithoutPart = () => {
    dismissWelcomeSpotlight();
    setRobotMood("asking");
    setRobotHintLabel("PICK A PART");
    setRobotMessage(
      "Choose a protein from the Parts list on the right first, then click a dotted spot!"
    );
  };

  const handleAttemptPlace = (
    componentId: ComponentId,
    targetSlotId: ComponentId
  ) => {
    dismissWelcomeSpotlight();
    handledDropInDragRef.current = true;
    setDraggingComponentId(null);
    setSelectedComponentId(null);

    const comp = COMPONENT_BY_ID[componentId];

    if (componentId === targetSlotId) {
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
      return;
    }

    // Wrong placement: distinguish occupied spot vs empty wrong slot
    const targetOccupied = progress.placedIds.includes(targetSlotId);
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
    if (targetOccupied) {
      const occupant = COMPONENT_BY_ID[targetSlotId];
      setRobotHintLabel(`SPOT TAKEN · ${comp.name.toUpperCase()}`);
      setRobotMessage(
        `That spot already holds ${occupant.name}! ${comp.placementHint}`
      );
    } else {
      setRobotHintLabel(`HINT · ${comp.name.toUpperCase()}`);
      setRobotMessage(comp.placementHint);
    }
  };

  const handleInspectPlaced = (id: ComponentId) => {
    dismissWelcomeSpotlight();
    const comp = COMPONENT_BY_ID[id];
    const qp = progress.quizProgress[id];
    const done = qp.roleSolved && qp.mcqSolved;
    setRobotMood(done ? "happy" : "asking");
    setRobotHintLabel(comp.name.toUpperCase());
    setRobotMessage(
      done
        ? `Reviewing ${comp.name}'s quiz answers.`
        : `Finish the quick check for ${comp.name}!`
    );
    setActiveQuizId(id);
  };

  const handleCloseQuiz = () => {
    const closedId = activeQuizId;
    setActiveQuizId(null);
    if (!closedId) return;

    if (metrics.isComplete) {
      setIdleGuidance(
        metrics.placedCount,
        metrics.quizzedCount,
        metrics.totalComponents
      );
      return;
    }

    const comp = COMPONENT_BY_ID[closedId];
    const qp = progress.quizProgress[closedId];
    if (qp.roleSolved && qp.mcqSolved) {
      setRobotMood("happy");
      setRobotHintLabel(`${comp.name.toUpperCase()} DONE`);
      setRobotMessage(
        `Great job on ${comp.name}! Pick another protein from the Parts list to keep going.`
      );
    } else {
      setRobotMood("idle");
      setRobotHintLabel(`${comp.name.toUpperCase()} PLACED`);
      setRobotMessage(
        `${comp.name} is in place—click it anytime to finish its quiz, or keep building!`
      );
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

  const performResetBehindDoor = React.useCallback(() => {
    const fresh = clearSessionProgress();
    setProgress(fresh);
    setSelectedComponentId(null);
    setDraggingComponentId(null);
    setShakingSlotId(null);
    setActiveQuizId(null);
    setShowSummary(false);
    setRecentlyPlacedId(null);
    setRobotMood("idle");
    setRobotHintLabel("");
    setRobotMessage(
      "Ready to start fresh! Grab α-integrin or β-integrin (or any piece) to begin."
    );
  }, []);

  const handleReset = () => {
    if (doorPhase !== "open") return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const closeMs = prefersReducedMotion ? 160 : 500;
    const spinHoldMs = prefersReducedMotion ? 260 : 1200;
    const liftMs = prefersReducedMotion ? 220 : 640;

    clearDoorTimers();
    dismissWelcomeSpotlight();
    setDoorMode("reset");
    setDoorPhase("closing");

    // Perform all resetting invisibly behind the closed factory door
    scheduleDoorTimer(() => {
      setDoorPhase("closed");
      performResetBehindDoor();
    }, closeMs);

    // Lift the door back up; robot remains at normal size after a reset
    scheduleDoorTimer(() => {
      setDoorPhase("opening");
    }, closeMs + spinHoldMs);

    scheduleDoorTimer(() => {
      setDoorPhase("open");
    }, closeMs + spinHoldMs + liftMs);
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
              explodedView ? "btn-toggle-on" : "btn-subtle"
            }`}
            onClick={() => {
              dismissWelcomeSpotlight();
              setExplodedView((v) => !v);
            }}
          >
            {explodedView ? "Exploded View: ON" : "Exploded View: OFF"}
          </button>

          <button
            type="button"
            className={`workshop-btn ${
              showLayerHints ? "btn-toggle-on" : "btn-subtle"
            }`}
            onClick={() => {
              dismissWelcomeSpotlight();
              setShowLayerHints((v) => !v);
            }}
          >
            {showLayerHints ? "Layer Hints: ON" : "Layer Hints: OFF"}
          </button>

          <button
            type="button"
            className={`workshop-btn ${
              metrics.isComplete ? "btn-primary" : "btn-subtle"
            }`}
            onClick={() => {
              dismissWelcomeSpotlight();
              setShowSummary(true);
            }}
          >
            {metrics.isComplete ? "Results ★" : "Your Score"}
          </button>

          <button
            type="button"
            className="workshop-btn btn-danger"
            disabled={doorPhase !== "open"}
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
            explodedView={explodedView}
            shakingSlotId={shakingSlotId}
            recentlyPlacedId={recentlyPlacedId}
            onAttemptPlace={handleAttemptPlace}
            onClickSlotWithoutPart={handleClickSlotWithoutPart}
            onInspectPlaced={handleInspectPlaced}
          />
        </div>

        <PartsTray
          placedIds={progress.placedIds}
          quizProgress={progress.quizProgress}
          selectedComponentId={selectedComponentId}
          showLayerHints={showLayerHints}
          onSelectComponent={handleSelectComponent}
          onDragStartComponent={handleDragStartComponent}
          onDragEndComponent={handleDragEndComponent}
          onInspectPlaced={handleInspectPlaced}
        />

        <RobotCorner
          mood={robotMood}
          hintLabel={robotHintLabel || undefined}
          message={robotMessage}
          isWelcomeSpotlight={robotWelcomeSpotlight}
          onDismissSpotlight={dismissWelcomeSpotlight}
        />
      </main>

      {/* Non-blocking soft dimming halo during initial fresh-launch welcome */}
      <div
        className={`robot-welcome-halo ${
          robotWelcomeSpotlight ? "is-active" : ""
        }`}
        aria-hidden="true"
      />

      {/* Corrugated Shutter Factory Door with Illuminated FOCAL FACTORY Marquee */}
      <FactoryDoorOverlay phase={doorPhase} mode={doorMode} />

      {/* Centered Robot Quiz Pop-Up */}
      {activeQuizId && (
        <QuizModal
          componentId={activeQuizId}
          progress={progress.quizProgress[activeQuizId]}
          allComplete={metrics.isComplete}
          showLayerHints={showLayerHints}
          onAnswerRole={handleAnswerRole}
          onAnswerMcq={handleAnswerMcq}
          onClose={handleCloseQuiz}
          onOpenSummary={() => {
            setActiveQuizId(null);
            setShowSummary(true);
            setIdleGuidance(
              metrics.placedCount,
              metrics.quizzedCount,
              metrics.totalComponents
            );
          }}
        />
      )}

      {/* Results Summary Modal */}
      {showSummary && (
        <MasteryModal
          metrics={metrics}
          progress={progress}
          showLayerHints={showLayerHints}
          onClose={() => setShowSummary(false)}
          onReviewComponent={(id) => {
            setShowSummary(false);
            handleInspectPlaced(id);
          }}
          onReset={handleReset}
        />
      )}
    </div>
  );
};
