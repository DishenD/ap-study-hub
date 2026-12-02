import type {
  Course,
  CourseId,
  Frq,
  Lesson,
  Question,
  Unit,
} from "@/lib/types";
import {
  unit1CollegeBoard,
  unit1Lessons,
  unit1ReviewVideos,
} from "./physics-1/unit-1";
import { unit1ApQuestions } from "./physics-1/unit-1-ap-questions";
import { physicsFrqs } from "./physics-1/frqs";
import { unit1Questions } from "./physics-1/unit-1-questions";
import {
  unit2CollegeBoard,
  unit2Lessons,
  unit2ReviewVideos,
} from "./physics-1/unit-2";
import { unit2Questions } from "./physics-1/unit-2-questions";
import {
  unit3CollegeBoard,
  unit3Lessons,
  unit3ReviewVideos,
} from "./physics-1/unit-3";
import { unit3Questions } from "./physics-1/unit-3-questions";
import {
  unit4CollegeBoard,
  unit4Lessons,
  unit4ReviewVideos,
} from "./physics-1/unit-4";
import { unit4Questions } from "./physics-1/unit-4-questions";
import {
  unit5CollegeBoard,
  unit5Lessons,
  unit5ReviewVideos,
} from "./physics-1/unit-5";
import { unit5Questions } from "./physics-1/unit-5-questions";
import {
  unit6CollegeBoard,
  unit6Lessons,
  unit6ReviewVideos,
} from "./physics-1/unit-6";
import { unit6Questions } from "./physics-1/unit-6-questions";
import {
  unit7CollegeBoard,
  unit7Lessons,
  unit7ReviewVideos,
} from "./physics-1/unit-7";
import { unit7Questions } from "./physics-1/unit-7-questions";
import {
  unit8CollegeBoard,
  unit8Lessons,
  unit8ReviewVideos,
} from "./physics-1/unit-8";
import { unit8Questions } from "./physics-1/unit-8-questions";
import { bankQuestions as pcBank } from "./precalc/bank";
import { calcQuestions as pcCalc } from "./precalc/calc-questions";
import { precalcFrqs } from "./precalc/frqs";
import {
  unit1CollegeBoard as pc1CollegeBoard,
  unit1Lessons as pc1Lessons,
  unit1Review as pc1Review,
  unit1ReviewVideos as pc1ReviewVideos,
} from "./precalc/unit-1";
import { unit1Questions as pc1Questions } from "./precalc/unit-1-questions";
import {
  unit2CollegeBoard as pc2CollegeBoard,
  unit2Lessons as pc2Lessons,
  unit2Review as pc2Review,
  unit2ReviewVideos as pc2ReviewVideos,
} from "./precalc/unit-2";
import { unit2Questions as pc2Questions } from "./precalc/unit-2-questions";
import {
  unit3CollegeBoard as pc3CollegeBoard,
  unit3Lessons as pc3Lessons,
  unit3Review as pc3Review,
  unit3ReviewVideos as pc3ReviewVideos,
} from "./precalc/unit-3";
import { unit3Questions as pc3Questions } from "./precalc/unit-3-questions";
import {
  unit4CollegeBoard as pc4CollegeBoard,
  unit4Lessons as pc4Lessons,
  unit4Review as pc4Review,
  unit4ReviewVideos as pc4ReviewVideos,
} from "./precalc/unit-4";
import { unit4Questions as pc4Questions } from "./precalc/unit-4-questions";

// Unit lists follow each course's College Board Course and Exam Description.
// A unit with an empty `lessons` array shows as "coming soon".

const u = (
  number: number,
  title: string,
  examWeight?: string,
  lessons: Lesson[] = [],
): Unit => ({
  id: `unit-${number}`,
  number,
  title,
  examWeight,
  lessons,
});

