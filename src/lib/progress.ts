"use client";

import { useSyncExternalStore } from "react";

// Progress is kept in this browser for now. When accounts arrive (Supabase),
// the same functions will read/write the database instead.

export interface Attempt {
  questionId: string;
  correct: boolean;
  at: number; // ms timestamp
  ms: number; // time spent answering
}

export interface ProgressState {
  attempts: Attempt[];
  flagged: string[]; // question ids reported as possibly wrong
}

const KEY = "studyhub.progress.v1";
const EMPTY: ProgressState = { attempts: [], flagged: [] };
let cache: ProgressState | null = null;
const listeners = new Set<() => void>();

function load(): ProgressState {
  if (cache) return cache;
  try {
    const raw = window.localStorage.getItem(KEY);
    cache = raw ? { ...EMPTY, ...JSON.parse(raw) } : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache!;
}

function save(next: ProgressState) {
  cache = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage blocked — progress just won't persist */
  }
  listeners.forEach((l) => l());
}

export function recordAttempt(a: Attempt) {
  const s = load();
  save({ ...s, attempts: [...s.attempts, a] });
}

export function toggleFlag(questionId: string) {
  const s = load();
  const flagged = s.flagged.includes(questionId)
    ? s.flagged.filter((id) => id !== questionId)
    : [...s.flagged, questionId];
  save({ ...s, flagged });
}

export function resetProgress() {
  save(EMPTY);
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useProgress(): ProgressState {
  return useSyncExternalStore(subscribe, load, () => EMPTY);
}

// ---------- Derived stats ----------

/** Latest attempt per question. */
export function latestByQuestion(attempts: Attempt[]) {
  const m = new Map<string, Attempt>();
  for (const a of attempts) m.set(a.questionId, a);
  return m;
}

/** A question counts as mastered when your most recent attempt was correct. */
export function masteredIds(attempts: Attempt[]) {
  return new Set(
    [...latestByQuestion(attempts)]
      .filter(([, a]) => a.correct)
      .map(([id]) => id),
  );
}

function dayKey(ms: number) {
  const d = new Date(ms);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

/** Consecutive days (ending today or yesterday) with at least one answer. */
export function streakDays(attempts: Attempt[]) {
  const days = new Set(attempts.map((a) => dayKey(a.at)));
  const d = new Date();
  if (!days.has(dayKey(d.getTime()))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (days.has(dayKey(d.getTime()))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
