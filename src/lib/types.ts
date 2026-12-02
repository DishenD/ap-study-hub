// The shapes of everything on the site. When we move to Supabase, each of
// these becomes a database table with the same fields.

export type CourseId = "physics-1" | "precalc" | "statistics" | "world-history";

export interface Course {
  id: CourseId;
  name: string;
  short: string; // e.g. "Physics 1"
  tagline: string;
  accent: string; // CSS color for this course
  units: Unit[];
}

export interface Unit {
  id: string; // "unit-1"
  number: number;
  title: string;
  examWeight?: string; // "10–15%"
  lessons: Lesson[]; // empty = content not written yet
  reviewVideos?: Video[]; // whole-unit review videos
  /** Real College Board questions for this unit (released FRQs, AP Classroom). */
  collegeBoard?: Resource[];
  /** Extra whole-unit practice, e.g. review packets with answer keys. */
  practice?: Resource[];
}

export interface Lesson {
  id: string; // "1-1"
  code: string; // "1.1" — the College Board topic number
  title: string;
  summary: string;
  notes: NoteBlock[];
  definitions: Definition[];
  videos: Video[];
  resources: Resource[];
}

export type NoteBlock =
  | { type: "h"; text: string }
  | { type: "p"; text: string }
  | { type: "eq"; text: string; label?: string }
  | { type: "list"; items: string[] }
  | { type: "analogy"; text: string }
  | { type: "mistake"; text: string };

export interface Definition {
  term: string;
  meaning: string;
}

export interface Video {
  youtubeId: string;
  title: string;
  channel: string;
  note?: string;
}

export interface Resource {
  title: string;
  url: string;
  source: string;
  kind: "official" | "textbook" | "simulation" | "article" | "practice";
  note?: string;
}

// ---------- Questions ----------

export type Difficulty = "easy" | "medium" | "hard";
export type ReviewStatus = "unreviewed" | "verified" | "needs-correction";

export interface Choice {
  id: string; // "a", "b", ...
  text: string;
}

interface QuestionBase {
  id: string;
  courseId: CourseId;
  unitId: string;
  lessonId: string;
  difficulty: Difficulty;
  prompt: string;
  explanation: string;
  tags: string[];
  graph?: GraphSpec;
  table?: DataTable; // a data table shown under the prompt
  /** Written in AP exam style (4 choices, exam-like wording). Unit tests and
   *  the practice exam draw only from these. Others are skill drills. */
  ap?: boolean;
  /** Precalculus: true = graphing calculator section (Part B); false/absent = no calculator. */
  calc?: boolean;
  source: string; // provenance: where the question came from
  reviewStatus: ReviewStatus;
}

export interface McqQuestion extends QuestionBase {
  kind: "mcq";
  choices: Choice[];
  answer: string; // choice id
}

export interface MultiQuestion extends QuestionBase {
  kind: "multi";
  choices: Choice[];
  answer: string[]; // every correct choice id
}

export interface NumericQuestion extends QuestionBase {
  kind: "numeric";
  answer: number;
  unit: string; // "m/s"
  tolerance?: number; // fraction, default 0.02 (2%)
}

export type Question = McqQuestion | MultiQuestion | NumericQuestion;

export interface DataTable {
  headers: string[];
  rows: string[][];
}

// ---------- Free-response questions ----------

/** Free-response types, in exam order for each course.
 *  Physics 1: MR, TBR, LAB, QQT. Precalculus: FC, NPC, PC, SM (6 points each). */
export type FrqType = "MR" | "TBR" | "LAB" | "QQT" | "FC" | "NPC" | "PC" | "SM";

export const frqTypeInfo: Record<
  FrqType,
  { name: string; points: number; minutes: string; calc?: boolean }
> = {
  MR: { name: "Mathematical Routines", points: 10, minutes: "20–25" },
  TBR: {
    name: "Translation Between Representations",
    points: 12,
    minutes: "25–30",
  },
  LAB: {
    name: "Experimental Design and Analysis",
    points: 10,
    minutes: "25–30",
  },
  QQT: {
    name: "Qualitative/Quantitative Translation",
    points: 8,
    minutes: "15–20",
  },
  FC: {
    name: "Function Concepts (graphing calculator)",
    points: 6,
    minutes: "about 17",
    calc: true,
  },
  NPC: {
    name: "Modeling a Non-Periodic Context (graphing calculator)",
    points: 6,
    minutes: "about 17",
    calc: true,
  },
  PC: {
    name: "Modeling a Periodic Context (no calculator)",
    points: 6,
    minutes: "about 17",
    calc: false,
  },
  SM: {
    name: "Symbolic Manipulations (no calculator)",
    points: 6,
    minutes: "about 17",
    calc: false,
  },
};

/** Free-response order on each course's exam. */
export const frqOrder: Partial<Record<CourseId, FrqType[]>> = {
  "physics-1": ["MR", "TBR", "LAB", "QQT"],
  precalc: ["FC", "NPC", "PC", "SM"],
};

export interface FrqPart {
  label: string; // "A", "B i", ...
  prompt: string;
  /** One entry per scoring point, worded like an AP scoring guide. */
  points: string[];
  example: string; // a full-credit example response
}

export interface Frq {
  id: string;
  courseId: CourseId;
  unitIds: string[]; // units this question draws on (first = main unit)
  type: FrqType;
  title: string;
  setup: string[]; // paragraphs describing the scenario
  table?: DataTable;
  graph?: GraphSpec;
  parts: FrqPart[];
  source: string;
  reviewStatus: ReviewStatus;
}

// A line graph drawn as SVG (for graph-interpretation questions).
export interface GraphSpec {
  xLabel: string;
  yLabel: string;
  xMin?: number; // default 0
  xMax: number;
  yMin: number;
  yMax: number;
  xStep: number;
  yStep: number;
  points: [number, number][]; // the main curve (may be empty)
  /** More curves or pieces of a curve (e.g. the branches of a rational function). */
  series?: [number, number][][];
  /** Dashed lines, e.g. asymptotes or a midline. */
  dashed?: { x?: number[]; y?: number[] };
  /** Marked points. open = hollow circle (a hole); label shown next to it. */
  dots?: { x: number; y: number; label?: string; open?: boolean }[];
  /** Custom tick labels for the x-axis, e.g. "π/2" at 1.5708. */
  xTickLabels?: { x: number; label: string }[];
}
