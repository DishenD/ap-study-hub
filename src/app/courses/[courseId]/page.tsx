import Link from "next/link";
import { notFound } from "next/navigation";
import {
  apQuestionsFor,
  courses,
  frqsFor,
  getCourse,
  questionsFor,
} from "@/content";
import VideoCard from "@/components/VideoCard";
import { examFormats } from "@/lib/exam";
import type { CourseId } from "@/lib/types";

export function generateStaticParams() {
  return courses.map((c) => ({ courseId: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  return { title: `${getCourse(courseId)?.name ?? "Course"} — StudyHub` };
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = await params;
  const course = getCourse(courseId);
  if (!course) notFound();

  return (
    <div>
      <Link href="/courses" className="text-muted hover:text-ink text-sm">
        ← All courses
      </Link>
      <div
        className="mt-4 mb-3 h-1 w-12 rounded-full"
        style={{ background: course.accent }}
      />
      <h1 className="font-display text-4xl tracking-tight">{course.name}</h1>
      <p className="text-muted mt-2">{course.tagline}</p>

      {examFormats[course.id] && (
        <Link
          href={`/exam/${course.id}`}
          className="border-accent/40 bg-accent/5 hover:bg-accent/10 mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border px-6 py-5 transition-colors"
        >
          <span className="font-display text-xl">Full practice exam →</span>
          <span className="text-muted text-sm">
            {examFormats[course.id]!.summary}, weighted like the real exam (
            {apQuestionsFor({ courseId: course.id }).length} AP-style questions,{" "}
            {frqsFor(course.id).length} free response in the pool)
          </span>
        </Link>
      )}

      <div className="mt-10 space-y-4">
        {course.units.map((unit) => {
          const qCount = questionsFor({
            courseId: course.id as CourseId,
            unitId: unit.id,
          }).length;
          const apCount = apQuestionsFor({
            courseId: course.id as CourseId,
            unitId: unit.id,
          }).length;
          const frqCount = frqsFor(course.id, unit.id).length;
          const ready = unit.lessons.length > 0;
          return (
            <section
              key={unit.id}
              className={`border-line rounded-2xl border ${ready ? "bg-surface" : ""}`}
            >
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1 px-6 pt-5 pb-4">
                <span className="text-faint font-mono text-sm">
                  Unit {unit.number}
                </span>
                <h2
                  className={`text-lg font-medium ${ready ? "" : "text-muted"}`}
                >
                  {unit.title}
                </h2>
                <span className="text-faint ml-auto text-xs">
                  {unit.examWeight && `${unit.examWeight} of exam`}
                  {!ready && " · coming soon"}
                </span>
              </div>

              {ready && (
                <>
                  <div className="border-line border-t">
                    {unit.lessons.map((l) => (
                      <Link
                        key={l.id}
                        href={`/courses/${course.id}/${unit.id}/${l.id}`}
                        className="border-line hover:bg-raised flex gap-4 border-b px-6 py-4 transition-colors last:border-b-0"
                      >
                        <span
                          className="font-mono text-sm"
                          style={{ color: course.accent }}
                        >
                          {l.code}
                        </span>
                        <span>
                          <span className="block">{l.title}</span>
                          <span className="text-muted mt-0.5 block text-sm">
                            {l.summary}
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                  <div className="border-line flex flex-wrap items-center gap-3 border-t px-6 py-4">
                    <Link
                      href={`/courses/${course.id}/${unit.id}/test`}
                      className="bg-accent rounded-lg px-4 py-2 text-sm font-semibold text-black hover:brightness-110"
                    >
                      Unit test ({apCount} AP-style + {frqCount} free response)
                    </Link>
                    <Link
                      href={`/questions?course=${course.id}&unit=${unit.id}`}
                      className="border-line hover:bg-raised rounded-lg border px-4 py-2 text-sm"
                    >
                      All {qCount} questions
                    </Link>
                  </div>
                  {unit.reviewVideos && (
                    <div className="border-line border-t px-6 py-5">
                      <div className="text-faint mb-3 text-xs tracking-wider uppercase">
                        Full-unit review videos
                      </div>
                      <div className="grid gap-4 sm:grid-cols-2">
                        {unit.reviewVideos.map((v) => (
                          <VideoCard key={v.youtubeId} v={v} />
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
