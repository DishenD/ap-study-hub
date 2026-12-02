import type {
  DataTable,
  Difficulty,
  GraphSpec,
  McqQuestion,
  NumericQuestion,
  Resource,
  Video,
} from "@/lib/types";
import { balanceChoices, res, vid, type Letter } from "../shared";
import { flippedMath } from "./flipped-math";

export {
  analogy,
  eq,
  fnGraph,
  h,
  list,
  mistake,
  p,
  plot,
  res,
  vid,
} from "../shared";

export const FM = "Flipped Math";
export const OCT = "The Organic Chemistry Tutor";
export const KHAN = "Khan Academy";
export const BP = "Bryan Passwater";

const FM_SITE = "https://precalculus.flippedmath.com/";
const FM_FILES = FM_SITE + "uploads/1/1/3/0/11305589/";

/** The Flipped Math lesson video(s) for a CED topic, e.g. "1-7" (1.7A and 1.7B). */
export const flippedVideos = (topic: string): Video[] =>
  (flippedMath[topic] ?? []).flatMap((pg) =>
    pg.videos.map((id, i) =>
      vid(
        id,
        pg.title + (pg.videos.length > 1 ? ` (part ${i + 1})` : ""),
        FM,
        "The lesson video that goes with the Flipped Math notes packet below.",
      ),
    ),
  );

/** Flipped Math notes, worked solutions and practice assignments for a topic. */
export const flippedPractice = (topic: string): Resource[] =>
  (flippedMath[topic] ?? []).flatMap((pg) => {
    const name = pg.title.replace(/^(\d+\.\d+\.?[A-Z]?)\s+/, "$1 — ");
    const out: Resource[] = [
      res(
        `Flipped Math ${name}: lesson page`,
        FM_SITE + pg.slug + ".html",
        "Flipped Math",
        "practice",
        "Video, notes and every practice file for this lesson in one place.",
      ),
    ];
    pg.packet.forEach((f) =>
      out.push(
        res(
          `Flipped Math ${name}: notes + practice packet (PDF)`,
          FM_FILES + f,
          "Flipped Math",
          "practice",
          "Fill-in notes, worked examples, then practice problems. Check yourself with the solutions below.",
        ),
      ),
    );
    pg.solutions.forEach((f) =>
      out.push(
        res(
          `Flipped Math ${name}: worked solutions (PDF)`,
          FM_FILES + f,
          "Flipped Math",
          "practice",
          "The answer key for the packet, with work shown.",
        ),
      ),
    );
    pg.extra.forEach((f, i) =>
      out.push(
        res(
          `Flipped Math ${name}: extra practice ${pg.extra.length > 1 ? i + 1 : ""} (PDF)`.replace(
            "  ",
            " ",
          ),
          FM_FILES + f,
          "Flipped Math",
          "practice",
          "More problems on the same skills (the “corrective assignment” teachers give before a retake).",
        ),
      ),
    );
    return out;
  });

/** Flipped Math unit review packets ("1a", "1b", ...). */
export const flippedReview = (part: string): Resource[] =>
  (flippedMath[`review-${part}`] ?? []).flatMap((pg) => [
    ...pg.packet.map((f) =>
      res(
        `Flipped Math ${pg.title} (PDF)`,
        FM_FILES + f,
        "Flipped Math",
        "practice",
        "A full review packet for this half of the unit.",
      ),
    ),
    ...pg.solutions.map((f) =>
      res(
        `Flipped Math ${pg.title}: solutions (PDF)`,
        FM_FILES + f,
        "Flipped Math",
        "practice",
      ),
    ),
    ...pg.extra.map((f) =>
      res(
        `Flipped Math ${pg.title}: extra practice (PDF)`,
        FM_FILES + f,
        "Flipped Math",
        "practice",
      ),
    ),
  ]);

export const ced = res(
  "AP Precalculus Course and Exam Description (PDF, effective Fall 2026)",
  "https://apcentral.collegeboard.org/media/pdf/ap-precalculus-course-and-exam-description.pdf",
  "College Board",
  "official",
  "The official list of what can be tested, with sample exam questions and scoring guides near the end.",
);

export const textbook = (chapters: string) =>
  res(
    "Precalculus 2e — free textbook",
    "https://openstax.org/details/books/precalculus-2e",
    "OpenStax (CC BY 4.0)",
    "textbook",
    chapters +
      " Each section ends with practice problems; odd answers are in the back.",
  );

