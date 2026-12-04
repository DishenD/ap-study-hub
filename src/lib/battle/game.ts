// Battle Arena game rules. The host's browser runs one HostGame; every
// player (the host included) only sees the RoomState snapshots it sends out.
// Nothing here touches the network, so the rules can be tested on their own.

import type { CourseId, Difficulty, Question } from "@/lib/types";
import { grade, pickRandom, type Response } from "@/lib/grade";
import { questionsFor } from "@/content";

/** Bump when the messages change, so an old open tab can't join a new room. */
export const PROTOCOL = 1;
export const MAX_PLAYERS = 8;
/** Extra time the host waits for answers still on their way over the network. */
export const GRACE_MS = 2000;
export const BASE_POINTS = 100;
export const MAX_SPEED_BONUS = 50;

export type Phase = "lobby" | "question" | "reveal" | "done";

export interface BattleSettings {
  courseId: CourseId;
  unitId: string; // "" = whole course
  lessonId: string; // "" = whole unit
  count: number;
  difficulty: "mixed" | Difficulty;
  /** "ap" = AP exam-style questions only; "all" = also the skill drills. */
  style: "ap" | "all";
  /** "pace" = the real exam's time per question; a number = seconds. */
  timer: "pace" | number;
}

export const defaultSettings: BattleSettings = {
  courseId: "physics-1",
  unitId: "",
  lessonId: "",
  count: 10,
  difficulty: "mixed",
  style: "ap",
  timer: "pace",
};

export interface PlayerPublic {
  id: string;
  name: string;
  score: number;
  correct: number;
  connected: boolean;
  isHost: boolean;
  /** Has locked in an answer to the current question. */
  answered: boolean;
}

export interface RoundResult {
  response: Response | null;
  correct: boolean;
  points: number;
  /** Time taken in ms; null = no answer before time ran out. */
  ms: number | null;
}

export interface RoomState {
  code: string;
  /** New for every game in the room, so records are counted once per game. */
  battleId: string;
  phase: Phase;
  settings: BattleSettings;
  players: PlayerPublic[];
  index: number; // current question, from 0
  total: number;
  /** During "question" the answer and explanation are blanked out. */
  question: Question | null;
  limitMs: number;
  /** Everyone's result for the current question (only during "reveal"). */
  results: Record<string, RoundResult> | null;
}

/** Messages a player sends to the host. */
export type ClientMsg =
  | { t: "hello"; name: string; v: number }
  | { t: "answer"; index: number; response: Response | null; ms: number };

/** Messages the host sends to a player. */
export type HostMsg =
  { t: "state"; state: RoomState } | { t: "reject"; reason: string };

export const HOST_ID = "host";

// ---------- Question pool and timing ----------

export function poolFor(s: BattleSettings): Question[] {
  return questionsFor({
    courseId: s.courseId,
    unitId: s.unitId || undefined,
    lessonId: s.lessonId || undefined,
  }).filter(
    (q) =>
      (s.style === "all" || q.ap) &&
      (s.difficulty === "mixed" || q.difficulty === s.difficulty),
  );
}

/** Seconds per question at real AP exam pace. */
export function paceSeconds(q: Question): number {
  switch (q.courseId) {
    case "physics-1": // 40 MCQ in 80 min
      return q.ap ? 120 : q.kind === "numeric" ? 90 : 60;
    case "precalc": // Part A: 28 in 80 min; Part B (calculator): 12 in 40 min
      return q.ap ? (q.calc ? 200 : 170) : 90;
    case "world-history": // 55 in 55 min
      return q.ap ? 60 : 30;
    default:
      return 60;
  }
}

export function limitMsFor(q: Question, timer: BattleSettings["timer"]) {
  return (timer === "pace" ? paceSeconds(q) : timer) * 1000;
}

/** 100 for a right answer plus up to 50 for speed. A wrong answer scores 0. */
export function pointsFor(correct: boolean, ms: number, limitMs: number) {
  if (!correct) return 0;
  const left = Math.max(0, 1 - ms / limitMs);
  return BASE_POINTS + Math.round(MAX_SPEED_BONUS * left);
}

/** A copy of the question with the answer removed, sent while players are answering. */
export function hideAnswer(q: Question): Question {
  const base = { ...q, explanation: "" };
  switch (q.kind) {
    case "mcq":
      return { ...base, kind: "mcq", choices: q.choices, answer: "" };
    case "multi":
      return { ...base, kind: "multi", choices: q.choices, answer: [] };
    case "numeric":
      return { ...base, kind: "numeric", unit: q.unit, answer: 0 };
  }
}

export function makeCode() {
  // No 0/O, 1/I/L, so codes are easy to read out loud.
  const abc = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 5; i++) s += abc[Math.floor(Math.random() * abc.length)];
  return s;
}

function cleanName(raw: unknown) {
  const s = typeof raw === "string" ? raw : "";
  return s.replace(/\s+/g, " ").trim().slice(0, 20) || "Player";
}

// ---------- The host's game ----------

interface Player extends Omit<PlayerPublic, "answered"> {
  answer: { response: Response | null; ms: number | null } | null;
}

