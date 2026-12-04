"use client";

import { courses, getCourse, getLesson, getUnit } from "@/content";
import type { BattleSettings, PlayerPublic } from "@/lib/battle/game";

export const btn =
  "bg-accent rounded-lg px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40";
export const btnGhost =
  "border-line text-muted hover:text-ink hover:border-faint rounded-lg border px-4 py-2.5 text-sm transition-colors";
export const field =
  "border-line bg-bg focus:border-accent w-full min-w-0 rounded-lg border px-3 py-2 text-sm outline-none disabled:opacity-50";
export const card = "border-line bg-surface rounded-2xl border p-6";

export function secs(ms: number | null) {
  return ms == null ? "—" : `${(ms / 1000).toFixed(1)} s`;
}

/** Highest score first; ties broken by more correct answers. */
export function ranked(players: PlayerPublic[]) {
  return [...players].sort(
    (a, b) => b.score - a.score || b.correct - a.correct,
  );
}

export function courseAccent(id: string) {
  return courses.find((c) => c.id === id)?.accent ?? "var(--color-accent)";
}

export function describeSettings(s: BattleSettings) {
  const course = getCourse(s.courseId);
  const unit = s.unitId ? getUnit(s.courseId, s.unitId) : undefined;
  const lesson =
    s.unitId && s.lessonId
      ? getLesson(s.courseId, s.unitId, s.lessonId)
      : undefined;
  return [
    course?.name ?? s.courseId,
    lesson
      ? `${lesson.code} ${lesson.title}`
      : unit
        ? `Unit ${unit.number}: ${unit.title}`
        : "Whole course",
    `${s.count} questions`,
    s.difficulty === "mixed" ? "Mixed difficulty" : `${cap(s.difficulty)} only`,
    s.style === "ap" ? "AP exam style only" : "AP style + skill drills",
    s.timer === "pace" ? "Real exam pace" : `${s.timer} s per question`,
  ];
}

function cap(s: string) {
  return s[0].toUpperCase() + s.slice(1);
}

export function Scoreboard({
  players,
  me,
  showAnswered,
}: {
  players: PlayerPublic[];
  me: string;
  showAnswered?: boolean;
}) {
  return (
    <ol className="space-y-1.5">
      {ranked(players).map((p, i) => (
        <li
          key={p.id}
          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
            p.id === me ? "bg-accent/10" : "bg-raised"
          } ${p.connected ? "" : "opacity-45"}`}
        >
          <span className="text-faint w-4 text-xs">{i + 1}</span>
          <span className="min-w-0 flex-1 truncate">
            {p.name}
            {p.id === me && <span className="text-faint"> (you)</span>}
            {!p.connected && <span className="text-faint"> · left</span>}
          </span>
          {showAnswered && p.connected && (
            <span
              className={`text-xs ${p.answered ? "text-good" : "text-faint"}`}
              title={p.answered ? "Locked in" : "Still thinking"}
            >
              {p.answered ? "✓ in" : "…"}
            </span>
          )}
          <span className="w-12 text-right font-semibold tabular-nums">
            {p.score}
          </span>
        </li>
      ))}
    </ol>
  );
}
