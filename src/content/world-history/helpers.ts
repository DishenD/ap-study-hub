import type {
  Difficulty,
  Frq,
  FrqDocument,
  FrqPart,
  FrqType,
  McqQuestion,
  Resource,
  Stimulus,
  Video,
} from "@/lib/types";
import { balanceChoices, res, type Letter } from "../shared";
import { apClassroomVideos } from "./ap-classroom";
import { skillVideos, topicVideos } from "./videos";

export { analogy, h, list, mistake, p, res, vid } from "../shared";

// ---------- APWH at the Ridge (Mrs. Raby, Peachtree Ridge HS) ----------
// sites.google.com/g.gcpsk12.org/prhsapwh — review slides, Blookets, video
// lists and cheat sheets for every unit. Links copied from the site on 2026-12-02.

export const RIDGE_SITE = "https://sites.google.com/g.gcpsk12.org/prhsapwh";

const slides = (id: string) =>
  `https://docs.google.com/presentation/d/e/${id}/pub?start=false&loop=false&delayms=3000`;
const drive = (id: string) =>
  `https://drive.google.com/file/d/${id}/view?usp=sharing`;
const blooket = (id: string) => `https://dashboard.blooket.com/set/${id}`;

interface RidgeUnit {
  page: string;
  slides: { title: string; id: string }[];
  blooket: string;
  sheets: string[];
}

const ridgeUnits: Record<number, RidgeUnit> = {
  1: {
    page: "unit-1",
    slides: [
      {
        title: "Unit 1 review slides",
        id: "2PACX-1vToKJEV_3Nllf0-QVVE_6t_Z_AOGEazfiRKx8WR-VTiizICULGrYK8onUyLzbDphVnpHBDwwfMtA2mj",
      },
    ],
    blooket: "60798e43e164ee0022b16f38",
    sheets: ["1HWFDib1aVSYcv8hpqMKXbwBNgVvMDGdO", "1Wfwf1duXZBotsDoLXskoCa0qnHcfR3wK"],
  },
  2: {
    page: "unit-2",
    slides: [
      {
        title: "Unit 2 review slides",
        id: "2PACX-1vSMVwEz29pGX9n10-65NVgJnKSaYb116SA7hfPrL3Z8EKAeSoiG5Yhsgsni4Xlrfkd041zS3kRm40Fo",
      },
    ],
    blooket: "60798e43e164ee0022b16f38",
    sheets: ["1-cRme6TLZeCAtYkQde6xJDFjSwJG-Os6"],
  },
  3: {
    page: "unit-3",
    slides: [
      {
        title: "Unit 3 review slides",
        id: "2PACX-1vRfcYjkNCvaZKTyatMeARpVlyozo6WqlTHv_vflv-JSmD5WD6V4ur7QJjyJGe5L1UHEHE-Iqi4S3Had",
      },
    ],
    blooket: "60798f0514b875001bc6827d",
    sheets: ["1eYuJwlLrF61-rGiNJLdi_G9BHl-T7Ul7"],
  },
  4: {
    page: "unit-4",
    slides: [
      {
        title: "Unit 4 review slides",
        id: "2PACX-1vSYEGjDv18stVyAFrapf_0ahWdhecutlmApUM78CLHkOZMAPoH0DBmzOZkJBOQbCyGxB0OEEro2Dy4U",
      },
    ],
    blooket: "60798ee4125f3e001b9bd478",
    sheets: ["1Po1JaH2elNbClETWXd6drwJeMQxu9yPt"],
  },
  5: {
    page: "unit-5",
    slides: [
      {
        title: "Unit 5 review slides",
        id: "2PACX-1vS-Q1ZqyRU6_vUY7AM3GBF7oA_G5FwVHrsVfgfwJ9Nm8jSgqs73eOOO834heYQPiU5_ximfFIPgMoGs",
      },
    ],
    blooket: "60798feab64e390021016b6f",
    sheets: ["1XMsmYuddd6-PXdVT-6gS_N8DL3kkYrY_"],
  },
  6: {
    page: "unit-6",
    slides: [
      {
        title: "Unit 6 review slides",
        id: "2PACX-1vTkeGR9YuedVVtDeVCyTNp-jVfF5KU3XB1cPwf34PFtdoFfIUqM3IMDIZN5wBQrCf-I4yfuYh65vbrh",
      },
    ],
    blooket: "6033dd2ce943ce0016865352",
    sheets: ["131XU2EHr4-WGkBvhl-dFuOBs97Z04EgY"],
  },
  7: {
    page: "unit-7",
    slides: [
      {
        title: "Unit 7 review slides",
        id: "2PACX-1vSJVNQE3DFMaf-tl9jsL2UsTRc8a4meu4I4bpDJIVTuwXR0aow1gTZ7qzHVwL6UHXpZOtgcFQYELJdy",
      },
    ],
    blooket: "60589fa9a3df0c0022c0a43e",
    sheets: ["10MKn3LtDnuACF1DEc9P42YtGgxCe8UMl", "1BeaCX1lhCAiv5cb3ITy-31K0XNnhA5Lk"],
  },
  8: {
    page: "unit-8",
    slides: [
      {
        title: "Unit 8 review slides",
        id: "2PACX-1vTf_e0iS6mUgpjcQ-AQZOWV8iKUT316xqvyJBcNeS5IPwfrtkFr85cG5eUHrKe65qKYUrNxJ8eDMPgx",
      },
    ],
    blooket: "6080501b461dd6001d661619",
    sheets: ["16GOu_1Eeww5MWMeGvsmo0G0eQnrg7BKQ", "1Dq8MkS6496OfQl_PloE3CYyAEvXNsr53"],
  },
  9: {
    page: "unit-9",
    slides: [
      {
        title: "Unit 9 review slides — Economy",
        id: "2PACX-1vRmxq0SSwKyirDxSdml-XAIMtk72oH_tNNVOUhpOuD2luMfWMLv17TiMWsX-LROjLQiaehJ4Zp399MZ",
      },
      {
        title: "Unit 9 review slides — Environment",
        id: "2PACX-1vQHdYjaTJtrxecrKeHwrMT25kUz9ZHv-mGyzRPOLeVBvdjfwNI5P8HZaOV6ioeIm9dPNf1VyQOjKcrm",
      },
    ],
    blooket: "60804dab4dadb7002301a71d",
    sheets: ["1dbcOsIKd662_PSYNGW7OyV1OfIlt8MMO"],
  },
};

