import React from "react";
import {
  COMPONENT_BY_ID,
  COMPONENTS,
  ComponentId,
  OptionId,
  ProteinRole,
  QUIZ_BY_ID,
  TensionPhase,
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
  const [isCompactViewport, setIsCompactViewport] = React.useState<boolean>(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 980px)").matches
      : false
  );

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 980px)");
    const onChange = (e: MediaQueryListEvent) => setIsCompactViewport(e.matches);
    setIsCompactViewport(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const [progress, setProgress] = React.useState<SessionProgress>(() =>
    loadSessionProgress()
  );
  const [selectedComponentId, setSelectedComponentId] =
    React.useState<ComponentId | null>(null);
  const [draggingComponentId, setDraggingComponentId] =
    React.useState<ComponentId | null>(null);
  const [showLayerHints, setShowLayerHints] = React.useState<boolean>(false);
  const [explodedView, setExplodedView] = React.useState<boolean>(true);
  const [tensionPhase, setTensionPhase] = React.useState<TensionPhase>("off");
  const tensionTimersRef = React.useRef<number[]>([]);
  const [shakingSlotId, setShakingSlotId] = React.useState<ComponentId | null>(
    null
  );
  const [recentlyPlacedId, setRecentlyPlacedId] =
    React.useState<ComponentId | null>(null);

  const [activeQuizId, setActiveQuizId] = React.useState<ComponentId | null>(
    null
  );
  const [retryQueue, setRetryQueue] = React.useState<ComponentId[]>([]);
  const [pendingRetryIds, setPendingRetryIds] = React.useState<ComponentId[]>(
    []
  );
  const [showSummary, setShowSummary] = React.useState<boolean>(false);
  const [resetArmed, setResetArmed] = React.useState<boolean>(false);
  const resetArmTimerRef = React.useRef<number | null>(null);
  const quizOpenTimerRef = React.useRef<number | null>(null);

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

  const clearTensionTimers = React.useCallback(() => {
    tensionTimersRef.current.forEach((id) => window.clearTimeout(id));
    tensionTimersRef.current = [];
  }, []);

  const scheduleTensionTimer = React.useCallback((fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms);
    tensionTimersRef.current.push(id);
  }, []);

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
      clearTensionTimers();
      if (resetArmTimerRef.current !== null) {
        window.clearTimeout(resetArmTimerRef.current);
      }
      if (quizOpenTimerRef.current !== null) {
        window.clearTimeout(quizOpenTimerRef.current);
      }
    };
  }, [clearDoorTimers, clearTensionTimers, scheduleDoorTimer]);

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
  const missedComponentIds = React.useMemo(
    () =>
      COMPONENTS.filter((comp) => {
        if (!progress.placedIds.includes(comp.id)) return false;
        const qp = progress.quizProgress[comp.id];
        return (
          qp.roleCorrectFirstTry === false || qp.mcqCorrectFirstTry === false
        );
      }).map((c) => c.id),
    [progress.placedIds, progress.quizProgress]
  );
  const canToggleTension =
    progress.placedIds.includes("talin") ||
    progress.placedIds.includes("vinculin") ||
    progress.placedIds.includes("p130cas") ||
    progress.placedIds.includes("src");

  const startTensionSequence = React.useCallback(
    (placedSnapshot: ComponentId[]) => {
      clearTensionTimers();
      const hasSrc = placedSnapshot.includes("src");
      const hasCas = placedSnapshot.includes("p130cas");
      const hasVinc = placedSnapshot.includes("vinculin");
      const hasTalin = placedSnapshot.includes("talin");
      const hasZyxin = placedSnapshot.includes("zyxin");

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReducedMotion) {
        setTensionPhase("steady");
        setRobotMood("celebrate");
        setRobotHintLabel("TENSION ON");
        setRobotMessage(
          "Steady-state under tension: F-actin pulls taut, Talin unfolds so Vinculin interlocks, and stretched p130Cas is phosphorylated by Src!"
        );
        return;
      }

      // Beat 1: F-actin pulls taut + Zyxin recruits
      setTensionPhase("pull");
      setRobotMood("asking");
      setRobotHintLabel("STEP 1 · ACTIN PULL");
      setRobotMessage(
        hasZyxin
          ? "1/4 · Actomyosin pulls F-actin taut across the adhesion, recruiting Zyxin right onto the stressed filament…"
          : "1/4 · Actomyosin pulls F-actin taut, transmitting mechanical tension down into the focal adhesion…"
      );

      // Beat 2: Talin rod bundles pull apart + p130Cas stretches
      scheduleTensionTimer(() => {
        setTensionPhase("unfold");
        setRobotMood("asking");
        setRobotHintLabel("STEP 2 · UNFOLDING");
        if (hasTalin && hasCas) {
          setRobotMessage(
            "2/4 · Tension pulls Talin's folded bundles apart—revealing its Vinculin-binding contour—while stretching p130Cas open…"
          );
        } else if (hasCas) {
          setRobotMessage(
            "2/4 · Mechanical stretch unfolds p130Cas's accordion substrate domain, exposing its hidden tyrosine sites…"
          );
        } else {
          setRobotMessage(
            "2/4 · Mechanical force pulls Talin's folded rod bundles apart, physically exposing its cryptic Vinculin-binding sites…"
          );
        }
      }, 1850);

      // Beat 3: Vinculin nestles into Talin's unfolded contour + Src stop 1 (Vinculin)
      scheduleTensionTimer(() => {
        setTensionPhase("dock");
        setRobotMood("happy");
        setRobotHintLabel("STEP 3 · REINFORCEMENT");
        if (hasVinc && hasSrc) {
          setRobotMessage(
            "3/4 · Vinculin glides in to fit against Talin's unfolded rod while Src shifts up from FAK to phosphorylate Vinculin…"
          );
        } else if (hasVinc) {
          setRobotMessage(
            "3/4 · Vinculin glides in to dock onto Talin's unfolded binding sites, reinforcing the F-actin linkage…"
          );
        } else if (hasSrc) {
          setRobotMessage(
            "3/4 · Src shifts upward from FAK toward the force-transduction layer—place Vinculin to see it dock onto Talin!"
          );
        } else {
          setRobotMessage(
            "3/4 · Talin's binding sites are exposed—place Vinculin next to watch it dock and reinforce the adhesion!"
          );
        }
      }, 3800);

      // Beat 4: Src stop 2 (p130Cas phosphorylation)
      scheduleTensionTimer(() => {
        setTensionPhase("phosphorylate");
        setRobotMood("celebrate");
        setRobotHintLabel("STEP 4 · SIGNALING");
        if (hasSrc && hasCas) {
          setRobotMessage(
            "4/4 · Src glides over to stretched p130Cas and phosphorylates its exposed sites—turning force into a biochemical signal!"
          );
        } else if (hasCas && !hasSrc) {
          setRobotMessage(
            "4/4 · p130Cas is stretched open, waiting for Src—place Src next to see phosphorylation turn stretch into a signal!"
          );
        } else {
          setRobotMessage(
            "4/4 · The focal adhesion stabilizes in its reinforced high-tension state—hit ↺ on the Tension pill anytime to replay!"
          );
        }
      }, 5750);

      // Steady-State reached: reveal curved replay arrow on Tension button
      scheduleTensionTimer(() => {
        setTensionPhase("steady");
        setRobotMood("happy");
        setRobotHintLabel("TENSION · STEADY STATE");
        setRobotMessage(
          "Steady state under tension! Click ↺ on the Tension button to replay the sequence, or click Tension: ON to relax back to baseline."
        );
      }, 7500);
    },
    [clearTensionTimers, scheduleTensionTimer]
  );

  const handleToggleTension = () => {
    dismissWelcomeSpotlight();
    if (tensionPhase !== "off") {
      clearTensionTimers();
      setTensionPhase("off");
      setRobotMood("idle");
      setRobotHintLabel("BASELINE");
      setRobotMessage(
        "Tension relaxed: Vinculin releases, Talin and p130Cas refold, Zyxin eases off actin, and Src returns to dock on FAK."
      );
      return;
    }
    startTensionSequence(progress.placedIds);
  };

  const handleReplayTension = () => {
    dismissWelcomeSpotlight();
    clearTensionTimers();
    // Smoothly animate back to baseline first, then walk through Beats 1 -> 4 again
    setTensionPhase("off");
    setRobotMood("idle");
    setRobotHintLabel("REPLAYING");
    setRobotMessage("Relaxing back to baseline before re-applying tension…");
    const snapshot = [...progress.placedIds];
    scheduleTensionTimer(() => {
      startTensionSequence(snapshot);
    }, 1200);
  };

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
          isCompactViewport
            ? "Tap another protein chip below to keep building!"
            : "Drag or click another protein from the Parts list to keep building!"
        );
      }
    },
    [isCompactViewport]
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
        isCompactViewport
          ? `${comp.traySummary} Tap a dotted spot above to place ${comp.name}!`
          : `Click a dotted spot on the diagram to place ${comp.name}!`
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
      isCompactViewport
        ? "Tap a protein chip in the Parts rail below first, then tap a dotted spot!"
        : "Choose a protein from the Parts list on the right first, then click a dotted spot!"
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
      if (quizOpenTimerRef.current !== null) {
        window.clearTimeout(quizOpenTimerRef.current);
      }
      quizOpenTimerRef.current = window.setTimeout(() => {
        quizOpenTimerRef.current = null;
        setActiveQuizId(componentId);
      }, 380);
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
    setRetryQueue([]);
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
    const isPendingRetry = pendingRetryIds.includes(componentId);

    setProgress((prev) => {
      const curr = prev.quizProgress[componentId];
      const nextAttempts = curr.roleAttempts + 1;
      const firstTry =
        curr.roleCorrectFirstTry === null ? isCorrect : curr.roleCorrectFirstTry;
      const nextRoleSolved = curr.roleSolved || isCorrect;
      const wasMissedInitially =
        firstTry === false || curr.mcqCorrectFirstTry === false;
      const nextRechecked =
        curr.rechecked ||
        (isPendingRetry && wasMissedInitially && nextRoleSolved && curr.mcqSolved);
      return {
        ...prev,
        quizProgress: {
          ...prev.quizProgress,
          [componentId]: {
            ...curr,
            roleAttempts: nextAttempts,
            roleSolved: nextRoleSolved,
            roleCorrectFirstTry: firstTry,
            rechecked: nextRechecked,
          },
        },
        updatedAt: Date.now(),
      };
    });

    if (isPendingRetry && isCorrect && progress.quizProgress[componentId].mcqSolved) {
      setPendingRetryIds((prev) => prev.filter((id) => id !== componentId));
    }

    setRobotMood(isCorrect ? "happy" : "oops");
    return isCorrect;
  };

  const handleAnswerMcq = (
    componentId: ComponentId,
    chosen: OptionId
  ): boolean => {
    const quiz = QUIZ_BY_ID[componentId];
    const isCorrect = quiz.functionQuestion.correctOptionId === chosen;
    const isPendingRetry = pendingRetryIds.includes(componentId);

    setProgress((prev) => {
      const curr = prev.quizProgress[componentId];
      const nextAttempts = curr.mcqAttempts + 1;
      const firstTry =
        curr.mcqCorrectFirstTry === null ? isCorrect : curr.mcqCorrectFirstTry;
      const nextMcqSolved = curr.mcqSolved || isCorrect;
      const wasMissedInitially =
        curr.roleCorrectFirstTry === false || firstTry === false;
      const nextRechecked =
        curr.rechecked ||
        (isPendingRetry && wasMissedInitially && curr.roleSolved && nextMcqSolved);
      return {
        ...prev,
        quizProgress: {
          ...prev.quizProgress,
          [componentId]: {
            ...curr,
            mcqAttempts: nextAttempts,
            mcqSolved: nextMcqSolved,
            mcqCorrectFirstTry: firstTry,
            rechecked: nextRechecked,
          },
        },
        updatedAt: Date.now(),
      };
    });

    if (isPendingRetry && isCorrect && progress.quizProgress[componentId].roleSolved) {
      setPendingRetryIds((prev) => prev.filter((id) => id !== componentId));
    }

    setRobotMood(isCorrect ? "celebrate" : "oops");
    return isCorrect;
  };

  const handleStartRetryMissed = () => {
    if (missedComponentIds.length === 0) return;
    setShowSummary(false);
    setPendingRetryIds(missedComponentIds);
    setProgress((prev) => {
      const nextQuiz = { ...prev.quizProgress };
      for (const id of missedComponentIds) {
        const curr = nextQuiz[id];
        nextQuiz[id] = {
          ...curr,
          roleSolved: curr.roleCorrectFirstTry === false ? false : curr.roleSolved,
          mcqSolved: curr.mcqCorrectFirstTry === false ? false : curr.mcqSolved,
          rechecked: false,
        };
      }
      return {
        ...prev,
        quizProgress: nextQuiz,
        updatedAt: Date.now(),
      };
    });
    const [firstId, ...rest] = missedComponentIds;
    setRetryQueue(rest);
    setRobotMood("asking");
    setRobotHintLabel("RETRY MISSED");
    setRobotMessage(
      `Let's re-check ${COMPONENT_BY_ID[firstId].name}! Your original First-Try score stays saved.`
    );
    setActiveQuizId(firstId);
  };

  const handleNextRetry = () => {
    if (retryQueue.length === 0) {
      setActiveQuizId(null);
      setShowSummary(true);
      return;
    }
    const [nextId, ...rest] = retryQueue;
    setRetryQueue(rest);
    setActiveQuizId(nextId);
  };

  const performResetBehindDoor = React.useCallback(() => {
    if (quizOpenTimerRef.current !== null) {
      window.clearTimeout(quizOpenTimerRef.current);
      quizOpenTimerRef.current = null;
    }
    const fresh = clearSessionProgress();
    setProgress(fresh);
    setSelectedComponentId(null);
    setDraggingComponentId(null);
    setShakingSlotId(null);
    setActiveQuizId(null);
    setRetryQueue([]);
    setPendingRetryIds([]);
    setShowSummary(false);
    clearTensionTimers();
    setTensionPhase("off");
    setResetArmed(false);
    setRecentlyPlacedId(null);
    setRobotMood("idle");
    setRobotHintLabel("");
    setRobotMessage(
      "Ready to start fresh! Grab α-integrin or β-integrin (or any piece) to begin."
    );
  }, []);

  const handleReset = () => {
    if (doorPhase !== "open") return;

    // Two-tap confirmation whenever the student has active progress
    if (hasActivity && !resetArmed) {
      setResetArmed(true);
      if (resetArmTimerRef.current !== null) {
        window.clearTimeout(resetArmTimerRef.current);
      }
      resetArmTimerRef.current = window.setTimeout(() => {
        setResetArmed(false);
        resetArmTimerRef.current = null;
      }, 3500);
      return;
    }

    if (resetArmTimerRef.current !== null) {
      window.clearTimeout(resetArmTimerRef.current);
      resetArmTimerRef.current = null;
    }
    setResetArmed(false);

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
            Exploded<span className="btn-desktop-word"> View</span>:{" "}
            {explodedView ? "ON" : "OFF"}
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
            <span className="btn-desktop-word">Layer </span>Hints:{" "}
            {showLayerHints ? "ON" : "OFF"}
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
            {metrics.isComplete ? (
              "Results ★"
            ) : (
              <>
                <span className="btn-desktop-word">Your </span>Score
              </>
            )}
          </button>

          <button
            type="button"
            className={`workshop-btn btn-danger ${
              resetArmed ? "btn-danger-armed" : ""
            }`}
            disabled={doorPhase !== "open"}
            onClick={handleReset}
          >
            {resetArmed ? "Confirm?" : "Reset"}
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
            tensionPhase={tensionPhase}
            canToggleTension={canToggleTension}
            onToggleTension={handleToggleTension}
            onReplayTension={handleReplayTension}
            shakingSlotId={shakingSlotId}
            recentlyPlacedId={recentlyPlacedId}
            isCompactViewport={isCompactViewport}
            onClearSelection={() => setSelectedComponentId(null)}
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
          isCompactViewport={isCompactViewport}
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
          retryRemainingCount={retryQueue.length}
          onNextRetry={handleNextRetry}
          onAnswerRole={handleAnswerRole}
          onAnswerMcq={handleAnswerMcq}
          onClose={handleCloseQuiz}
          onOpenSummary={() => {
            setActiveQuizId(null);
            setRetryQueue([]);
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
          missedComponentIds={missedComponentIds}
          resetArmed={resetArmed}
          onClose={() => {
            setResetArmed(false);
            setShowSummary(false);
          }}
          onReviewComponent={(id) => {
            setShowSummary(false);
            handleInspectPlaced(id);
          }}
          onRetryMissed={handleStartRetryMissed}
          onReset={handleReset}
        />
      )}
    </div>
  );
};
