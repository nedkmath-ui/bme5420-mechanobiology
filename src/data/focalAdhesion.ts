import componentsJson from "../../content/focal-adhesion/components.json";
import quizzesJson from "../../content/focal-adhesion/quizzes.json";

export type LayerId =
  | "integrin-signaling"
  | "force-transduction"
  | "actin-regulatory";

export type ComponentId =
  | "alpha-integrin"
  | "beta-integrin"
  | "paxillin"
  | "fak"
  | "talin"
  | "vinculin"
  | "p130cas"
  | "zyxin"
  | "vasp";

export type ProteinRole = "structural" | "signaling" | "both";
export type OptionId = "a" | "b" | "c" | "d";

export interface LayerDefinition {
  id: LayerId;
  label: string;
  description: string;
}

export interface ComponentContent {
  id: ComponentId;
  name: string;
  shortLabel: string;
  layer: LayerId;
  traySummary: string;
  placementHint: string;
  roleSummary: string;
  recommendedStart: boolean;
  mechanosensitive?: boolean;
}

export interface QuizOption {
  id: OptionId;
  text: string;
}

export interface ComponentQuiz {
  componentId: ComponentId;
  robotPrompt: string;
  roleQuestion: {
    prompt: string;
    correctRole: ProteinRole;
    explanation: string;
  };
  functionQuestion: {
    prompt: string;
    options: QuizOption[];
    correctOptionId: OptionId;
    explanation: string;
  };
}

export interface SlotGeometry {
  /** Center X in the 960x620 stage viewBox */
  cx: number;
  /** Center Y in the 960x620 stage viewBox */
  cy: number;
  /** Generous drop target hit-zone width */
  hitW: number;
  /** Generous drop target hit-zone height */
  hitH: number;
  /** Label badge offset relative to (cx, cy) */
  labelDx: number;
  labelDy: number;
  /** Optional vertical stretch when docked into biological contact */
  scaleY?: number;
  /** Accent color used for glow, badge, and tray card */
  accentColor: string;
}

export const STAGE_WIDTH = 960;
export const STAGE_HEIGHT = 620;

export const SLOT_GEOMETRY: Record<ComponentId, SlotGeometry> = {
  "alpha-integrin": {
    cx: 404,
    cy: 424,
    hitW: 76,
    hitH: 162,
    labelDx: -96,
    labelDy: 34,
    accentColor: "#38BDF8",
  },
  "beta-integrin": {
    cx: 484,
    cy: 422,
    hitW: 76,
    hitH: 162,
    labelDx: 96,
    labelDy: 34,
    accentColor: "#E879F9",
  },
  paxillin: {
    cx: 312,
    cy: 332,
    hitW: 94,
    hitH: 72,
    labelDx: -102,
    labelDy: -10,
    accentColor: "#FB7185",
  },
  fak: {
    cx: 576,
    cy: 332,
    hitW: 94,
    hitH: 72,
    labelDx: 102,
    labelDy: -10,
    accentColor: "#FB923C",
  },
  talin: {
    cx: 444,
    cy: 242,
    hitW: 72,
    hitH: 156,
    labelDx: -94,
    labelDy: -14,
    accentColor: "#FBBF24",
  },
  vinculin: {
    cx: 532,
    cy: 236,
    hitW: 76,
    hitH: 92,
    labelDx: 4,
    labelDy: -64,
    accentColor: "#2DD4BF",
  },
  p130cas: {
    cx: 668,
    cy: 234,
    hitW: 104,
    hitH: 88,
    labelDx: 0,
    labelDy: -60,
    accentColor: "#C4B5FD",
  },
  zyxin: {
    cx: 356,
    cy: 114,
    hitW: 92,
    hitH: 72,
    labelDx: -102,
    labelDy: 0,
    accentColor: "#A78BFA",
  },
  vasp: {
    cx: 536,
    cy: 114,
    hitW: 92,
    hitH: 72,
    labelDx: 102,
    labelDy: 0,
    accentColor: "#A3E635",
  },
};

/**
 * Tightly docked biological positions matching Slide 4's physical contacts
 * when "Exploded View" is toggled OFF.
 */
export const DOCKED_GEOMETRY: Record<ComponentId, SlotGeometry> = {
  "alpha-integrin": {
    ...SLOT_GEOMETRY["alpha-integrin"],
    cx: 432,
    cy: 424,
    labelDx: -98,
    labelDy: 36,
  },
  "beta-integrin": {
    ...SLOT_GEOMETRY["beta-integrin"],
    cx: 454,
    cy: 422,
    labelDx: 98,
    labelDy: 36,
  },
  paxillin: {
    ...SLOT_GEOMETRY.paxillin,
    cx: 398,
    cy: 344,
    labelDx: -100,
    labelDy: -16,
  },
  fak: {
    ...SLOT_GEOMETRY.fak,
    cx: 492,
    cy: 344,
    labelDx: 100,
    labelDy: -16,
  },
  talin: {
    ...SLOT_GEOMETRY.talin,
    cx: 452,
    cy: 232,
    scaleY: 1.24,
    labelDx: -98,
    labelDy: -12,
  },
  vinculin: {
    ...SLOT_GEOMETRY.vinculin,
    cx: 472,
    cy: 224,
    labelDx: 78,
    labelDy: -52,
  },
  p130cas: {
    ...SLOT_GEOMETRY.p130cas,
    cx: 536,
    cy: 248,
    labelDx: 96,
    labelDy: -4,
  },
  zyxin: {
    ...SLOT_GEOMETRY.zyxin,
    cx: 418,
    cy: 118,
    labelDx: -102,
    labelDy: -8,
  },
  vasp: {
    ...SLOT_GEOMETRY.vasp,
    cx: 484,
    cy: 118,
    labelDx: 102,
    labelDy: -8,
  },
};

export const LAYERS = componentsJson.layers as LayerDefinition[];
export const COMPONENTS = componentsJson.components as ComponentContent[];
export const QUIZZES = quizzesJson.quizzes as ComponentQuiz[];

export const COMPONENT_BY_ID: Record<ComponentId, ComponentContent> =
  Object.fromEntries(COMPONENTS.map((c) => [c.id, c])) as Record<
    ComponentId,
    ComponentContent
  >;

export const QUIZ_BY_ID: Record<ComponentId, ComponentQuiz> =
  Object.fromEntries(QUIZZES.map((q) => [q.componentId, q])) as Record<
    ComponentId,
    ComponentQuiz
  >;