const RIDGE = "APWH at the Ridge (Mrs. Raby)";

/** The Ridge review slides and cheat sheet(s) for a unit. */
export const ridgeNotes = (unit: number): Resource[] => {
  const r = ridgeUnits[unit];
  return [
    ...r.sheets.map((id, i) =>
      res(
        `APWH at the Ridge — Unit ${unit} cheat sheet${r.sheets.length > 1 ? ` ${i + 1}` : ""} (PDF)`,
        drive(id),
        RIDGE,
        "article",
        "The whole unit on a few pages: each region by theme (political, economic, cultural, social), plus key terms. Great for a last look before a test.",
      ),
    ),
    ...r.slides.map((s) =>
      res(
        `APWH at the Ridge — ${s.title}`,
        slides(s.id),
        RIDGE,
        "article",
        "Mrs. Raby's review slideshow for the unit, topic by topic.",
      ),
    ),
  ];
};

/** Unit-level practice: the Ridge Blooket and unit page, Fiveable, Knowt. */
export const unitPractice = (unit: number): Resource[] => [
  res(
    `APWH at the Ridge — Unit ${unit} Blooket${unit <= 2 ? " (Units 1 and 2 together)" : ""}`,
    blooket(ridgeUnits[unit].blooket),
    RIDGE,
    "practice",
    "A review game made for this unit. Open it, then pick a solo game mode to play without a class code.",
  ),
  res(
    `APWH at the Ridge — Unit ${unit} page`,
    `${RIDGE_SITE}/${ridgeUnits[unit].page}`,
    RIDGE,
    "practice",
    "Everything for the unit in one place: slides, Blooket, video list and cheat sheets.",
  ),
  ...ridgeNotes(unit),
  res(
    `Fiveable — AP World Unit ${unit} study guides`,
    `https://library.fiveable.me/ap-world/unit-${unit}`,
    "Fiveable",
    "article",
    "Free written study guides for each topic, plus key terms.",
  ),
  res(
    "APWH at the Ridge — the \"Ultimate Quizlet\" for AP World",
    "https://quizlet.com/_4slhnu",
    RIDGE,
    "practice",
    "Mrs. Raby's flashcard set for the whole course.",
  ),
];

