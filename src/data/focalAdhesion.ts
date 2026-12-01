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
  /** Accent color used for glow, badge, and tray card */
  accentColor: string;
}

export const STAGE_WIDTH = 960;
export const STAGE_HEIGHT = 620;

export const SLOT_GEOMETRY: Record<ComponentId, SlotGeometry> = {
  "alpha-integrin": {
    cx: 410,
    cy: 422,
    hitW: 92,
    hitH: 175,
    labelDx: -84,
    labelDy: 34,
    accentColor: "#38BDF8",
  },
  "beta-integrin": {
    cx: 472,
    cy: 420,
    hitW: 92,
    hitH: 175,
    labelDx: 84,
    labelDy: 34,
    accentColor: "#E879F9",
  },
  paxillin: {
    cx: 332,
    cy: 342,
    hitW: 112,
    hitH: 86,
    labelDx: -90,
    labelDy: -18,
    accentColor: "#FB7185",
  },
  fak: {
    cx: 548,
    cy: 342,
    hitW: 112,
    hitH: 86,
    labelDx: 90,
    labelDy: -18,
    accentColor: "#FB923C",
  },
  talin: {
    cx: 448,
    cy: 244,
    hitW: 98,
    hitH: 192,
    labelDx: -86,
    labelDy: -8,
    accentColor: "#FBBF24",
  },
  vinculin: {
    cx: 506,
    cy: 238,
    hitW: 96,
    hitH: 114,
    labelDx: 88,
    labelDy: -4,
    accentColor: "#2DD4BF",
  },
  p130cas: {
    cx: 628,
    cy: 244,
    hitW: 118,
    hitH: 102,
    labelDx: 0,
    labelDy: 56,
    accentColor: "#C4B5FD",
  },
  zyxin: {
    cx: 368,
    cy: 124,
    hitW: 108,
    hitH: 88,
    labelDx: -86,
    labelDy: 4,
    accentColor: "#A78BFA",
  },
  vasp: {
    cx: 530,
    cy: 124,
    hitW: 108,
    hitH: 88,
    labelDx: 86,
    labelDy: 4,
    accentColor: "#A3E635",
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
