import type { CourseId, Resource } from "./types";

// Real exam formats, from each course's College Board Course and Exam Description.

export interface McqPart {
  title: string;
  mcq: number;
  minutes: number;
  /** Precalculus only: true = graphing calculator part, false = no calculator. */
  calc?: boolean;
  note: string;
}

export interface ExamFormat {
  summary: string; // one line for the course page
  parts: McqPart[];
  frqMinutes: number;
  frqNote: string;
  released: Resource[];
}

const sg = (slug: string, y: number) =>
  `apcentral.collegeboard.org/media/pdf/ap${String(y).slice(2)}-sg-${slug}.pdf`;

export const examFormats: Partial<Record<CourseId, ExamFormat>> = {
  // AP Physics 1 CED (2026): 42 MCQ in 85 min; 4 FRQ in 95 min.
  "physics-1": {
    summary: "42 multiple choice in 85 min + 4 free response in 95 min",
    parts: [
      {
        title: "Section I — Multiple choice",
        mcq: 42,
        minutes: 85,
        note: "No feedback until the end, like the real exam. A calculator and the AP equation sheet are allowed.",
      },
    ],
    frqMinutes: 95,
    frqNote:
      "Four questions, one of each type, in exam order: Mathematical Routines, Translation Between Representations, Experimental Design and Analysis, Qualitative/Quantitative Translation.",
    released: [2026, 2025, 2024, 2023].map((y) => ({
      title: `${y} AP Physics 1 free-response questions + scoring guidelines`,
      url: `https://apcentral.collegeboard.org/media/pdf/ap${String(y).slice(2)}-frq-physics-1.pdf`,
      source: "College Board",
      kind: "official" as const,
      note:
        (y >= 2025
          ? "Current exam format (MR, TBR, LAB, QQT). "
          : "Older 5-question format, but the physics is the same. ") +
        "Scoring guidelines: " +
        sg("physics-1", y),
    })),
  },

  // AP Precalculus CED (effective Fall 2026, first used on the May 2027 exam):
  // Section I Part A 29 MCQ / 65 min, no calculator; Part B 13 MCQ / 40 min,
  // graphing calculator. Section II: 4 six-point FRQs, Part A (Q1–2) with a
  // graphing calculator in 35 min, Part B (Q3–4) without in 35 min.
  precalc: {
    summary:
      "29 no-calculator + 13 calculator multiple choice in 105 min, then 4 free response in 70 min",
    parts: [
      {
        title: "Section I, Part A — No calculator",
        mcq: 29,
        minutes: 65,
        calc: false,
        note: "No calculator on this part. No feedback until the end, like the real exam.",
      },
      {
        title: "Section I, Part B — Graphing calculator required",
        mcq: 13,
        minutes: 40,
        calc: true,
        note: "Use a graphing calculator (radian mode) or Desmos. Only some of these questions need it.",
      },
    ],
    frqMinutes: 70,
    frqNote:
      "Questions 1–2 use a graphing calculator (35 min); questions 3–4 do not (35 min). Each is worth 6 points. Show your work: answers without supporting work may not earn credit.",
    released: [2026, 2025, 2024].map((y) => ({
      title: `${y} AP Precalculus free-response questions + scoring guidelines`,
      url: `https://apcentral.collegeboard.org/media/pdf/ap${String(y).slice(2)}-frq-precalculus.pdf`,
      source: "College Board",
      kind: "official" as const,
      note:
        "Same 4 question types. For May 2027 the College Board adjusted questions 1–2 slightly and changed the timing, so these are still the best real practice. Scoring guidelines: " +
        sg("precalculus", y),
    })),
  },
};