/** The College Board's own questions for the unit. */
export const collegeBoard = (unit: number): Resource[] => [
  res(
    `AP Classroom — Unit ${unit} Progress Check (MCQ and FRQ)`,
    "https://apclassroom.collegeboard.org",
    "College Board",
    "official",
    `Real College Board unit questions. Your teacher has to unlock them; ask for the Unit ${unit} Progress Check.`,
  ),
  res(
    "Past AP World History exam questions, with scoring guides and sample essays",
    "https://apcentral.collegeboard.org/courses/ap-world-history/exam/past-exam-questions",
    "College Board",
    "official",
    "Real SAQs, DBQs and LEQs from every year since 2017. Look for ones on this unit's time period.",
  ),
];

const AP_CLASSROOM_NOTE =
  "The College Board's own daily video for this topic. Opens in AP Classroom; log in with your class account.";

export const ced = res(
  "AP World History: Modern Course and Exam Description (PDF, effective Fall 2026)",
  "https://apcentral.collegeboard.org/media/pdf/ap-world-history-modern-course-and-exam-description.pdf",
  "College Board",
  "official",
  "The official list of what can be tested in every topic, with sample questions and the essay rubrics.",
);

const khanWhp = (unit: number) =>
  unit >= 5
    ? res(
        "Khan Academy — World History Project: 1750 to the Present",
        "https://www.khanacademy.org/humanities/whp-1750",
        "Khan Academy + OER Project",
        "textbook",
        "Free readings, videos and short quizzes that follow the same eras as AP World.",
      )
    : res(
        "Khan Academy — World History Project: Origins to the Present",
        "https://www.khanacademy.org/humanities/whp-origins",
        "Khan Academy + OER Project",
        "textbook",
        "Free readings, videos and short quizzes. Eras 4–5 match AP World Units 1–4.",
      );

/** Resources for one topic, e.g. topicResources("1-1"). */
export const topicResources = (topic: string, extra: Resource[] = []) => {
  const unit = Number(topic.split("-")[0]);
  const code = topic.replace("-", ".");
  const apc = apClassroomVideos[topic] ?? [];
  return [
    ...ridgeNotes(unit),
    ...apc.map((url, i) =>
      res(
        `AP Classroom daily video for ${code}${apc.length > 1 ? ` (part ${i + 1})` : ""}`,
        url,
        "College Board (linked on APWH at the Ridge)",
        "official",
        AP_CLASSROOM_NOTE,
      ),
    ),
    ...extra,
    res(
      `Fiveable — Unit ${unit} study guides`,
      `https://library.fiveable.me/ap-world/unit-${unit}`,
      "Fiveable",
      "article",
      `Open topic ${code} for a written summary and key terms.`,
    ),
    khanWhp(unit),
    ced,
  ];
};

/** Videos for one topic; Heimler's History first. */
export const topicVids = (topic: string, extra: Video[] = []) => [
  ...(topicVideos[topic] ?? []),
  ...extra,
];

/** Heimler's essay-writing videos, for the "causation" and "continuity and change" topics. */
export const essayVideo = (kind: "leq" | "dbq" | "saq"): Video =>
  skillVideos.find((v) =>
    kind === "leq"
      ? v.youtubeId === "ELim6xiE1Bs"
      : kind === "dbq"
        ? v.youtubeId === "IHDsTD5Rdpc"
        : v.youtubeId === "xoM4tDOEQ-k",
  )!;

// ---------- Questions ----------

const SOURCE_AP =
  "Original AP-style question, written for StudyHub from the AP World History: Modern CED (Fall 2026)";
const SOURCE_DRILL = "Original review question, written for StudyHub";

export interface WhSpec {
  id: string;
  lesson: string;
  d: Difficulty;
  q: string;
  c: [string, string, string, string];
  a: Letter;
  why: string;
  tags: string[];
}

const mk = (
  unitId: string,
  s: WhSpec,
  ap: boolean,
  stimulus?: Stimulus,
  set?: string,
): McqQuestion => {
  const b = balanceChoices(s.id, s.c, s.a);
  return {
    id: s.id,
    courseId: "world-history",
    unitId,
    lessonId: s.lesson,
    difficulty: s.d,
    kind: "mcq",
    ap: ap || undefined,
    stimulus,
    set,
    prompt: s.q,
    choices: b.c.map((text, i) => ({ id: "abcd"[i], text })),
    answer: b.a,
    explanation: s.why,
    tags: s.tags,
    source: ap ? SOURCE_AP : SOURCE_DRILL,
    reviewStatus: "unreviewed",
  };
};

