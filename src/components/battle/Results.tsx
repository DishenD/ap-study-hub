"use client";

import { useMemo } from "react";
import { lessonLabel } from "@/content";
import { answerText } from "@/lib/grade";
import type { RoomState, RoundResult } from "@/lib/battle/game";
import { allRecords } from "@/lib/battle/records";
import type { Question } from "@/lib/types";
import QuestionView from "../QuestionView";
import { btn, btnGhost, card, ranked, secs } from "./ui";

export interface PlayedRound {
  q: Question;
  results: Record<string, RoundResult>;
}

export default function Results({
  room,
  me,
  rounds,
  isHost,
  onPlayAgain,
  onLeave,
}: {
  room: RoomState;
  me: string;
  rounds: Record<number, PlayedRound>;
  isHost: boolean;
  onPlayAgain: () => void;
  onLeave: () => void;
}) {
  const order = ranked(room.players);
  const played = Object.keys(rounds)
    .map(Number)
    .sort((a, b) => a - b)
    .map((i) => ({ i, ...rounds[i] }));
  const top = order[0];
  const tie = order.length > 1 && order[1].score === top.score;
  const headline = tie
    ? "It's a tie!"
    : top.id === me
      ? "You win!"
      : `${top.name} wins!`;

  // Records were saved before this screen showed, so they include this battle.
  const records = useMemo(() => {
    const names = new Set(
      room.players.filter((p) => p.id !== me).map((p) => p.name.toLowerCase()),
    );
    return allRecords().filter((r) => names.has(r.name.toLowerCase()));
  }, [room.players, me]);

  function stats(id: string) {
    const rs = played.map((r) => r.results[id]).filter(Boolean);
    const times = rs.filter((r) => r.ms != null).map((r) => r.ms!);
    return {
      correct: rs.filter((r) => r.correct).length,
      avg: times.length
        ? times.reduce((a, b) => a + b, 0) / times.length
        : null,
    };
  }

  return (
    <div className="space-y-4">
      <div className={card}>
        <div className="text-faint text-xs tracking-[0.18em] uppercase">
          Final results
        </div>
        <h2 className="font-display mt-1 text-4xl" data-testid="headline">
          {headline}
        </h2>
        <table className="mt-5 w-full text-sm">
          <thead className="text-faint text-left text-xs">
            <tr>
              <th className="py-1 font-normal">#</th>
              <th className="py-1 font-normal">Player</th>
              <th className="py-1 text-right font-normal">Points</th>
              <th className="py-1 text-right font-normal">Correct</th>
              <th className="py-1 text-right font-normal">Avg. time</th>
            </tr>
          </thead>
          <tbody>
            {order.map((p, i) => {
              const s = stats(p.id);
              return (
                <tr
                  key={p.id}
                  className={`border-line border-t ${p.id === me ? "text-accent" : ""}`}
                >
                  <td className="py-2">{i === 0 && !tie ? "🏆" : i + 1}</td>
                  <td className="py-2">
                    {p.name}
                    {p.id === me && " (you)"}
                    {!p.connected && (
                      <span className="text-faint"> · left early</span>
                    )}
                  </td>
                  <td className="py-2 text-right font-semibold tabular-nums">
                    {p.score}
                  </td>
                  <td className="py-2 text-right tabular-nums">
                    {s.correct}/{played.length}
                  </td>
                  <td className="py-2 text-right tabular-nums">
                    {secs(s.avg)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <div className="mt-6 flex flex-wrap gap-3">
          {isHost ? (
            <button className={btn} onClick={onPlayAgain}>
              Play again
            </button>
          ) : (
            <span className="text-muted self-center text-sm">
              The host can start another round in this room.
            </span>
          )}
          <button className={btnGhost} onClick={onLeave}>
            {isHost ? "Close room" : "Leave room"}
          </button>
        </div>
      </div>

      {records.length > 0 && (
        <div className={card}>
          <h2 className="font-display text-xl">Head-to-head</h2>
          <p className="text-faint mt-1 text-xs">
            Your all-time record against each player, saved in this browser.
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {records.map((r) => (
              <li
                key={r.name}
                className="bg-raised flex items-center gap-3 rounded-lg px-3 py-2"
              >
                <span className="flex-1">vs {r.name}</span>
                <span className="text-good">{r.wins} W</span>
                <span className="text-bad">{r.losses} L</span>
                {r.ties > 0 && <span className="text-muted">{r.ties} T</span>}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={card}>
        <h2 className="font-display text-xl">Question by question</h2>
        <p className="text-faint mt-1 text-xs">
          Questions you missed are open, with the explanation.
        </p>
        <div className="mt-4 space-y-2">
          {played.map(({ i, q, results }) => {
            const mine = results[me];
            return (
              <details
                key={i}
                open={!mine?.correct}
                className="border-line rounded-xl border"
              >
                <summary className="flex cursor-pointer flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 text-sm">
                  <span className={mine?.correct ? "text-good" : "text-bad"}>
                    {mine?.correct ? "✓" : "✗"}
                  </span>
                  <span className="font-medium">Q{i + 1}</span>
                  <span className="text-muted min-w-0 flex-1 truncate">
                    {lessonLabel(q)}
                  </span>
                  <span className="flex flex-wrap gap-3 text-xs">
                    {order.map((p) => {
                      const r = results[p.id];
                      if (!r) return null;
                      return (
                        <span key={p.id} className="text-faint">
                          {p.name}{" "}
                          <span
                            className={r.correct ? "text-good" : "text-bad"}
                          >
                            {r.correct ? "✓" : "✗"}
                          </span>{" "}
                          {secs(r.ms)} · +{r.points}
                        </span>
                      );
                    })}
                  </span>
                </summary>
                <div className="border-line border-t px-4 py-4">
                  <QuestionView
                    q={q}
                    response={mine?.response ?? (q.kind === "multi" ? [] : "")}
                    reveal
                    onChange={() => {}}
                  />
                  <div className="mt-4 text-sm">
                    <span className="text-faint">Answer: </span>
                    {answerText(q)}
                  </div>
                  <p className="text-muted mt-2 text-sm leading-relaxed">
                    {q.explanation}
                  </p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </div>
  );
}
