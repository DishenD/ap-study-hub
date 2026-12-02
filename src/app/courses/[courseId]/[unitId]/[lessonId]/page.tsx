import Link from "next/link";
import { notFound } from "next/navigation";
import {
  allLessons,
  getCourse,
  getLesson,
  getUnit,
  questionsFor,
} from "@/content";
import LessonTabs from "@/components/LessonTabs";
import type { CourseId } from "@/lib/types";

type Params = { courseId: string; unitId: string; lessonId: string };

export function generateStaticParams() {
  return allLessons.map(({ course, unit, lesson }) => ({
    courseId: course.id,
    unitId: unit.id,
    lessonId: lesson.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { courseId, unitId, lessonId } = await params;
  const lesson = getLesson(courseId, unitId, lessonId);
  return {
    title: lesson
      ? `${lesson.code} ${lesson.title} — StudyHub`
      : "Lesson — StudyHub",
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { courseId, unitId, lessonId } = await params;
  const course = getCourse(courseId);
  const unit = getUnit(courseId, unitId);
  const lesson = getLesson(courseId, unitId, lessonId);
  if (!course || !unit || !lesson) notFound();

  const qs = questionsFor({ courseId: courseId as CourseId, unitId, lessonId });
  const i = unit.lessons.findIndex((l) => l.id === lesson.id);
  const prev = unit.lessons[i - 1];
  const next = unit.lessons[i + 1];
  const base = `/courses/${course.id}/${unit.id}`;

  return (
    <div>
      <div className="text-muted text-sm">
        <Link href={`/courses/${course.id}`} className="hover:text-ink">
          {course.name}
        </Link>
        <span className="text-faint mx-2">/</span>
        Unit {unit.number}: {unit.title}
      </div>

      <div className="mt-5 flex items-baseline gap-4">
        <span className="font-mono text-lg" style={{ color: course.accent }}>
          {lesson.code}
        </span>
        <h1 className="font-display text-3xl tracking-tight md:text-4xl">
          {lesson.title}
        </h1>
      </div>
      <p className="text-muted mt-3 mb-8 max-w-3xl leading-relaxed">
        {lesson.summary}
      </p>

      <LessonTabs lesson={lesson} questions={qs} />

      <div className="border-line mt-12 flex justify-between gap-4 border-t pt-6 text-sm">
        {prev ? (
          <Link
            href={`${base}/${prev.id}`}
            className="text-muted hover:text-ink"
          >
            ← {prev.code} {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`${base}/${next.id}`}
            className="text-muted hover:text-ink text-right"
          >
            {next.code} {next.title} →
          </Link>
        )}
      </div>
    </div>
  );
}