/**
 * A set of AP-style questions that share one source, like the real exam
 * (usually 2–4 questions per source).
 */
export const setMaker =
  (unitId: string) =>
  (setId: string, stimulus: Stimulus, ...specs: WhSpec[]): McqQuestion[] =>
    specs.map((s) => mk(unitId, s, true, stimulus, setId));

/** Quick review question (no source): checks you know the facts and terms. */
export const drillMaker = (unitId: string) => (s: WhSpec) =>
  mk(unitId, s, false);

// ---------- Free response ----------

export const frqPart = (
  label: string,
  prompt: string,
  points: string[],
  example: string,
): FrqPart => ({ label, prompt, points, example });

export const doc = (
  label: string,
  source: string,
  text?: string,
  table?: FrqDocument["table"],
): FrqDocument => ({ label, source, text, table });

export const frqBase = (
  id: string,
  type: FrqType,
  unitIds: string[],
): Pick<Frq, "id" | "type" | "unitIds" | "courseId" | "source" | "reviewStatus"> => ({
  id,
  type,
  unitIds,
  courseId: "world-history",
  source: "Original AP-style question, written for StudyHub in the May 2027 format",
  reviewStatus: "unreviewed",
});

/** The College Board's 7-point DBQ rubric (unchanged for 2027), one line per point. */
export const dbqRubric = (specific: {
  thesis: string;
  context: string;
  outside: string;
  complexity: string;
}) => [
  frqPart(
    "A",
    "Thesis/claim",
    [
      `Responds to the prompt with a historically defensible thesis that establishes a line of reasoning (in the introduction or conclusion). For this prompt: ${specific.thesis}`,
    ],
    specific.thesis,
  ),
  frqPart(
    "B",
    "Contextualization",
    [
      `Describes a broader historical context relevant to the prompt — more than a phrase or a passing reference. For this prompt: ${specific.context}`,
    ],
    specific.context,
  ),
  frqPart(
    "C",
    "Evidence",
    [
      "Evidence from the documents (1 of 2): accurately describes the content of at least 3 documents to address the topic of the prompt (not just quoting).",
      "Evidence from the documents (2 of 2): uses the content of at least 4 documents to support an argument in response to the prompt.",
      `Evidence beyond the documents: uses at least 1 additional piece of specific, relevant evidence not found in the documents to support the argument. For this prompt: ${specific.outside}`,
    ],
    `Group the documents by the argument they support, and say how each one proves your point. Outside evidence that works here: ${specific.outside}`,
  ),
  frqPart(
    "D",
    "Analysis and reasoning",
    [
      "Sourcing: for at least 2 documents, explains how or why the document's point of view, purpose, historical situation and/or audience is relevant to the argument.",
      `Complexity: demonstrates a complex understanding of the topic, using evidence to corroborate, qualify or modify an argument. For this prompt: ${specific.complexity}`,
    ],
    specific.complexity,
  ),
];

/** The College Board's 6-point LEQ rubric (unchanged for 2027), one line per point. */
export const leqRubric = (specific: {
  thesis: string;
  context: string;
  evidence: string;
  reasoning: string;
  complexity: string;
}) => [
  frqPart(
    "A",
    "Thesis/claim",
    [
      `Responds to the prompt with a historically defensible thesis that establishes a line of reasoning. For this prompt: ${specific.thesis}`,
    ],
    specific.thesis,
  ),
  frqPart(
    "B",
    "Contextualization",
    [
      `Describes a broader historical context relevant to the prompt. For this prompt: ${specific.context}`,
    ],
    specific.context,
  ),
  frqPart(
    "C",
    "Evidence",
    [
      "Provides at least 2 specific, relevant examples of evidence related to the topic of the prompt.",
      `Supports an argument in response to the prompt using specific and relevant examples of evidence. For this prompt: ${specific.evidence}`,
    ],
    specific.evidence,
  ),
  frqPart(
    "D",
    "Analysis and reasoning",
    [
      `Uses historical reasoning (comparison, causation, or continuity and change) to frame or structure an argument that addresses the prompt. For this prompt: ${specific.reasoning}`,
      `Demonstrates a complex understanding of the topic, using evidence to corroborate, qualify or modify an argument. For this prompt: ${specific.complexity}`,
    ],
    `${specific.reasoning} ${specific.complexity}`,
  ),
];
