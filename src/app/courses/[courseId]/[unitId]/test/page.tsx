import Link from "next/link";
import { notFound } from "next/navigation";
import {
  apQuestionsFor,
  courses,
  frqsFor,
  getCourse,
  getUnit,
} from "@/content";
import FrqView from "@/components/FrqView";
import { examFormats } from "@/lib/exam";
import PracticeSession from "@/components/PracticeSession";
import type { CourseId } from "@/lib/types";

type Params = { courseId: string; unitId: string };

export function generateStaticParams() {
  return courses.flatMap((c) =>
    c.units
      .filter((u) => u.lessons.length)
      .map((u) => ({ courseId: c.id, unitId: u.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { courseId, unitId } = await params;
  const unit = getUnit(courseId, unitId);
  return {
    title: unit
      ? `Unit ${unit.number} test — StudyHub`
      : "Unit test — StudyHub",
  };
}

export default async function UnitTestPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { courseId, unitId } = await params;
  const course = getCourse(courseId);
  const unit = getUnit(courseId, unitId);
  if (!course || !unit || !unit.lessons.length) notFound();

  const mcqs = apQuestionsFor({ courseId: courseId as CourseId, unitId });
  const frqs = frqsFor(courseId, unitId);
  // Exam pace: Physics 1 about 2 min per question, Precalc about 2.2-3 min, World History 1 min.
  const fmt = examFormats[courseId as CourseId];
  const pace = fmt
    ? Math.round((fmt.parts[0].minutes * 60) / fmt.parts[0].mcq)
    : 120;
  const paceText =
    pace % 60 === 0
      ? `${pace / 60} minute${pace === 60 ? "" : "s"}`
      : `about ${Math.round(pace / 6) / 10} minutes`;

  return (
    <div>
      <div className="text-muted text-sm">
        <Link href={`/courses/${course.id}`} className="hover:text-ink">
          {course.name}
        </Link>
        <span className="text-faint mx-2">/</span>
        Unit {unit.number}: {unit.title}
      </div>
      <h1 className="font-display mt-5 text-3xl tracking-tight md:text-4xl">
        Unit {unit.number} test
      </h1>
      <p className="text-muted mt-3 max-w-3xl leading-relaxed">
        Built like the real exam: 4-choice multiple-choice questions at exam
        pace, then free-response questions scored with an AP-style point guide.
        All questions here are original, written to match the College Board
        course description. The real College Board questions for this unit are
        linked at the bottom.
      </p>

      <h2 className="font-display mt-10 mb-4 text-2xl">
        Section I — Multiple choice
      </h2>
      {mcqs.length ? (
        <PracticeSession
          questions={mcqs}
          title={`Unit ${unit.number}: ${unit.title}`}
          defaultTimed
          limit={15}
          secondsPerQuestion={pace}
          intro={`Pick how many questions you want. Timed mode gives you ${paceText} per question, the same pace as the real exam${fmt ? ` (${fmt.parts[0].mcq} questions in ${fmt.parts[0].minutes} minutes)` : ""}.`}
        />
      ) : (
        <p className="text-muted">No AP-style questions for this unit yet.</p>
      )}

      <h2 className="font-display mt-12 mb-4 text-2xl">
        Section II — Free response
      </h2>
      {frqs.length ? (
        <div className="space-y-6">
          {frqs.map((f, i) => (
            <FrqView key={f.id} frq={f} number={i + 1} />
          ))}
        </div>
      ) : (
        <p className="text-muted">
          No free-response questions for this unit yet.
        </p>
      )}

      {unit.practice && unit.practice.length > 0 && (
        <>
          <h2 className="font-display mt-12 mb-2 text-2xl">
            More practice for this unit
          </h2>
          <p className="text-muted mb-4 max-w-3xl text-sm leading-relaxed">
            Full review packets with answer keys. Good for the week before a
            test.
          </p>
          <div className="space-y-3">
            {unit.practice.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-line bg-surface hover:bg-raised block rounded-xl border px-5 py-4 transition-colors"
              >
                <div className="font-medium">{r.title} ↗</div>
                {r.note && (
                  <div className="text-muted mt-1 text-sm">{r.note}</div>
                )}
              </a>
            ))}
          </div>
        </>
      )}

      {unit.collegeBoard && unit.collegeBoard.length > 0 && (
        <>
          <h2 className="font-display mt-12 mb-2 text-2xl">
            Real College Board questions for this unit
          </h2>
          <p className="text-muted mb-4 max-w-3xl text-sm leading-relaxed">
            These are actual exam questions with their official scoring guides.
            Try them under exam timing, then score yourself with the guide.
          </p>
          <div className="space-y-3">
            {unit.collegeBoard.map((r) => (
              <a
                key={r.url + r.title}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-line bg-surface hover:bg-raised block rounded-xl border px-5 py-4 transition-colors"
              >
                <div className="font-medium">{r.title} ↗</div>
                {r.note && (
                  <div className="text-muted mt-1 text-sm">{r.note}</div>
                )}
              </a>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
