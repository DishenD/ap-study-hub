"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RoomState } from "@/lib/battle/game";
import { createRoom, joinRoom, type Session } from "@/lib/battle/net";
import {
  allRecords,
  countBattle,
  savedName,
  saveName,
  type H2HRecord,
} from "@/lib/battle/records";
import { recordAttempt } from "@/lib/progress";
import Lobby from "./Lobby";
import Results, { type PlayedRound } from "./Results";
import Round from "./Round";
import { btn, btnGhost, card, field } from "./ui";

export default function BattleArena() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [records, setRecords] = useState<H2HRecord[]>([]);
  const [session, setSession] = useState<Session | null>(null);
  const [room, setRoom] = useState<RoomState | null>(null);
  const [rounds, setRounds] = useState<{
    battleId: string;
    byIndex: Record<number, PlayedRound>;
  }>({ battleId: "", byIndex: {} });
  const [busy, setBusy] = useState<"create" | "join" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sessionRef = useRef<Session | null>(null);
  const meRef = useRef("");
  const counted = useRef(new Set<string>());

  // Saved name and ?room=CODE invite links (read after load: static site).
  useEffect(() => {
    setName(savedName());
    setRecords(allRecords());
    const r = new URLSearchParams(window.location.search).get("room");
    if (r) setCode(r.toUpperCase().slice(0, 5));
  }, []);

  // Leaving the page closes the room (or leaves it).
  useEffect(() => () => sessionRef.current?.close(), []);

  const onState = useCallback((s: RoomState) => {
    setRoom(s);
    if (s.phase === "reveal" && s.question && s.results) {
      const played = { q: s.question, results: s.results };
      setRounds((prev) => ({
        battleId: s.battleId,
        byIndex: {
          ...(prev.battleId === s.battleId ? prev.byIndex : {}),
          [s.index]: played,
        },
      }));
      // Battle answers count toward practice progress, like any other attempt.
      const key = `${s.battleId}:${s.index}`;
      const mine = s.results[meRef.current];
      if (mine && mine.response !== null && !counted.current.has(key)) {
        counted.current.add(key);
        recordAttempt({
          questionId: s.question.id,
          correct: mine.correct,
          at: Date.now(),
          ms: mine.ms ?? s.limitMs,
        });
      }
    }
    if (s.phase === "done") {
      const me = s.players.find((p) => p.id === meRef.current);
      if (me)
        countBattle(
          s.battleId,
          me.score,
          s.players
            .filter((p) => p.id !== me.id)
            .map((p) => ({ name: p.name, score: p.score })),
        );
    }
  }, []);

  const reset = useCallback((reason: string | null) => {
    sessionRef.current = null;
    meRef.current = "";
    setSession(null);
    setRoom(null);
    setRounds({ battleId: "", byIndex: {} });
    setError(reason);
    setRecords(allRecords());
  }, []);

  async function go(kind: "create" | "join") {
    const n = name.trim();
    if (!n)
      return setError("Type your name first, so friends know who you are.");
    if (kind === "join" && code.trim().length !== 5)
      return setError("Room codes are 5 letters and numbers.");
    saveName(n);
    setError(null);
    setBusy(kind);
    try {
      const handlers = { onState, onEnd: (reason: string) => reset(reason) };
      const s =
        kind === "create"
          ? await createRoom(n, handlers)
          : await joinRoom(code, n, handlers);
      sessionRef.current = s;
      meRef.current = s.me;
      setSession(s);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setBusy(null);
    }
  }

  function leave() {
    sessionRef.current?.close();
    reset(null);
  }

  const header = (
    <div className="mb-6">
      <div className="text-faint text-xs tracking-[0.18em] uppercase">
        Live quiz battles
      </div>
      <h1 className="font-display mt-2 text-4xl tracking-tight">
        Battle Arena
      </h1>
    </div>
  );

  if (session && room) {
    const me = session.me;
    return (
      <div>
        {header}
        {room.phase === "lobby" && (
          <Lobby room={room} me={me} session={session} onLeave={leave} />
        )}
        {(room.phase === "question" || room.phase === "reveal") &&
          room.question && (
            <Round
              key={`${room.battleId}-${room.index}`}
              room={room}
              me={me}
              session={session}
            />
          )}
        {room.phase === "done" && (
          <Results
            room={room}
            me={me}
            rounds={rounds.battleId === room.battleId ? rounds.byIndex : {}}
            isHost={!!session.host}
            onPlayAgain={() => session.host?.playAgain()}
            onLeave={leave}
          />
        )}
      </div>
    );
  }

  return (
    <div>
      {header}
      <p className="text-muted max-w-2xl leading-relaxed">
        Race your friends on the same AP questions at the same time. One person
        makes a room and shares the code, everyone joins, and the host picks the
        course, unit or lesson. Works for Physics 1, Precalculus and World
        History.
      </p>

      <div className="mt-8 max-w-sm">
        <label className="block">
          <span className="text-faint mb-1 block text-xs">Your name</span>
          <input
            className={field}
            value={name}
            maxLength={20}
            placeholder="What friends will see"
            onChange={(e) => setName(e.target.value)}
            data-testid="name"
          />
        </label>
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className={card}>
          <h2 className="font-display text-xl">Make a room</h2>
          <p className="text-muted mt-2 text-sm">
            You&apos;ll be the host: you pick the settings and start the battle.
            Keep this tab open while you play.
          </p>
          <button
            className={`${btn} mt-5`}
            disabled={!!busy}
            onClick={() => go("create")}
          >
            {busy === "create" ? "Making room…" : "Make a room"}
          </button>
        </div>
        <form
          className={card}
          onSubmit={(e) => {
            e.preventDefault();
            go("join");
          }}
        >
          <h2 className="font-display text-xl">Join a room</h2>
          <p className="text-muted mt-2 text-sm">
            Type the 5-character code your friend sees on their screen.
          </p>
          <div className="mt-5 flex gap-2">
            <input
              className={`${field} max-w-40 font-mono text-base tracking-[0.3em] uppercase`}
              value={code}
              maxLength={5}
              placeholder="CODE"
              onChange={(e) =>
                setCode(e.target.value.replace(/[^a-z0-9]/gi, "").toUpperCase())
              }
              data-testid="code"
            />
            <button className={btn} disabled={!!busy} type="submit">
              {busy === "join" ? "Joining…" : "Join"}
            </button>
          </div>
        </form>
      </div>

      {error && (
        <p className="text-bad mt-4 text-sm" data-testid="error">
          {error}
        </p>
      )}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className={card}>
          <h2 className="font-display text-lg">How it works</h2>
          <ul className="text-muted mt-3 space-y-1.5 text-sm">
            <li>– 2 to 8 players: 1v1, 1v1v1 or a whole group.</li>
            <li>
              – Right answer: 100 points + up to 50 for speed. Wrong: 0, however
              fast.
            </li>
            <li>
              – Multiple choice locks in as soon as you click, so be sure.
            </li>
            <li>
              – After each question everyone sees the answer and why. At the
              end: rankings, times and every missed question explained.
            </li>
            <li>– Battle answers also count toward your Dashboard progress.</li>
          </ul>
          <p className="text-faint mt-4 text-xs leading-relaxed">
            Battles connect your browsers to each other directly, so there are
            no accounts. If a friend can&apos;t join, a school or work network
            may be blocking it: try home Wi-Fi or a phone hotspot.
          </p>
        </div>
        <div className={card}>
          <h2 className="font-display text-lg">Head-to-head records</h2>
          {records.length ? (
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
          ) : (
            <p className="text-muted mt-3 text-sm">
              Play a battle and your record against each friend shows up here.
            </p>
          )}
        </div>
      </div>

      {session && !room && (
        <div className="mt-4">
          <button className={btnGhost} onClick={leave}>
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
