"use client";

import { useState } from "react";
import { courses, questionsFor } from "@/content";
import {
  MAX_PLAYERS,
  poolFor,
  type BattleSettings,
  type RoomState,
} from "@/lib/battle/game";
import type { Session } from "@/lib/battle/net";
import type { CourseId } from "@/lib/types";
import { btn, btnGhost, card, describeSettings, field } from "./ui";

const COUNTS = [5, 10, 15, 20, 30];
const TIMERS: BattleSettings["timer"][] = ["pace", 20, 30, 45, 60, 90, 120];

/** Courses that have questions to battle with (Statistics joins when it has some). */
const battleCourses = courses.filter(
  (c) => questionsFor({ courseId: c.id }).length > 0,
);

export default function Lobby({
  room,
  me,
  session,
  onLeave,
}: {
  room: RoomState;
  me: string;
  session: Session;
  onLeave: () => void;
}) {
  const host = session.host;
  const s = room.settings;
  const [copied, setCopied] = useState(false);
  const [startError, setStartError] = useState<string | null>(null);

  const course = courses.find((c) => c.id === s.courseId);
  const units =
    course?.units.filter(
      (u) => questionsFor({ courseId: s.courseId, unitId: u.id }).length,
    ) ?? [];
  const unit = units.find((u) => u.id === s.unitId);
  const lessons =
    unit?.lessons.filter(
      (l) =>
        questionsFor({ courseId: s.courseId, unitId: s.unitId, lessonId: l.id })
          .length,
    ) ?? [];
  const available = poolFor(s).length;
  const connected = room.players.filter((p) => p.connected);

  const set = (patch: Partial<BattleSettings>) => {
    setStartError(null);
    host?.setSettings(patch);
  };

  const invite = () => {
    const url = new URL(window.location.href);
    url.search = `?room=${room.code}`;
    url.hash = "";
    navigator.clipboard
      ?.writeText(url.toString())
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => window.prompt("Copy this invite link:", url.toString()));
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
      <div className="space-y-4">
        <div className={card}>
          <div className="text-faint text-xs tracking-[0.18em] uppercase">
            Room code
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-4">
            <div
              className="font-mono text-5xl font-semibold tracking-[0.25em]"
              data-testid="room-code"
            >
              {room.code}
            </div>
            <button className={btnGhost} onClick={invite}>
              {copied ? "Link copied ✓" : "Copy invite link"}
            </button>
          </div>
          <p className="text-muted mt-3 text-sm">
            Friends go to Battle Arena on StudyHub and type this code, or open
            the invite link. Up to {MAX_PLAYERS} players.
          </p>
        </div>

        <div className={card}>
          <h2 className="font-display text-xl">Battle settings</h2>
          {host ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <Labeled label="Course">
                <select
                  className={field}
                  value={s.courseId}
                  onChange={(e) =>
                    set({ courseId: e.target.value as CourseId })
                  }
                >
                  {battleCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </Labeled>
              <Labeled label="Unit">
                <select
                  className={field}
                  value={s.unitId}
                  onChange={(e) => set({ unitId: e.target.value })}
                >
                  <option value="">Whole course</option>
                  {units.map((u) => (
                    <option key={u.id} value={u.id}>
                      Unit {u.number}: {u.title}
                    </option>
                  ))}
                </select>
              </Labeled>
              <Labeled label="Lesson">
                <select
                  className={field}
                  value={s.lessonId}
                  disabled={!unit}
                  onChange={(e) => set({ lessonId: e.target.value })}
                >
                  <option value="">
                    {unit ? "Whole unit" : "Pick a unit first"}
                  </option>
                  {lessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.code} {l.title}
                    </option>
                  ))}
                </select>
              </Labeled>
              <Labeled label="Questions">
                <select
                  className={field}
                  value={s.count}
                  onChange={(e) => set({ count: Number(e.target.value) })}
                >
                  {COUNTS.map((n) => (
                    <option key={n} value={n}>
                      {n} questions
                    </option>
                  ))}
                </select>
              </Labeled>
              <Labeled label="Difficulty">
                <select
                  className={field}
                  value={s.difficulty}
                  onChange={(e) =>
                    set({
                      difficulty: e.target
                        .value as BattleSettings["difficulty"],
                    })
                  }
                >
                  <option value="mixed">Mixed</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </Labeled>
              <Labeled label="Question type">
                <select
                  className={field}
                  value={s.style}
                  onChange={(e) =>
                    set({ style: e.target.value as BattleSettings["style"] })
                  }
                >
                  <option value="ap">AP exam style only</option>
                  <option value="all">AP style + skill drills</option>
                </select>
              </Labeled>
              <Labeled label="Timer">
                <select
                  className={field}
                  value={String(s.timer)}
                  onChange={(e) =>
                    set({
                      timer:
                        e.target.value === "pace"
                          ? "pace"
                          : Number(e.target.value),
                    })
                  }
                >
                  {TIMERS.map((t) => (
                    <option key={t} value={String(t)}>
                      {t === "pace"
                        ? "Real exam pace"
                        : `${t} seconds per question`}
                    </option>
                  ))}
                </select>
              </Labeled>
            </div>
          ) : (
            <ul className="text-muted mt-3 space-y-1 text-sm">
              {describeSettings(s).map((line) => (
                <li key={line}>– {line}</li>
              ))}
              <li className="text-faint pt-2">The host picks the settings.</li>
            </ul>
          )}
          <p
            className={`mt-4 text-sm ${available ? "text-muted" : "text-bad"}`}
          >
            {available === 0
              ? "No questions match these settings. Try mixed difficulty or include skill drills."
              : available < s.count
                ? `Only ${available} questions match, so the battle will have ${available}.`
                : `${available} questions match. Each battle picks ${s.count} at random.`}
          </p>
          {s.timer === "pace" && (
            <p className="text-faint mt-1 text-xs">
              Real exam pace: Physics 1 = 2 min a question, Precalculus = about
              3 min, World History = 1 min. A question ends early once everyone
              has answered.
            </p>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className={card}>
          <h2 className="font-display text-xl">
            Players{" "}
            <span className="text-faint text-base">
              {connected.length}/{MAX_PLAYERS}
            </span>
          </h2>
          <ul className="mt-4 space-y-1.5" data-testid="lobby-players">
            {connected.map((p) => (
              <li
                key={p.id}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm ${
                  p.id === me ? "bg-accent/10" : "bg-raised"
                }`}
              >
                <span className="flex-1 truncate">
                  {p.name}
                  {p.id === me && <span className="text-faint"> (you)</span>}
                </span>
                {p.isHost && <span className="text-warn text-xs">host</span>}
              </li>
            ))}
          </ul>
          {connected.length < 2 && (
            <p className="text-faint mt-3 text-sm">
              Waiting for friends to join…
            </p>
          )}

          {host ? (
            <>
              <button
                className={`${btn} mt-5 w-full`}
                disabled={connected.length < 2 || available === 0}
                onClick={() => setStartError(host.start())}
              >
                Start battle
              </button>
              {startError && (
                <p className="text-bad mt-2 text-sm">{startError}</p>
              )}
            </>
          ) : (
            <p className="text-muted mt-5 text-sm">
              Waiting for the host to start…
            </p>
          )}
          <button className={`${btnGhost} mt-3 w-full`} onClick={onLeave}>
            {host ? "Close room" : "Leave room"}
          </button>
        </div>

        <div className={card}>
          <h2 className="font-display text-lg">Scoring</h2>
          <p className="text-muted mt-2 text-sm leading-relaxed">
            Right answer: 100 points, plus up to 50 more for speed. Wrong
            answer: 0, however fast. So being right always beats being quick.
          </p>
        </div>
      </div>
    </div>
  );
}

function Labeled({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-faint mb-1 block text-xs">{label}</span>
      {children}
    </label>
  );
}