export class HostGame {
  private players: Player[] = [];
  private settings: BattleSettings = { ...defaultSettings };
  private phase: Phase = "lobby";
  private order: Question[] = [];
  private index = 0;
  private limitMs = 0;
  private results: Record<string, RoundResult> | null = null;
  private battleId = "";
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    readonly code: string,
    hostName: string,
    private readonly emit: (s: RoomState) => void,
    private readonly now: () => number = () => Date.now(),
  ) {
    this.players.push(this.newPlayer(HOST_ID, hostName, true));
    this.battleId = `${code}-${this.now()}`;
  }

  private newPlayer(id: string, name: string, isHost = false): Player {
    let n = cleanName(name);
    const taken = (x: string) =>
      this.players.some((p) => p.name.toLowerCase() === x.toLowerCase());
    for (let i = 2; taken(n); i++) n = `${cleanName(name)} ${i}`;
    return {
      id,
      name: n,
      score: 0,
      correct: 0,
      connected: true,
      isHost,
      answer: null,
    };
  }

  /** Returns a reason when the player can't join, or null when they joined. */
  join(id: string, name: string, version: number): string | null {
    if (version !== PROTOCOL)
      return "This room is on a newer version of StudyHub. Refresh the page and join again.";
    const back = this.players.find((p) => p.id === id);
    if (back) {
      back.connected = true;
      this.send();
      return null;
    }
    if (this.phase !== "lobby")
      return "That battle has already started. Wait for it to finish, then join.";
    if (this.players.filter((p) => p.connected).length >= MAX_PLAYERS)
      return `That room is full (${MAX_PLAYERS} players).`;
    this.players.push(this.newPlayer(id, name));
    this.send();
    return null;
  }

  leave(id: string) {
    const p = this.players.find((x) => x.id === id);
    if (!p) return;
    if (this.phase === "lobby") {
      this.players = this.players.filter((x) => x.id !== id);
    } else {
      p.connected = false;
    }
    this.send();
    if (this.phase === "question") this.maybeEndRound();
  }

  handle(id: string, msg: ClientMsg) {
    if (msg.t === "answer") this.answer(id, msg.index, msg.response, msg.ms);
  }

  setSettings(patch: Partial<BattleSettings>) {
    if (this.phase !== "lobby") return;
    const next = { ...this.settings, ...patch };
    if (patch.courseId && patch.courseId !== this.settings.courseId) {
      next.unitId = "";
      next.lessonId = "";
    }
    if (patch.unitId !== undefined && patch.unitId !== this.settings.unitId)
      next.lessonId = "";
    this.settings = next;
    this.send();
  }

  /** Returns a reason when the battle can't start yet. */
  start(): string | null {
    if (this.phase !== "lobby") return "The battle has already started.";
    if (this.players.filter((p) => p.connected).length < 2)
      return "Wait for at least one friend to join.";
    const pool = poolFor(this.settings);
    if (!pool.length) return "No questions match these settings.";
    this.order = pickRandom(pool, this.settings.count);
    for (const p of this.players) {
      p.score = 0;
      p.correct = 0;
    }
    this.index = 0;
    this.ask();
    return null;
  }

  /** Host: go on from the answer screen to the next question (or the results). */
  next() {
    if (this.phase !== "reveal") return;
    if (this.index + 1 >= this.order.length) {
      this.phase = "done";
      this.results = null;
      this.send();
      return;
    }
    this.index++;
    this.ask();
  }

  /** Host: back to the lobby with everyone still here, ready for a new game. */
  playAgain() {
    if (this.phase !== "done") return;
    this.players = this.players.filter((p) => p.connected);
    for (const p of this.players) {
      p.score = 0;
      p.correct = 0;
      p.answer = null;
    }
    this.phase = "lobby";
    this.order = [];
    this.index = 0;
    this.results = null;
    this.battleId = `${this.code}-${this.now()}`;
    this.send();
  }

  dispose() {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }

  private ask() {
    const q = this.order[this.index];
    this.phase = "question";
    this.limitMs = limitMsFor(q, this.settings.timer);
    this.results = null;
    for (const p of this.players) p.answer = null;
    this.dispose();
    this.timer = setTimeout(() => this.endRound(), this.limitMs + GRACE_MS);
    this.send();
  }

  private answer(
    id: string,
    index: number,
    response: Response | null,
    ms: number,
  ) {
    const p = this.players.find((x) => x.id === id);
    if (!p || this.phase !== "question" || index !== this.index || p.answer)
      return;
    const t = Number.isFinite(ms)
      ? Math.min(Math.max(0, ms), this.limitMs)
      : this.limitMs;
    p.answer = { response, ms: response === null ? null : t };
    this.send();
    this.maybeEndRound();
  }

  private maybeEndRound() {
    const waiting = this.players.some((p) => p.connected && !p.answer);
    if (!waiting) this.endRound();
  }

  private endRound() {
    if (this.phase !== "question") return;
    this.dispose();
    const q = this.order[this.index];
    const results: Record<string, RoundResult> = {};
    for (const p of this.players) {
      const a = p.answer;
      const correct = !!a && a.response !== null && grade(q, a.response);
      const points =
        correct && a?.ms != null ? pointsFor(true, a.ms, this.limitMs) : 0;
      p.score += points;
      if (correct) p.correct++;
      results[p.id] = {
        response: a?.response ?? null,
        correct,
        points,
        ms: a?.ms ?? null,
      };
    }
    this.results = results;
    this.phase = "reveal";
    this.send();
  }

  snapshot(): RoomState {
    const q = this.order[this.index] ?? null;
    return {
      code: this.code,
      battleId: this.battleId,
      phase: this.phase,
      settings: this.settings,
      players: this.players.map(({ answer, ...p }) => ({
        ...p,
        answered: !!answer,
      })),
      index: this.index,
      total: this.order.length,
      question:
        this.phase === "question" && q
          ? hideAnswer(q)
          : this.phase === "reveal"
            ? q
            : null,
      limitMs: this.limitMs,
      results: this.phase === "reveal" ? this.results : null,
    };
  }

  private send() {
    this.emit(this.snapshot());
  }
}
