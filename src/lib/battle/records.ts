"use client";

// Head-to-head records, kept in this browser (like practice progress).
// Friends are matched by name, since there are no accounts yet.

export interface H2HRecord {
  name: string;
  wins: number;
  losses: number;
  ties: number;
  last: number; // ms timestamp of the latest battle
}

interface Store {
  byName: { [key: string]: H2HRecord };
  counted: string[]; // battle ids already counted
}

const KEY = "studyhub.battle.records.v1";
const NAME_KEY = "studyhub.battle.name";

function load(): Store {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Store;
  } catch {}
  return { byName: {}, counted: [] };
}

function save(s: Store) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}

export function allRecords(): H2HRecord[] {
  return Object.values(load().byName).sort((a, b) => b.last - a.last);
}

/** Adds one finished battle. Safe to call twice: each battle counts once. */
export function countBattle(
  battleId: string,
  myScore: number,
  opponents: { name: string; score: number }[],
) {
  const s = load();
  if (s.counted.includes(battleId)) return;
  for (const o of opponents) {
    const key = o.name.toLowerCase();
    const r = (s.byName[key] ??= {
      name: o.name,
      wins: 0,
      losses: 0,
      ties: 0,
      last: 0,
    });
    r.name = o.name;
    r.last = Date.now();
    if (myScore > o.score) r.wins++;
    else if (myScore < o.score) r.losses++;
    else r.ties++;
  }
  s.counted = [...s.counted, battleId].slice(-200);
  save(s);
}

export function savedName(): string {
  try {
    return window.localStorage.getItem(NAME_KEY) ?? "";
  } catch {
    return "";
  }
}

export function saveName(name: string) {
  try {
    window.localStorage.setItem(NAME_KEY, name);
  } catch {}
}
