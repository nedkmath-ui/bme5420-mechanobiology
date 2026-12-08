import { ComponentId, COMPONENTS } from "../data/focalAdhesion";

export interface ComponentQuizProgress {
  roleAttempts: number;
  roleSolved: boolean;
  roleCorrectFirstTry: boolean | null;
  mcqAttempts: number;
  mcqSolved: boolean;
  mcqCorrectFirstTry: boolean | null;
  rechecked?: boolean;
}

export interface SessionProgress {
  placedIds: ComponentId[];
  quizProgress: Record<ComponentId, ComponentQuizProgress>;
  wrongDrops: number;
  updatedAt: number;
}

const STORAGE_KEY = "focal_factory_bme5420_session_v1";
const COOKIE_NAME = "focal_factory_session";

function createEmptyQuizRecord(): Record<ComponentId, ComponentQuizProgress> {
  const entries = COMPONENTS.map((c) => [
    c.id,
    {
      roleAttempts: 0,
      roleSolved: false,
      roleCorrectFirstTry: null,
      mcqAttempts: 0,
      mcqSolved: false,
      mcqCorrectFirstTry: null,
      rechecked: false,
    },
  ]);
  return Object.fromEntries(entries) as Record<
    ComponentId,
    ComponentQuizProgress
  >;
}

export function createInitialSession(): SessionProgress {
  return {
    placedIds: [],
    quizProgress: createEmptyQuizRecord(),
    wrongDrops: 0,
    updatedAt: Date.now(),
  };
}

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const prefix = `${name}=`;
  const parts = document.cookie.split("; ");
  for (const part of parts) {
    if (part.startsWith(prefix)) {
      try {
        return decodeURIComponent(part.slice(prefix.length));
      } catch {
        return null;
      }
    }
  }
  return null;
}

function writeSessionCookie(value: string): void {
  if (typeof document === "undefined") return;
  // Ephemeral session cookie (no Expires / Max-Age so it clears when the browser closes).
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(value)}; path=/; SameSite=Lax`;
}

export function loadSessionProgress(): SessionProgress {
  try {
    const raw =
      (typeof window !== "undefined"
        ? window.sessionStorage.getItem(STORAGE_KEY)
        : null) ?? readCookie(COOKIE_NAME);
    if (!raw) return createInitialSession();
    const parsed = JSON.parse(raw) as Partial<SessionProgress>;
    const fresh = createInitialSession();
    const validIds = new Set(COMPONENTS.map((c) => c.id));
    const placedIds = Array.isArray(parsed.placedIds)
      ? parsed.placedIds.filter((id): id is ComponentId => validIds.has(id))
      : [];
    const mergedQuiz = { ...fresh.quizProgress };
    if (parsed.quizProgress) {
      for (const comp of COMPONENTS) {
        const saved = parsed.quizProgress[comp.id];
        if (saved) {
          mergedQuiz[comp.id] = {
            roleAttempts: Number(saved.roleAttempts) || 0,
            roleSolved: Boolean(saved.roleSolved),
            roleCorrectFirstTry:
              typeof saved.roleCorrectFirstTry === "boolean"
                ? saved.roleCorrectFirstTry
                : null,
            mcqAttempts: Number(saved.mcqAttempts) || 0,
            mcqSolved: Boolean(saved.mcqSolved),
            mcqCorrectFirstTry:
              typeof saved.mcqCorrectFirstTry === "boolean"
                ? saved.mcqCorrectFirstTry
                : null,
            rechecked: Boolean(saved.rechecked),
          };
        }
      }
    }
    return {
      placedIds,
      quizProgress: mergedQuiz,
      wrongDrops: Number(parsed.wrongDrops) || 0,
      updatedAt: Number(parsed.updatedAt) || Date.now(),
    };
  } catch {
    return createInitialSession();
  }
}

export function saveSessionProgress(progress: SessionProgress): void {
  try {
    const serialized = JSON.stringify(progress);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(STORAGE_KEY, serialized);
    }
    writeSessionCookie(serialized);
  } catch {
    // Ignore storage quota or restricted cookie environments.
  }
}

export function clearSessionProgress(): SessionProgress {
  try {
    if (typeof window !== "undefined") {
      window.sessionStorage.removeItem(STORAGE_KEY);
    }
    if (typeof document !== "undefined") {
      document.cookie = `${COOKIE_NAME}=; path=/; Max-Age=0; SameSite=Lax`;
    }
  } catch {
    // Ignore storage errors.
  }
  return createInitialSession();
}

export interface MasteryMetrics {
  totalComponents: number;
  placedCount: number;
  quizzedCount: number;
  totalChecks: number;
  answeredChecks: number;
  firstTryCorrectCount: number;
  accuracyPercent: number;
  isComplete: boolean;
  isKnowledgeable: boolean;
}

export function computeMasteryMetrics(
  progress: SessionProgress
): MasteryMetrics {
  const totalComponents = COMPONENTS.length;
  const placedCount = progress.placedIds.length;
  let quizzedCount = 0;
  let answeredChecks = 0;
  let firstTryCorrectCount = 0;
  const totalChecks = totalComponents * 2; // 1 role check + 1 function MCQ per protein

  for (const comp of COMPONENTS) {
    const entry = progress.quizProgress[comp.id];
    if (entry.roleSolved && entry.mcqSolved) {
      quizzedCount += 1;
    }
    if (entry.roleCorrectFirstTry !== null) {
      answeredChecks += 1;
      if (entry.roleCorrectFirstTry) {
        firstTryCorrectCount += 1;
      }
    }
    if (entry.mcqCorrectFirstTry !== null) {
      answeredChecks += 1;
      if (entry.mcqCorrectFirstTry) {
        firstTryCorrectCount += 1;
      }
    }
  }

  const accuracyPercent =
    answeredChecks === 0
      ? 0
      : Math.round((firstTryCorrectCount / answeredChecks) * 100);
  const isComplete =
    placedCount === totalComponents && quizzedCount === totalComponents;

  return {
    totalComponents,
    placedCount,
    quizzedCount,
    totalChecks,
    answeredChecks,
    firstTryCorrectCount,
    accuracyPercent,
    isComplete,
    isKnowledgeable: isComplete && accuracyPercent >= 80,
  };
}
