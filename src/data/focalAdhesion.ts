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
  /** Optional targeted explanation shown if the student selects this wrong choice */
  feedback?: string;
}

export interface ComponentQuiz {
  componentId: ComponentId;
  robotPrompt: string;
  roleQuestion: {
    prompt: string;
    correctRole: ProteinRole;
    explanation: string;
    /** Optional targeted hint shown per wrong role selection */
    wrongRoleFeedback?: Partial<Record<ProteinRole, string>>;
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
    cx: 382,
    cy: 424,
    hitW: 72,
    hitH: 164,
    labelDx: -94,
    labelDy: 34,
    accentColor: "#38BDF8",
  },
  "beta-integrin": {
    cx: 454,
    cy: 422,
    hitW: 84,
    hitH: 164,
    labelDx: 66,
    labelDy: 56,
    accentColor: "#E879F9",
  },
  paxillin: {
    cx: 530,
    cy: 346,
    hitW: 80,
    hitH: 54,
    labelDx: -4,
    labelDy: 48,
    accentColor: "#FB7185",
  },
  fak: {
    cx: 624,
    cy: 330,
    hitW: 66,
    hitH: 58,
    labelDx: 0,
    labelDy: -44,
    accentColor: "#FB923C",
  },
  src: {
    cx: 710,
    cy: 334,
    hitW: 64,
    hitH: 58,
    labelDx: 0,
    labelDy: 48,
    accentColor: "#34D399",
  },
  talin: {
    cx: 432,
    cy: 236,
    hitW: 70,
    hitH: 204,
    labelDx: -94,
    labelDy: -14,
    accentColor: "#FBBF24",
  },
  vinculin: {
    cx: 524,
    cy: 222,
    hitW: 70,
    hitH: 126,
    labelDx: 84,
    labelDy: -68,
    accentColor: "#2DD4BF",
  },
  p130cas: {
    cx: 694,
    cy: 226,
    hitW: 96,
    hitH: 66,
    labelDx: 0,
    labelDy: -44,
    accentColor: "#C4B5FD",
  },
  zyxin: {
    cx: 344,
    cy: 112,
    hitW: 66,
    hitH: 60,
    labelDx: -86,
    labelDy: 0,
    accentColor: "#A78BFA",
  },
  vasp: {
    cx: 524,
    cy: 112,
    hitW: 72,
    hitH: 66,
    labelDx: 0,
    labelDy: -46,
    accentColor: "#A3E635",
  },
};

/**
 * Tightly docked biological positions matching Wehrle-Haller (2012) & Kanchanawong (2010):
 * β-integrin's extended curved cytoplasmic shelf anchors Talin + Paxillin, with Paxillin
 * bridging directly to FAK–Src while Vinculin rests unbound until tension unfolds Talin.
 */
export const DOCKED_GEOMETRY: Record<ComponentId, SlotGeometry> = {
  "alpha-integrin": {
    ...SLOT_GEOMETRY["alpha-integrin"],
    cx: 414,
    cy: 424,
    hitW: 44,
    labelDx: -100,
    labelDy: 36,
  },
  "beta-integrin": {
    ...SLOT_GEOMETRY["beta-integrin"],
    cx: 438,
    cy: 422,
    hitW: 54,
    labelDx: 88,
    labelDy: 56,
  },
  paxillin: {
    ...SLOT_GEOMETRY.paxillin,
    cx: 488,
    cy: 346,
    hitW: 58,
    hitH: 44,
    labelDx: -2,
    labelDy: 48,
  },
  fak: {
    ...SLOT_GEOMETRY.fak,
    cx: 536,
    cy: 334,
    hitW: 44,
    hitH: 44,
    labelDx: 66,
    labelDy: 56,
  },
  src: {
    ...SLOT_GEOMETRY.src,
    cx: 578,
    cy: 332,
    hitW: 44,
    hitH: 44,
    labelDx: 98,
    labelDy: 2,
  },
  talin: {
    ...SLOT_GEOMETRY.talin,
    cx: 438,
    cy: 222,
    hitW: 46,
    scaleY: 1.32,
    labelDx: -102,
    labelDy: -6,
  },
  vinculin: {
    ...SLOT_GEOMETRY.vinculin,
    cx: 524,
    cy: 176,
    hitW: 48,
    hitH: 96,
    labelDx: 92,
    labelDy: 0,
  },
  p130cas: {
    ...SLOT_GEOMETRY.p130cas,
    cx: 582,
    cy: 274,
    hitW: 56,
    hitH: 38,
    labelDx: 108,
    labelDy: -8,
  },
  zyxin: {
    ...SLOT_GEOMETRY.zyxin,
    cx: 368,
    cy: 100,
    hitW: 48,
    hitH: 48,
    labelDx: -88,
    labelDy: 4,
  },
  vasp: {
    ...SLOT_GEOMETRY.vasp,
    cx: 416,
    cy: 100,
    hitW: 48,
    hitH: 48,
    labelDx: 0,
    labelDy: -52,
  },
};

export type TensionPhase =
  | "off"
  | "pull"
  | "unfold"
  | "dock"
  | "phosphorylate"
  | "steady";

/**
 * Dynamic physical docking coordinates during the choreographed Tension sequence.
 * - Vinculin glides left to nestle naturally into Talin's unfolded rod contour.
 * - Src performs a clean 2-stop kinase relay: FAK -> Vinculin ("dock") -> stretched p130Cas ("phosphorylate"/"steady").
 */
export const VINCULIN_DOCKED_TENSION_EXPLODED: SlotGeometry = {
  ...SLOT_GEOMETRY.vinculin,
  cx: 465,
  cy: 214,
  labelDx: 88,
  labelDy: -64,
};

export const VINCULIN_DOCKED_TENSION_DOCKED: SlotGeometry = {
  ...DOCKED_GEOMETRY.vinculin,
  cx: 471,
  cy: 198,
  labelDx: 96,
  labelDy: -34,
};

export const SRC_AT_VINCULIN_EXPLODED: SlotGeometry = {
  ...SLOT_GEOMETRY.src,
  cx: 524,
  cy: 236,
  labelDx: 66,
  labelDy: 42,
};

export const SRC_AT_VINCULIN_DOCKED: SlotGeometry = {
  ...DOCKED_GEOMETRY.src,
  cx: 528,
  cy: 214,
  labelDx: 92,
  labelDy: 6,
};

export const SRC_AT_CAS_EXPLODED: SlotGeometry = {
  ...SLOT_GEOMETRY.src,
  cx: 620,
  cy: 248,
  labelDx: 0,
  labelDy: 46,
};

export const SRC_AT_CAS_DOCKED: SlotGeometry = {
  ...DOCKED_GEOMETRY.src,
  cx: 624,
  cy: 298,
  labelDx: 94,
  labelDy: 18,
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