const KHAN_UNITS: Record<number, string> = {
  1: "https://www.khanacademy.org/math/ap-precalculus/xe322600f784e4778:polynomial-and-rational-functions",
  2: "https://www.khanacademy.org/math/ap-precalculus/xe322600f784e4778:exponential-and-logarithmic-functions",
  3: "https://www.khanacademy.org/math/ap-precalculus/xe322600f784e4778:trigonometric-and-polar-functions",
  4: "https://www.khanacademy.org/math/ap-precalculus",
};

export const khan = (unit: number) =>
  res(
    `Khan Academy — AP Precalculus Unit ${unit} practice`,
    KHAN_UNITS[unit],
    "Khan Academy",
    "practice",
    unit === 4
      ? "Open Unit 4 from the course page. Free practice sets that check each answer, plus quizzes and a unit test."
      : "Free practice sets that check each answer, plus quizzes and a unit test, organized by the same topic numbers.",
  );

export const desmos = res(
  "Desmos graphing calculator",
  "https://www.desmos.com/calculator",
  "Desmos",
  "simulation",
  "Graph anything in this lesson and drag sliders to see how each number changes the graph. Desmos is also built into the AP exam app.",
);

export const pauls = (path: string, name: string, note?: string) =>
  res(
    `Paul's Online Math Notes — ${name}`,
    `https://tutorial.math.lamar.edu/${path}`,
    "Paul Dawkins, Lamar University",
    "practice",
    note ?? "Clear notes plus practice problems with full worked solutions.",
  );

/** A released College Board free-response question, with its scoring guide. */
export const releasedFrq = (
  year: number,
  q: number,
  what: string,
): Resource => {
  const yy = String(year).slice(2);
  return res(
    `${year} AP Precalculus FRQ, Question ${q} — ${what}`,
    `https://apcentral.collegeboard.org/media/pdf/ap${yy}-frq-precalculus.pdf`,
    "College Board",
    "official",
    `Scoring guide: apcentral.collegeboard.org/media/pdf/ap${yy}-sg-precalculus.pdf (Question ${q}).`,
  );
};

export const apClassroom = (unit: number) =>
  res(
    `AP Classroom — Unit ${unit} Progress Check and Topic Questions`,
    "https://apclassroom.collegeboard.org",
    "College Board",
    "official",
    `The College Board's own unit questions. Your teacher has to unlock them; ask for the Unit ${unit} Progress Check (MCQ and FRQ).`,
  );

// ---------- Questions ----------

const SOURCE_AP =
  "Original AP-style question, written for StudyHub from the AP Precalculus CED (Fall 2026) learning objectives";
const SOURCE_DRILL =
  "Original practice problem, written for StudyHub; answer checked by computer";

export interface ApSpec {
  id: string;
  lesson: string;
  d: Difficulty;
  q: string;
  c: [string, string, string, string];
  a: Letter;
  why: string;
  tags: string[];
  /** Graphing calculator part of the exam (Part B). */
  calc?: boolean;
  graph?: GraphSpec;
  table?: DataTable;
}

/** Makes an AP-style 4-choice question for one unit of AP Precalculus. */
export const apMaker =
  (unitId: string) =>
  (spec: ApSpec): McqQuestion => {
    const s = { ...spec, ...balanceChoices(spec.id, spec.c, spec.a, true) };
    return {
      id: s.id,
      courseId: "precalc",
      unitId,
      lessonId: s.lesson,
      difficulty: s.d,
      kind: "mcq",
      ap: true,
      calc: s.calc || undefined,
      prompt: s.q,
      choices: s.c.map((text, i) => ({ id: "abcd"[i], text })),
      answer: s.a,
      explanation: s.why,
      tags: s.tags,
      graph: s.graph,
      table: s.table,
      source: SOURCE_AP,
      reviewStatus: "unreviewed",
    };
  };

export interface DrillSpec {
  id: string;
  lesson: string;
  d: Difficulty;
  q: string;
  /** The exact answer; the site accepts answers within the tolerance. */
  ans: number;
  unit?: string;
  /** Fraction of the answer allowed as error (default 0.01 = 1%). */
  tol?: number;
  why: string;
  tags: string[];
  graph?: GraphSpec;
  table?: DataTable;
}

/** Makes a type-in-the-number practice problem. */
export const drillMaker =
  (unitId: string) =>
  (s: DrillSpec): NumericQuestion => ({
    id: s.id,
    courseId: "precalc",
    unitId,
    lessonId: s.lesson,
    difficulty: s.d,
    kind: "numeric",
    prompt: s.q,
    answer: s.ans,
    unit: s.unit ?? "",
    tolerance: s.tol ?? 0.01,
    explanation: s.why,
    tags: s.tags,
    graph: s.graph,
    table: s.table,
    source: SOURCE_DRILL,
    reviewStatus: "unreviewed",
  });
