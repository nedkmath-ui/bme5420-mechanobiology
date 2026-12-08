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
  | "src"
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
    hitH: 164,
    labelDx: -96,
    labelDy: 34,
    accentColor: "#38BDF8",
  },
  "beta-integrin": {
    cx: 484,
    cy: 422,
    hitW: 76,
    hitH: 164,
    labelDx: 96,
    labelDy: 34,
    accentColor: "#E879F9",
  },
  paxillin: {
    cx: 312,
    cy: 338,
    hitW: 84,
    hitH: 58,
    labelDx: -94,
    labelDy: -8,
    accentColor: "#FB7185",
  },
  fak: {
    cx: 564,
    cy: 338,
    hitW: 68,
    hitH: 60,
    labelDx: 0,
    labelDy: -44,
    accentColor: "#FB923C",
  },
  src: {
    cx: 668,
    cy: 338,
    hitW: 66,
    hitH: 58,
    labelDx: 0,
    labelDy: -44,
    accentColor: "#34D399",
  },
  talin: {
    cx: 444,
    cy: 236,
    hitW: 70,
    hitH: 204,
    labelDx: -94,
    labelDy: -14,
    accentColor: "#FBBF24",
  },
  vinculin: {
    cx: 534,
    cy: 222,
    hitW: 72,
    hitH: 126,
    labelDx: 4,
    labelDy: -78,
    accentColor: "#2DD4BF",
  },
  p130cas: {
    cx: 668,
    cy: 236,
    hitW: 96,
    hitH: 66,
    labelDx: 0,
    labelDy: -48,
    accentColor: "#C4B5FD",
  },
  zyxin: {
    cx: 356,
    cy: 118,
    hitW: 66,
    hitH: 60,
    labelDx: -86,
    labelDy: 0,
    accentColor: "#A78BFA",
  },
  vasp: {
    cx: 536,
    cy: 118,
    hitW: 72,
    hitH: 66,
    labelDx: 88,
    labelDy: 0,
    accentColor: "#A3E635",
  },
};

/**
 * Tightly docked biological positions matching Wehrle-Haller (2012) & Slide 4's
 * physical contacts when "Exploded View" is toggled OFF.
 */
export const DOCKED_GEOMETRY: Record<ComponentId, SlotGeometry> = {
  "alpha-integrin": {
    ...SLOT_GEOMETRY["alpha-integrin"],
    cx: 438,
    cy: 424,
    labelDx: -100,
    labelDy: 36,
  },
  "beta-integrin": {
    ...SLOT_GEOMETRY["beta-integrin"],
    cx: 450,
    cy: 422,
    labelDx: 100,
    labelDy: 36,
  },
  paxillin: {
    ...SLOT_GEOMETRY.paxillin,
    cx: 400,
    cy: 344,
    labelDx: -94,
    labelDy: -10,
  },
  fak: {
    ...SLOT_GEOMETRY.fak,
    cx: 486,
    cy: 344,
    labelDx: 0,
    labelDy: 40,
  },
  src: {
    ...SLOT_GEOMETRY.src,
    cx: 526,
    cy: 332,
    labelDx: 78,
    labelDy: 10,
  },
  talin: {
    ...SLOT_GEOMETRY.talin,
    cx: 452,
    cy: 218,
    scaleY: 1.12,
    labelDx: -98,
    labelDy: -8,
  },
  vinculin: {
    ...SLOT_GEOMETRY.vinculin,
    cx: 476,
    cy: 186,
    labelDx: 12,
    labelDy: -74,
  },
  p130cas: {
    ...SLOT_GEOMETRY.p130cas,
    cx: 536,
    cy: 292,
    labelDx: 98,
    labelDy: -8,
  },
  zyxin: {
    ...SLOT_GEOMETRY.zyxin,
    cx: 416,
    cy: 112,
    labelDx: -86,
    labelDy: -4,
  },
  vasp: {
    ...SLOT_GEOMETRY.vasp,
    cx: 486,
    cy: 112,
    labelDx: 88,
    labelDy: -4,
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
