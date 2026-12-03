import type { Frq, Lesson, Question, Resource, Unit, Video } from "@/lib/types";
import { worldHistoryFrqs as frqList } from "./frqs";
import * as u1 from "./unit-1";
import { unit1Questions } from "./unit-1-questions";
import * as u2 from "./unit-2";
import { unit2Questions } from "./unit-2-questions";
import * as u3 from "./unit-3";
import { unit3Questions } from "./unit-3-questions";
import * as u4 from "./unit-4";
import { unit4Questions } from "./unit-4-questions";
import * as u5 from "./unit-5";
import { unit5Questions } from "./unit-5-questions";
import * as u6 from "./unit-6";
import { unit6Questions } from "./unit-6-questions";
import * as u7 from "./unit-7";
import { unit7Questions } from "./unit-7-questions";
import * as u8 from "./unit-8";
import { unit8Questions } from "./unit-8-questions";
import * as u9 from "./unit-9";
import { unit9Questions } from "./unit-9-questions";

// AP World History: Modern. Units and exam weights from the CED (Fall 2026);
// the course content did not change for the May 2027 exam.

interface UnitContent {
  lessons: Lesson[];
  reviewVideos: Video[];
  collegeBoard: Resource[];
  practice: Resource[];
}

const unit = (
  number: number,
  title: string,
  examWeight: string,
  c?: UnitContent,
): Unit => ({
  id: `unit-${number}`,
  number,
  title,
  examWeight,
  lessons: c?.lessons ?? [],
  reviewVideos: c?.reviewVideos,
  collegeBoard: c?.collegeBoard,
  practice: c?.practice,
});

export const worldHistoryUnits: Unit[] = [
  unit(1, "The Global Tapestry (c. 1200–1450)", "8–10%", {
    lessons: u1.unit1Lessons,
    reviewVideos: u1.unit1ReviewVideos,
    collegeBoard: u1.unit1CollegeBoard,
    practice: u1.unit1Practice,
  }),
  unit(2, "Networks of Exchange (c. 1200–1450)", "8–10%", {
    lessons: u2.unit2Lessons,
    reviewVideos: u2.unit2ReviewVideos,
    collegeBoard: u2.unit2CollegeBoard,
    practice: u2.unit2Practice,
  }),
  unit(3, "Land-Based Empires (c. 1450–1750)", "12–15%", {
    lessons: u3.unit3Lessons,
    reviewVideos: u3.unit3ReviewVideos,
    collegeBoard: u3.unit3CollegeBoard,
    practice: u3.unit3Practice,
  }),
  unit(4, "Transoceanic Interconnections (c. 1450–1750)", "12–15%", {
    lessons: u4.unit4Lessons,
    reviewVideos: u4.unit4ReviewVideos,
    collegeBoard: u4.unit4CollegeBoard,
    practice: u4.unit4Practice,
  }),
  unit(5, "Revolutions (c. 1750–1900)", "12–15%", {
    lessons: u5.unit5Lessons,
    reviewVideos: u5.unit5ReviewVideos,
    collegeBoard: u5.unit5CollegeBoard,
    practice: u5.unit5Practice,
  }),
  unit(6, "Consequences of Industrialization (c. 1750–1900)", "12–15%", {
    lessons: u6.unit6Lessons,
    reviewVideos: u6.unit6ReviewVideos,
    collegeBoard: u6.unit6CollegeBoard,
    practice: u6.unit6Practice,
  }),
  unit(7, "Global Conflict (c. 1900–present)", "8–10%", {
    lessons: u7.unit7Lessons,
    reviewVideos: u7.unit7ReviewVideos,
    collegeBoard: u7.unit7CollegeBoard,
    practice: u7.unit7Practice,
  }),
  unit(8, "Cold War and Decolonization (c. 1900–present)", "8–10%", {
    lessons: u8.unit8Lessons,
    reviewVideos: u8.unit8ReviewVideos,
    collegeBoard: u8.unit8CollegeBoard,
    practice: u8.unit8Practice,
  }),
  unit(9, "Globalization (c. 1900–present)", "8–10%", {
    lessons: u9.unit9Lessons,
    reviewVideos: u9.unit9ReviewVideos,
    collegeBoard: u9.unit9CollegeBoard,
    practice: u9.unit9Practice,
  }),
];

export const worldHistoryQuestions: Question[] = [
  ...unit1Questions,
  ...unit2Questions,
  ...unit3Questions,
  ...unit4Questions,
  ...unit5Questions,
  ...unit6Questions,
  ...unit7Questions,
  ...unit8Questions,
  ...unit9Questions,
];

export const worldHistoryFrqs: Frq[] = frqList;
