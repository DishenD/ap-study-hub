"use client";

import { useCallback, useEffect, useState } from "react";
import { lessonLabel } from "@/content";
import { answerText, parseNumber, type Response } from "@/lib/grade";
import type { RoomState } from "@/lib/battle/game";
import type { Session } from "@/lib/battle/net";
import type { Question } from "@/lib/types";
import QuestionView from "../QuestionView";
import { Scoreboard, btn, card, courseAccent, ranked, secs } from "./ui";

function hasAnswer(q: Question, r: Response) {
  if (q.kind === "multi") return Array.isArray(r) && r.length > 0;
  if (q.kind === "numeric")
    return typeof r === "string" && parseNumber(r) !== null;
  return r !== "";
}

/** One question: answering, then the answer screen. Remounted for each question. */
export default function Round({
  room,
  me,
  session,
}: {
  room: RoomState;
  me: string;
  session: Session;
}) {
  const q = room.question!;
  const revealing = room.phase === "reveal";
  const [response, setResponse] = useState<Response>(
    q.kind === "multi" ? [] : "",
  );
  const [sent, setSent] = useState(false);
  const [shownAt] = useState(() => performance.now());
  const [now, setNow] = useState(shownAt);

  useEffect(() => {
    if (revealing) return;
    const t = setInterval(() => setNow(performance.now()), 100);
    return () => clearInterval(t);
  }, [revealing]);

  const submit = useCallback(
    (r: Response | null) => {
      if (sent || revealing) return;
      setSent(true);
      session.answer(room.index, r, performance.now() - shownAt);
    },
    [sent, revealing, session, room.index, shownAt],
  );

  const left = Math.max(0, room.limitMs - (now - shownAt));
  // Time's up: send whatever is filled in (or nothing) so the round can end.
  useEffect(() => {
    if (!revealing && !sent && left <= 0)
      submit(hasAnswer(q, response) ? response : null);
  }, [left, revealing, sent, submit, q, response]);

  const waitingOn = room.players.filter(
    (p) => p.connected && !p.answered,
  ).length;
  const mine = room.results?.[me];
  const hostName = room.players.find((p) => p.isHost)?.name ?? "the host";
  const last = room.index + 1 >= room.total;

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
      <div className={card}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="text-sm">
            <span
              className="font-semibold"
              style={{ color: courseAccent(q.courseId) }}
            >
              Question {room.index + 1} of {room.total}
            </span>
            <span className="text-faint"> · {lessonLabel(q)}</span>
          </div>
          {!revealing && (
            <div
              className={`font-mono text-lg tabular-nums ${
                left < 10000 ? "text-bad" : "text-muted"
              }`}
              data-testid="timer"
            >
              {Math.ceil(left / 1000)}s
            </div>
          )}
        </div>
        {!revealing && (
          <div className="bg-raised mt-2 mb-5 h-1.5 overflow-hidden rounded-full">
            <div
              className={`h-full ${left < 10000 ? "bg-bad" : "bg-accent"}`}
              style={{ width: `${(100 * left) / room.limitMs}%` }}
            />
          </div>
        )}
        {revealing && (
          <div className="mt-3 mb-5">
            <div
              className={`rounded-xl px-4 py-3 text-sm font-medium ${
                mine?.correct ? "bg-good/10 text-good" : "bg-bad/10 text-bad"
              }`}
              data-testid="verdict"
            >
              {mine?.correct
                ? `Correct! +${mine.points} points (${secs(mine.ms)})`
                : mine?.response == null
                  ? "Time ran out. 0 points."
                  : "Not quite. 0 points."}
            </div>
          </div>
        )}

        <QuestionView
          q={q}
          response={response}
          reveal={revealing}
          onChange={(r) => {
            if (sent || revealing) return;
            setResponse(r);
            // Multiple choice locks in on click, like a quiz show.
            if (q.kind === "mcq") submit(r);
          }}
          onSubmit={() => hasAnswer(q, response) && submit(response)}
        />

        {!revealing && !sent && q.kind !== "mcq" && (
          <button
            className={`${btn} mt-5`}
            disabled={!hasAnswer(q, response)}
            onClick={() => submit(response)}
          >
            Lock in answer
          </button>
        )}
        {!revealing && sent && (
          <p className="text-muted mt-5 text-sm" data-testid="locked">
            Locked in.{" "}
            {waitingOn > 0
              ? `Waiting for ${waitingOn} more player${waitingOn > 1 ? "s" : ""}…`
              : "Checking answers…"}
          </p>
        )}

        {revealing && (
          <div className="mt-6 space-y-4">
            <div className="text-sm">
              <span className="text-faint">Answer: </span>
              {answerText(q)}
            </div>
            <div className="border-line bg-raised rounded-xl border p-4 text-sm leading-relaxed">
              <div className="text-faint mb-1 text-xs tracking-wider uppercase">
                Why
              </div>
              {q.explanation}
            </div>
          </div>
        )}
      </div>

      <div className="space-y-4">
        <div className={card}>
          <h2 className="font-display text-lg">Scores</h2>
          <div className="mt-3">
            <Scoreboard
              players={room.players}
              me={me}
              showAnswered={!revealing}
            />
          </div>
        </div>

        {revealing && room.results && (
          <div className={card}>
            <h2 className="font-display text-lg">This question</h2>
            <ul className="mt-3 space-y-1.5 text-sm">
              {ranked(room.players).map((p) => {
                const r = room.results![p.id];
                if (!r) return null;
                return (
                  <li key={p.id} className="flex items-center gap-2">
                    <span className={r.correct ? "text-good" : "text-bad"}>
                      {r.correct ? "✓" : "✗"}
                    </span>
                    <span className="min-w-0 flex-1 truncate">{p.name}</span>
                    <span className="text-faint text-xs">{secs(r.ms)}</span>
                    <span className="w-10 text-right tabular-nums">
                      +{r.points}
                    </span>
                  </li>
                );
              })}
            </ul>
            {session.host ? (
              <button
                className={`${btn} mt-5 w-full`}
                onClick={() => session.host!.next()}
              >
                {last ? "See final results" : "Next question"}
              </button>
            ) : (
              <p className="text-muted mt-5 text-sm">
                Waiting for {hostName} to go on…
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
