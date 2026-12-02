"use client";

import { useMemo, useState } from "react";
import { courses, lessonLabel, questions } from "@/content";
import { kindLabel } from "@/lib/grade";
import { latestByQuestion, useProgress } from "@/lib/progress";
import PracticeSession from "./PracticeSession";

export interface BankFilters {
  course: string;
  unit: string;
  lesson: string;
  difficulty: string;
  type: string;
  topic: string;
  status: string;
}

const selectCls =
  "border-line bg-bg focus:border-accent w-full min-w-0 rounded-lg border px-3 py-2 text-sm outline-none disabled:opacity-50";

export default function QuestionBank({
  initial,
}: {
  initial: Partial<BankFilters>;
}) {
  const [f, setF] = useState<BankFilters>({
    course: "",
    unit: "",
    lesson: "",
    difficulty: "",
    type: "",
    topic: "",
    status: "",
    ...initial,
  });
  const [practicing, setPracticing] = useState(false);
  const { attempts, flagged } = useProgress();
  const latest = latestByQuestion(attempts);

  const set = (k: keyof BankFilters, v: string) => {
    setPracticing(false);
    setF((prev) => {
      const next = { ...prev, [k]: v };
      if (k === "course") next.unit = next.lesson = "";
      if (k === "unit") next.lesson = "";
      return next;
    });
  };

  const course = courses.find((c) => c.id === f.course);
  const unit = course?.units.find((u) => u.id === f.unit);
  const topics = useMemo(
    () => [...new Set(questions.flatMap((q) => q.tags))].sort(),
    [],
  );
  const types = [
    "Multiple choice",
    "Multiple select",
    "Numerical response",
    "Graph interpretation",
  ];

  const statusOf = (id: string) => {
    if (flagged.includes(id)) return "flagged";
    const a = latest.get(id);
    return !a ? "new" : a.correct ? "mastered" : "missed";
  };

  const filtered = questions.filter(
    (q) =>
      (!f.course || q.courseId === f.course) &&
      (!f.unit || q.unitId === f.unit) &&
      (!f.lesson || q.lessonId === f.lesson) &&
      (!f.difficulty || q.difficulty === f.difficulty) &&
      (!f.type || kindLabel(q) === f.type) &&
      (!f.topic || q.tags.includes(f.topic)) &&
      (!f.status || statusOf(q.id) === f.status),
  );

  const statusStyle: Record<string, string> = {
    new: "text-faint",
    mastered: "text-good",
    missed: "text-bad",
    flagged: "text-warn",
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
        <select
          className={selectCls}
          value={f.course}
          onChange={(e) => set("course", e.target.value)}
          aria-label="Course"
        >
          <option value="">All courses</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
        <select
          className={selectCls}
          value={f.unit}
          onChange={(e) => set("unit", e.target.value)}
          disabled={!course}
          aria-label="Unit"
        >
          <option value="">All units</option>
          {course?.units.map((u) => (
            <option key={u.id} value={u.id}>
              Unit {u.number}: {u.title}
            </option>
          ))}
        </select>
        <select
          className={selectCls}
          value={f.lesson}
          onChange={(e) => set("lesson", e.target.value)}
          disabled={!unit?.lessons.length}
          aria-label="Lesson"
        >
          <option value="">All lessons</option>
          {unit?.lessons.map((l) => (
            <option key={l.id} value={l.id}>
              {l.code} {l.title}
            </option>
          ))}
        </select>
        <select
          className={selectCls}
          value={f.difficulty}
          onChange={(e) => set("difficulty", e.target.value)}
          aria-label="Difficulty"
        >
          <option value="">Any difficulty</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
        <select
          className={selectCls}
          value={f.type}
          onChange={(e) => set("type", e.target.value)}
          aria-label="Question type"
        >
          <option value="">Any type</option>
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select
          className={selectCls}
          value={f.topic}
          onChange={(e) => set("topic", e.target.value)}
          aria-label="Topic"
        >
          <option value="">Any topic</option>
          {topics.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select
          className={selectCls}
          value={f.status}
          onChange={(e) => set("status", e.target.value)}
          aria-label="Status"
        >
          <option value="">Any status</option>
          <option value="new">Not tried yet</option>
          <option value="missed">Missed last time</option>
          <option value="mastered">Mastered</option>
          <option value="flagged">Flagged by me</option>
        </select>
        <button
          className="border-line text-muted hover:text-ink rounded-lg border px-3 py-2 text-sm"
          onClick={() => {
            setPracticing(false);
            setF({
              course: "",
              unit: "",
              lesson: "",
              difficulty: "",
              type: "",
              topic: "",
              status: "",
            });
          }}
        >
          Clear filters
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <div className="text-muted text-sm">
          {filtered.length} question{filtered.length === 1 ? "" : "s"} match
        </div>
        {filtered.length > 0 && !practicing && (
          <button
            onClick={() => setPracticing(true)}
            className="bg-accent rounded-lg px-4 py-2 text-sm font-semibold text-black hover:brightness-110"
          >
            Practice these
          </button>
        )}
        {practicing && (
          <button
            onClick={() => setPracticing(false)}
            className="text-muted hover:text-ink text-sm underline underline-offset-2"
          >
            Back to list
          </button>
        )}
      </div>

      <div className="mt-5">
        {practicing ? (
          <PracticeSession
            key={JSON.stringify(f)}
            questions={filtered}
            title="Custom practice set"
          />
        ) : (
          <div className="border-line divide-line divide-y rounded-xl border">
            {filtered.map((q) => {
              const st = statusOf(q.id);
              return (
                <div key={q.id} className="px-5 py-4">
                  <div className="text-faint flex flex-wrap gap-x-3 gap-y-1 text-xs">
                    <span>{lessonLabel(q)}</span>
                    <span>{kindLabel(q)}</span>
                    <span>{q.difficulty}</span>
                    <span className={statusStyle[st]}>{st}</span>
                  </div>
                  <p className="mt-1.5 text-[15px] leading-relaxed">
                    {q.prompt}
                  </p>
                </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="text-muted px-5 py-10 text-center text-sm">
                No questions match yet. Only AP Physics 1 Unit 1 has questions
                so far.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
