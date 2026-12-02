import type {
  DataTable,
  Difficulty,
  GraphSpec,
  McqQuestion,
  Resource,
} from "@/lib/types";
import { balanceChoices, res, type Letter } from "../shared";

export { analogy, eq, h, list, mistake, p, res, vid } from "../shared";

export const OCT = "The Organic Chemistry Tutor";
export const BETH = "Physics with Beth and Beth";
export const TSAO = "Allen Tsao The STEM Coach";
export const FP = "Flipping Physics";

export const ced = res(
  "AP Physics 1 Course and Exam Description (PDF)",
  "https://apcentral.collegeboard.org/media/pdf/ap-physics-1-course-and-exam-description.pdf",
  "College Board",
  "official",
  "The official list of what can be tested, with sample exam questions near the end.",
);

export const textbook = (chapters: string) =>
  res(
    "College Physics for AP Courses 2e — free textbook",
    "https://openstax.org/details/books/college-physics-ap-courses-2e",
    "OpenStax (CC BY 4.0)",
    "textbook",
    chapters,
  );

export const phet = (slug: string, name: string, note?: string) =>
  res(
    `${name} — PhET simulation`,
    `https://phet.colorado.edu/en/simulations/${slug}`,
    "PhET, University of Colorado Boulder",
    "simulation",
    note,
  );

export const physicsClassroom = (path: string, name: string, note?: string) =>
  res(
    `Physics Classroom — ${name}`,
    `https://www.physicsclassroom.com/class/${path}`,
    "The Physics Classroom",
    "article",
    note,
  );

/** A released College Board free-response question, with its scoring guide. */
export const releasedFrq = (
  year: number,
  q: number,
  what: string,
): Resource => {
  const yy = String(year).slice(2);
  return res(
    `${year} AP Physics 1 FRQ, Question ${q} — ${what}`,
    `https://apcentral.collegeboard.org/media/pdf/ap${yy}-frq-physics-1.pdf`,
    "College Board",
    "official",
    `Scoring guide: apcentral.collegeboard.org/media/pdf/ap${yy}-sg-physics-1.pdf (Question ${q}).` +
      (year < 2025
        ? " Older exam format, same physics."
        : " Current exam format."),
  );
};

export const apClassroom = (unit: number) =>
  res(
    `AP Classroom — Unit ${unit} Progress Check and Topic Questions`,
    "https://apclassroom.collegeboard.org",
    "College Board",
    "official",
    "The College Board's own unit questions. Your teacher has to unlock them; ask for the Unit " +
      unit +
      " Progress Check (MCQ and FRQ).",
  );

// ---------- AP-style questions ----------

export interface ApSpec {
  id: string;
  lesson: string;
  d: Difficulty;
  q: string;
  c: [string, string, string, string];
  a: Letter;
  why: string;
  tags: string[];
  graph?: GraphSpec;
  table?: DataTable;
}

/** Makes an AP-style 4-choice question for one unit of AP Physics 1. */
export const apMaker =
  (unitId: string) =>
  (spec: ApSpec): McqQuestion => {
    const s = { ...spec, ...balanceChoices(spec.id, spec.c, spec.a) };
    return {
      id: s.id,
      courseId: "physics-1",
      unitId,
      lessonId: s.lesson,
      difficulty: s.d,
      kind: "mcq",
      ap: true,
      prompt: s.q,
      choices: s.c.map((text, i) => ({ id: "abcd"[i], text })),
      answer: s.a,
      explanation: s.why,
      tags: s.tags,
      graph: s.graph,
      table: s.table,
      source:
        "Original AP-style question, written for StudyHub from the AP Physics 1 CED (2026) learning objectives",
      reviewStatus: "unreviewed",
    };
  };
