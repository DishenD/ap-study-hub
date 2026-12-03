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
  /** Heading and one-line description of the free-response part, when it isn't "Section II, 4 questions". */
  frqTitle?: string;
  frqSummary?: string;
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

  // AP World History: Modern, May 2027 format (College Board exam page and
  // "AP History Exam Updates"): Section I Part A 55 MCQ / 55 min (40%);
  // Part B 3 required SAQs / 40 min (20%), each with a source (1 secondary
  // text, 1 primary text, 1 non-text); Section II 1 DBQ with 7 documents
  // (60 min incl. 15-min reading, 25%) and 1 required LEQ (40 min, 15%).
  "world-history": {
    summary:
      "55 multiple choice in 55 min, 3 short answers in 40 min, then a DBQ and a long essay in 100 min",
    parts: [
      {
        title: "Section I, Part A — Multiple choice",
        mcq: 55,
        minutes: 55,
        note: "Questions come in sets of 2–4 that share a source, like the real exam. One minute per question. No feedback until the end.",
      },
    ],
    frqMinutes: 140,
    frqTitle: "Section I, Part B and Section II — Writing",
    frqSummary:
      "Then the writing: 3 short-answer questions in 40 minutes (Section I, Part B), and in Section II a document-based question (60 minutes, including 15 to read the documents) and a long essay (40 minutes).",
    frqNote:
      "Short answers: write 1–3 sentences per part, and answer every part. Starting in May 2027 all three are required and each has a source: a historian's argument, a primary text, then a chart, map or image. DBQ (7 points) and long essay (6 points) are scored with the College Board's rubrics, which did not change for 2027.",
    released: [
      ...[2026, 2025, 2024, 2023].flatMap((y) => {
        const yy = String(y).slice(2);
        const slug = y === 2024 ? "world-history" : "world-history-modern";
        const sets = y === 2026 ? [""] : ["-set-1", "-set-2"];
        return sets.map((set) => ({
          title: `${y} AP World History: Modern free-response questions${set ? ` (Set ${set.slice(-1)})` : ""}`,
          url: `https://apcentral.collegeboard.org/media/pdf/ap${yy}-frq-${slug}${set}.pdf`,
          source: "College Board",
          kind: "official" as const,
          note:
            "Real SAQs, DBQ and LEQs (the pre-2027 format had a choice of SAQ and LEQ; just do one of each). Scoring guidelines: " +
            `apcentral.collegeboard.org/media/pdf/ap${yy}-sg-world-history-modern${set}.pdf`,
        }));
      }),
      {
        title: "All past AP World History exam questions, with sample essays",
        url: "https://apcentral.collegeboard.org/courses/ap-world-history/exam/past-exam-questions",
        source: "College Board",
        kind: "official" as const,
        note: "Every year back to 2017, with real student answers at each score and the readers' comments on why they earned each point.",
      },
    ],
  },
};
