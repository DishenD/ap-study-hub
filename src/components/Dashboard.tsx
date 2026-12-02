"use client";

import Link from "next/link";
import { allLessons, courses, questions } from "@/content";
import { masteredIds, streakDays, useProgress } from "@/lib/progress";

export default function Dashboard() {
  const { attempts } = useProgress();
  const mastered = masteredIds(attempts);
  const correct = attempts.filter((a) => a.correct).length;
  const accuracy = attempts.length
    ? Math.round((correct / attempts.length) * 100)
    : null;
  const streak = streakDays(attempts);

  const stats = [
    { label: "Active courses", value: courses.length },
    {
      label: "Questions mastered",
      value: `${mastered.size}/${questions.length}`,
    },
    { label: "Accuracy", value: accuracy === null ? "—" : `${accuracy}%` },
    { label: "Day streak", value: streak },
  ];

  return (
    <div>
      <div className="text-faint text-xs tracking-[0.18em] uppercase">
        Your AP learning space
      </div>
      <h1 className="font-display mt-2 text-4xl tracking-tight md:text-5xl">
        Welcome back.
      </h1>
      <p className="text-muted mt-2">
        Your next step toward mastering your AP courses.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="border-line bg-surface rounded-xl border p-5"
          >
            <div className="font-display text-3xl">{s.value}</div>
            <div className="text-muted mt-1 text-sm">{s.label}</div>
          </div>
        ))}
      </div>

      <section className="mt-12">
        <div className="flex items-baseline justify-between">
          <h2 className="font-display text-2xl">Continue studying</h2>
          <span className="text-faint text-sm">AP Physics 1 · Unit 1</span>
        </div>
        <div className="mt-4 space-y-2">
          {allLessons.map(({ course, unit, lesson }) => {
            const ids = questions
              .filter(
                (q) =>
                  q.lessonId === lesson.id &&
                  q.unitId === unit.id &&
                  q.courseId === course.id,
              )
              .map((q) => q.id);
            const done = ids.filter((id) => mastered.has(id)).length;
            const pct = ids.length ? (done / ids.length) * 100 : 0;
            return (
              <Link
                key={`${course.id}/${unit.id}/${lesson.id}`}
                href={`/courses/${course.id}/${unit.id}/${lesson.id}`}
                className="border-line bg-surface hover:bg-raised flex items-center gap-4 rounded-xl border px-5 py-4 transition-colors"
              >
                <span
                  className="font-mono text-sm"
                  style={{ color: course.accent }}
                >
                  {lesson.code}
                </span>
                <span className="min-w-0 flex-1 truncate">{lesson.title}</span>
                <span className="text-faint hidden text-xs sm:inline">
                  {done}/{ids.length} mastered
                </span>
                <span className="bg-line h-1.5 w-20 overflow-hidden rounded-full">
                  <span
                    className="block h-full rounded-full"
                    style={{ width: `${pct}%`, background: course.accent }}
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl">Your courses</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {courses.map((c) => {
            const ready = c.units.filter((u) => u.lessons.length).length;
            return (
              <Link
                key={c.id}
                href={`/courses/${c.id}`}
                className="border-line bg-surface hover:bg-raised group rounded-xl border p-5 transition-colors"
              >
                <div
                  className="mb-4 h-1 w-10 rounded-full"
                  style={{ background: c.accent }}
                />
                <div className="text-lg font-medium">{c.name}</div>
                <div className="text-muted text-sm">{c.tagline}</div>
                <div className="text-faint mt-3 text-xs">
                  {ready
                    ? `${ready} of ${c.units.length} units ready`
                    : `${c.units.length} units · content coming soon`}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <Link
        href="/battle"
        className="border-line hover:bg-raised mt-12 block rounded-2xl border bg-gradient-to-br from-[#1b2033] to-[#12151d] p-6 transition-colors"
      >
        <div className="text-faint text-xs tracking-[0.18em] uppercase">
          Battle Arena
        </div>
        <div className="font-display mt-1 text-2xl">Challenge your friends</div>
        <div className="text-muted mt-1 text-sm">
          1v1 and 1v1v1 quiz battles with room codes. Next on the build list.
        </div>
      </Link>
    </div>
  );
}
