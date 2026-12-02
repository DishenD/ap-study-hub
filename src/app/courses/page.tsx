import Link from "next/link";
import { courses, questions } from "@/content";

export const metadata = { title: "Courses — StudyHub" };

export default function CoursesPage() {
  return (
    <div>
      <h1 className="font-display text-4xl tracking-tight">Courses</h1>
      <p className="text-muted mt-2">
        Every course follows its College Board unit structure.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {courses.map((c) => {
          const lessons = c.units.reduce((n, u) => n + u.lessons.length, 0);
          const qs = questions.filter((q) => q.courseId === c.id).length;
          return (
            <Link
              key={c.id}
              href={`/courses/${c.id}`}
              className="border-line bg-surface hover:bg-raised rounded-2xl border p-6 transition-colors"
            >
              <div
                className="mb-5 h-1 w-12 rounded-full"
                style={{ background: c.accent }}
              />
              <div className="font-display text-2xl">{c.name}</div>
              <div className="text-muted mt-1 text-sm">{c.tagline}</div>
              <div className="text-faint mt-5 flex gap-4 text-xs">
                <span>{c.units.length} units</span>
                <span>{lessons} lessons ready</span>
                <span>{qs} questions</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
