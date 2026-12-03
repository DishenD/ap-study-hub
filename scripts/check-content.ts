// Run with: npm run check
// Catches data mistakes in the question bank before they reach the site.
import {
  allLessons,
  courses,
  frqs,
  getLesson,
  getUnit,
  questions,
} from "../src/content";
import { frqOrder, frqTypeInfo } from "../src/lib/types";
import { grade } from "../src/lib/grade";

const problems: string[] = [];
const seen = new Set<string>();

for (const q of questions) {
  const where = `${q.id}`;
  if (seen.has(q.id)) problems.push(`${where}: duplicate id`);
  seen.add(q.id);

  if (!getLesson(q.courseId, q.unitId, q.lessonId))
    problems.push(`${where}: lesson ${q.unitId}/${q.lessonId} does not exist`);
  if (!q.explanation.trim()) problems.push(`${where}: missing explanation`);
  if (!q.source.trim()) problems.push(`${where}: missing source`);

  if (q.kind === "mcq") {
    if (!q.choices.some((c) => c.id === q.answer))
      problems.push(`${where}: answer "${q.answer}" is not a choice`);
    if (!grade(q, q.answer))
      problems.push(`${where}: correct answer is graded wrong`);
  }
  if (q.kind === "multi") {
    for (const a of q.answer)
      if (!q.choices.some((c) => c.id === a))
        problems.push(`${where}: answer "${a}" is not a choice`);
    if (!grade(q, q.answer))
      problems.push(`${where}: correct answer is graded wrong`);
    if (grade(q, q.answer.slice(1)))
      problems.push(`${where}: a partial answer is graded right`);
  }
  if (q.kind === "numeric") {
    if (!grade(q, String(q.answer)))
      problems.push(`${where}: correct answer is graded wrong`);
    if (grade(q, String(q.answer * 1.1)))
      problems.push(
        `${where}: answer 10% off is graded right — tolerance too loose`,
      );
  }
  if (q.kind !== "numeric") {
    const ids = q.choices.map((c) => c.id);
    if (new Set(ids).size !== ids.length)
      problems.push(`${where}: duplicate choice ids`);
  }

  if (q.graph) {
    // Curves may run past the top or bottom edge (they're clipped when drawn),
    // but every x must be inside the axes, and something must be visible.
    const g = q.graph;
    const xMin = g.xMin ?? 0;
    const all = [g.points, ...(g.series ?? [])].flat();
    for (const [x] of all) {
      if (x < xMin - 1e-3 || x > g.xMax + 1e-3) {
        problems.push(`${where}: graph point x = ${x} is outside the axes`);
        break;
      }
    }
    if (!all.some(([, y]) => y >= g.yMin && y <= g.yMax))
      problems.push(`${where}: no part of the graph is inside the axes`);
  }
}

// AP-style questions must look like the real exam: single answer, choices A–D.
for (const q of questions) {
  if (!q.ap) continue;
  if (q.kind !== "mcq")
    problems.push(
      `${q.id}: AP-style questions must be single-answer multiple choice`,
    );
  else if (q.choices.length !== 4)
    problems.push(
      `${q.id}: AP-style questions need exactly 4 choices (has ${q.choices.length})`,
    );
}

// History questions on a shared source: every question in a set has the same source.
const sets = new Map<string, string>();
for (const q of questions) {
  if (!q.set) continue;
  const key = JSON.stringify(q.stimulus);
  if (!q.stimulus) problems.push(`${q.id}: in set ${q.set} but has no source`);
  else if (sets.has(q.set) && sets.get(q.set) !== key)
    problems.push(`${q.id}: set ${q.set} has different sources`);
  sets.set(q.set, key);
}
for (const q of questions)
  if (q.courseId === "world-history" && q.ap && !q.stimulus)
    problems.push(`${q.id}: AP-style World History questions need a source`);

for (const q of questions)
  if (q.calc && q.courseId !== "precalc")
    problems.push(`${q.id}: calculator flag is only for Precalculus`);

// Free-response questions: point totals must match the real exam's,
// and each course uses only its own question types.
const frqIds = new Set<string>();
for (const f of frqs) {
  if (frqIds.has(f.id)) problems.push(`${f.id}: duplicate FRQ id`);
  frqIds.add(f.id);
  if (!frqOrder[f.courseId]?.includes(f.type))
    problems.push(`${f.id}: ${f.type} is not a ${f.courseId} question type`);
  for (const u of f.unitIds)
    if (!getUnit(f.courseId, u))
      problems.push(`${f.id}: unit ${u} does not exist`);
  const pts = f.parts.reduce((s, p) => s + p.points.length, 0);
  if (pts !== frqTypeInfo[f.type].points)
    problems.push(
      `${f.id}: ${f.type} should be ${frqTypeInfo[f.type].points} points, has ${pts}`,
    );
  for (const p of f.parts)
    if (!p.example.trim())
      problems.push(`${f.id} part ${p.label}: missing example response`);
}

// Every lesson: no repeated videos; Physics lessons include The Organic Chemistry Tutor,
// Precalculus lessons include Flipped Math.
for (const { course, unit, lesson } of allLessons) {
  const where = `${course.id} ${unit.id}/${lesson.id}`;
  const ids = lesson.videos.map((v) => v.youtubeId);
  if (new Set(ids).size !== ids.length)
    problems.push(`${where}: the same video is listed twice`);
  if (
    course.id === "physics-1" &&
    !lesson.videos.some((v) => v.channel === "The Organic Chemistry Tutor")
  )
    problems.push(`${where}: no Organic Chemistry Tutor video`);
  if (
    course.id === "precalc" &&
    !lesson.videos.some((v) => v.channel === "Flipped Math")
  )
    problems.push(`${where}: no Flipped Math video`);
  if (
    course.id === "world-history" &&
    !lesson.videos.some((v) => v.channel === "Heimler's History")
  )
    problems.push(`${where}: no Heimler's History video`);
  if (!lesson.notes.length || !lesson.definitions.length)
    problems.push(`${where}: notes or definitions missing`);
}

const byLesson = new Map<string, number>();
for (const q of questions)
  byLesson.set(
    `${q.courseId} ${q.lessonId}`,
    (byLesson.get(`${q.courseId} ${q.lessonId}`) ?? 0) + 1,
  );

console.log(
  `Checked ${questions.length} questions (${questions.filter((q) => q.ap).length} AP-style) and ${frqs.length} free-response.`,
);
for (const c of courses)
  for (const u of c.units)
    if (u.lessons.length)
      console.log(
        `  ${c.id} ${u.id}: ${u.lessons.length} lessons, ${questions.filter((q) => q.courseId === c.id && q.unitId === u.id && q.ap).length} AP-style, ${frqs.filter((f) => f.courseId === c.id && f.unitIds[0] === u.id).length} FRQ, ${questions.filter((q) => q.courseId === c.id && q.unitId === u.id && !q.ap).length} drills${c.id === "precalc" ? `, ${questions.filter((q) => q.courseId === c.id && q.unitId === u.id && q.ap && q.calc).length} calculator` : ""}`,
      );
for (const [k, n] of byLesson)
  if (n < 3) console.log(`  (few questions) ${k}: ${n}`);
if (problems.length) {
  console.error(`\n${problems.length} problem(s):`);
  for (const p of problems) console.error("  ✗ " + p);
  process.exit(1);
}
console.log("All good.");