export const courses: Course[] = [
  {
    id: "physics-1",
    name: "AP Physics 1",
    short: "Physics 1",
    tagline: "Mechanics and motion",
    accent: "var(--physics)",
    units: [
      {
        ...u(1, "Kinematics", "10–15%", unit1Lessons),
        reviewVideos: unit1ReviewVideos,
        collegeBoard: unit1CollegeBoard,
      },
      {
        ...u(2, "Force and Translational Dynamics", "18–23%", unit2Lessons),
        reviewVideos: unit2ReviewVideos,
        collegeBoard: unit2CollegeBoard,
      },
      {
        ...u(3, "Work, Energy, and Power", "18–23%", unit3Lessons),
        reviewVideos: unit3ReviewVideos,
        collegeBoard: unit3CollegeBoard,
      },
      {
        ...u(4, "Linear Momentum", "10–15%", unit4Lessons),
        reviewVideos: unit4ReviewVideos,
        collegeBoard: unit4CollegeBoard,
      },
      {
        ...u(5, "Torque and Rotational Dynamics", "10–15%", unit5Lessons),
        reviewVideos: unit5ReviewVideos,
        collegeBoard: unit5CollegeBoard,
      },
      {
        ...u(
          6,
          "Energy and Momentum of Rotating Systems",
          "5–8%",
          unit6Lessons,
        ),
        reviewVideos: unit6ReviewVideos,
        collegeBoard: unit6CollegeBoard,
      },
      {
        ...u(7, "Oscillations", "5–8%", unit7Lessons),
        reviewVideos: unit7ReviewVideos,
        collegeBoard: unit7CollegeBoard,
      },
      {
        ...u(8, "Fluids", "10–15%", unit8Lessons),
        reviewVideos: unit8ReviewVideos,
        collegeBoard: unit8CollegeBoard,
      },
    ],
  },
  {
    id: "precalc",
    name: "AP Precalculus",
    short: "Precalculus",
    tagline: "Functions and modeling",
    accent: "var(--precalc)",
    units: [
      {
        ...u(1, "Polynomial and Rational Functions", "30–40%", pc1Lessons),
        reviewVideos: pc1ReviewVideos,
        collegeBoard: pc1CollegeBoard,
        practice: pc1Review,
      },
      {
        ...u(2, "Exponential and Logarithmic Functions", "25–40%", pc2Lessons),
        reviewVideos: pc2ReviewVideos,
        collegeBoard: pc2CollegeBoard,
        practice: pc2Review,
      },
      {
        ...u(3, "Trigonometric and Polar Functions", "30–35%", pc3Lessons),
        reviewVideos: pc3ReviewVideos,
        collegeBoard: pc3CollegeBoard,
        practice: pc3Review,
      },
      {
        ...u(
          4,
          "Functions Involving Parameters, Vectors, and Matrices",
          "Not on exam",
          pc4Lessons,
        ),
        reviewVideos: pc4ReviewVideos,
        collegeBoard: pc4CollegeBoard,
        practice: pc4Review,
      },
    ],
  },
  {
    id: "statistics",
    name: "AP Statistics",
    short: "Statistics",
    tagline: "Data and probability",
    accent: "var(--stats)",
    units: [
      u(1, "Exploring One-Variable Data", "15–23%"),
      u(2, "Exploring Two-Variable Data", "5–7%"),
      u(3, "Collecting Data", "12–15%"),
      u(
        4,
        "Probability, Random Variables, and Probability Distributions",
        "10–20%",
      ),
      u(5, "Sampling Distributions", "7–12%"),
      u(6, "Inference for Categorical Data: Proportions", "12–15%"),
      u(7, "Inference for Quantitative Data: Means", "10–18%"),
      u(8, "Inference for Categorical Data: Chi-Square", "2–5%"),
      u(9, "Inference for Quantitative Data: Slopes", "2–5%"),
    ],
  },
  {
    id: "world-history",
    name: "AP World History: Modern",
    short: "World History",
    tagline: "Modern world history, 1200–present",
    accent: "var(--history)",
    units: [
      u(1, "The Global Tapestry (c. 1200–1450)", "8–10%"),
      u(2, "Networks of Exchange (c. 1200–1450)", "8–10%"),
      u(3, "Land-Based Empires (c. 1450–1750)", "12–15%"),
      u(4, "Transoceanic Interconnections (c. 1450–1750)", "12–15%"),
      u(5, "Revolutions (c. 1750–1900)", "12–15%"),
      u(6, "Consequences of Industrialization (c. 1750–1900)", "12–15%"),
      u(7, "Global Conflict (c. 1900–present)", "8–10%"),
      u(8, "Cold War and Decolonization (c. 1900–present)", "8–10%"),
      u(9, "Globalization (c. 1900–present)", "8–10%"),
    ],
  },
];

export const questions: Question[] = [
  ...unit1Questions,
  ...unit1ApQuestions,
  ...unit2Questions,
  ...unit3Questions,
  ...unit4Questions,
  ...unit5Questions,
  ...unit6Questions,
  ...unit7Questions,
  ...unit8Questions,
  ...pc1Questions,
  ...pc2Questions,
  ...pc3Questions,
  ...pc4Questions,
  ...pcBank,
  ...pcCalc,
];

export const frqs: Frq[] = [...physicsFrqs, ...precalcFrqs];

/** AP-style questions only (what unit tests and the practice exam use). */
export function apQuestionsFor(filter: {
  courseId?: CourseId;
  unitId?: string;
  lessonId?: string;
}) {
  return questionsFor(filter).filter((q) => q.ap);
}

/** Free-response questions for a course, optionally only those drawing on one unit. */
export function frqsFor(courseId: string, unitId?: string) {
  return frqs.filter(
    (f) => f.courseId === courseId && (!unitId || f.unitIds.includes(unitId)),
  );
}

/** Middle of each unit's exam-weight range, e.g. "18–23%" -> 20.5. */
export function unitWeights(course: Course): Record<string, number> {
  const out: Record<string, number> = {};
  for (const u of course.units) {
    const m = u.examWeight?.match(/(\d+)\D+(\d+)/);
    if (m) out[u.id] = (Number(m[1]) + Number(m[2])) / 2;
  }
  return out;
}

export function getCourse(id: string): Course | undefined {
  return courses.find((c) => c.id === id);
}

export function getUnit(courseId: string, unitId: string) {
  return getCourse(courseId)?.units.find((x) => x.id === unitId);
}

export function getLesson(courseId: string, unitId: string, lessonId: string) {
  return getUnit(courseId, unitId)?.lessons.find((l) => l.id === lessonId);
}

export function questionsFor(filter: {
  courseId?: CourseId;
  unitId?: string;
  lessonId?: string;
}) {
  return questions.filter(
    (q) =>
      (!filter.courseId || q.courseId === filter.courseId) &&
      (!filter.unitId || q.unitId === filter.unitId) &&
      (!filter.lessonId || q.lessonId === filter.lessonId),
  );
}

export function lessonLabel(q: Question) {
  const lesson = getLesson(q.courseId, q.unitId, q.lessonId);
  return lesson ? `${lesson.code} ${lesson.title}` : q.lessonId;
}

export const allLessons = courses.flatMap((c) =>
  c.units.flatMap((unit) =>
    unit.lessons.map((lesson) => ({ course: c, unit, lesson })),
  ),
);
