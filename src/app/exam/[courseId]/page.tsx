import Link from "next/link";
import { notFound } from "next/navigation";
import {
  apQuestionsFor,
  courses,
  frqsFor,
  getCourse,
  unitWeights,
} from "@/content";
import ExamFrqSet from "@/components/ExamFrqSet";
import PracticeSession from "@/components/PracticeSession";
import { examFormats } from "@/lib/exam";
import type { CourseId } from "@/lib/types";

export function generateStaticParams() {
  return courses
    .filter((c) => examFormats[c.id])
    .map((c) => ({ courseId: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  return {
    title: `${getCourse(courseId)?.name ?? "Course"} practice exam — StudyHub`,
  };
}

export default async function ExamPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = getCourse(courseId);
  const fmt = examFormats[courseId as CourseId];
  if (!course || !fmt) notFound();

  // Only units that are on the exam (e.g. Precalculus Unit 4 is not).
  const weights = unitWeights(course);
  const onExam = apQuestionsFor({ courseId: course.id }).filter(
    (q) => q.unitId in weights,
  );
  const frqs = frqsFor(course.id).filter((f) => f.unitIds[0] in weights);
  const totalMcq = fmt.parts.reduce((s, p) => s + p.mcq, 0);
  const totalMin = fmt.parts.reduce((s, p) => s + p.minutes, 0);

  return (
    <div>
      <Link
        href={`/courses/${course.id}`}
        className="text-muted hover:text-ink text-sm"
      >
        ← {course.name}
      </Link>
      <h1 className="font-display mt-4 text-4xl tracking-tight">
        {course.name} practice exam
      </h1>
      <p className="text-muted mt-3 max-w-3xl leading-relaxed">
        Same format as the real exam: Section I has {totalMcq} multiple-choice
        questions in {totalMin} minutes
        {fmt.parts.length > 1 &&
          ` (${fmt.parts.map((p) => `${p.mcq} in ${p.minutes} min`).join(", then ")})`}
.{" "}
        {fmt.frqSummary ??
          `Section II has 4 free-response questions in ${fmt.frqMinutes} minutes.`}{" "}
        Questions are picked to match the official unit weights, so a new
        attempt gives you a new mix.
      </p>

      {fmt.parts.map((part) => {
        const pool =
          part.calc === undefined
            ? onExam
            : onExam.filter((q) => !!q.calc === part.calc);
        const n = Math.min(part.mcq, pool.length);
        return (
          <section key={part.title}>
            <h2 className="font-display mt-10 mb-4 text-2xl">{part.title}</h2>
            <PracticeSession
              questions={pool}
              title={`${n} questions, ${Math.round((part.minutes * n) / part.mcq)} minutes`}
              defaultTimed
              fixed
              limit={n}
              secondsPerQuestion={(part.minutes * 60) / part.mcq}
              unitWeights={weights}
              intro={part.note}
            />
          </section>
        );
      })}

      <h2 className="font-display mt-12 mb-2 text-2xl">
        {fmt.frqTitle ?? "Section II — Free response"}
      </h2>
      <p className="text-muted mb-4 max-w-3xl text-sm leading-relaxed">
        {fmt.frqNote}
      </p>
      <ExamFrqSet frqs={frqs} courseId={course.id} minutes={fmt.frqMinutes} />

      <h2 className="font-display mt-12 mb-2 text-2xl">Real released exams</h2>
      <p className="text-muted mb-4 max-w-3xl text-sm leading-relaxed">
        The College Board posts each year&apos;s free-response questions. Do
        these last, under real timing, as your final check.
      </p>
      <div className="space-y-3">
        {fmt.released.map((r) => (
          <a
            key={r.url}
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="border-line bg-surface hover:bg-raised block rounded-xl border px-5 py-4 transition-colors"
          >
            <div className="font-medium">{r.title} ↗</div>
            {r.note && <div className="text-muted mt-1 text-sm">{r.note}</div>}
          </a>
        ))}
      </div>
    </div>
  );
}
