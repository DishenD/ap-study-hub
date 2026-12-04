// Checks the Battle Arena rules without a network: npx tsx scripts/test-battle.ts
import assert from "node:assert/strict";
import {
  HOST_ID,
  HostGame,
  PROTOCOL,
  hideAnswer,
  pointsFor,
  poolFor,
  defaultSettings,
  type RoomState,
} from "../src/lib/battle/game";
import { grade } from "../src/lib/grade";
import type { Question } from "../src/lib/types";
import { courses, questionsFor } from "../src/content";

let last!: RoomState;
const g = new HostGame("ABCDE", "Host", (s) => (last = s));
g.setSettings({});
assert.equal(last.players.length, 1);
assert.equal(g.start(), "Wait for at least one friend to join.");
assert.equal(g.join("p1", "Host", PROTOCOL), null);
assert.equal(last.players[1].name, "Host 2", "duplicate names get a number");
assert.match(g.join("old", "X", 0)!, /newer version/);
g.join("p2", "Sam", PROTOCOL);
g.leave("p2");
assert.equal(last.players.length, 2, "leaving the lobby removes the player");

g.setSettings({ courseId: "world-history", count: 3, timer: 30 });
assert.equal(g.start(), null);
assert.equal(last.phase, "question");
assert.equal(last.total, 3);
assert.equal(last.limitMs, 30000);
const hidden = last.question!;
assert.equal(hidden.explanation, "");
assert.ok(
  hidden.kind === "mcq" && hidden.answer === "",
  "answer hidden while answering",
);
assert.match(g.join("late", "Late", PROTOCOL)!, /already started/);

// Host answers right in 3 s, p1 answers wrong.
const real = (g as unknown as { order: Question[] }).order;
const q0 = real[0];
assert.ok(q0.kind === "mcq");
const wrong = q0.choices.find((c) => c.id !== q0.answer)!.id;
g.handle(HOST_ID, { t: "answer", index: 0, response: q0.answer, ms: 3000 });
assert.equal(last.phase, "question");
assert.equal(last.players.find((p) => p.id === HOST_ID)!.answered, true);
g.handle("p1", { t: "answer", index: 0, response: wrong, ms: 1000 });
assert.equal(last.phase, "reveal", "round ends when everyone answered");
assert.equal(
  last.results![HOST_ID].points,
  100 + Math.round(50 * (1 - 3000 / 30000)),
);
assert.equal(last.results!.p1.points, 0);
assert.equal(
  last.question!.explanation,
  q0.explanation,
  "full question at reveal",
);
// Answers after the round are ignored.
g.handle("p1", { t: "answer", index: 0, response: q0.answer, ms: 1 });
assert.equal(last.results!.p1.points, 0);

// Next question: p1 leaves mid-question, so the round ends with the host's answer.
g.next();
assert.equal(last.index, 1);
g.handle(HOST_ID, { t: "answer", index: 1, response: null, ms: 30000 });
assert.equal(last.phase, "question");
g.leave("p1");
assert.equal(last.phase, "reveal");
assert.equal(last.results![HOST_ID].ms, null);

g.next(); // q3 — nobody but host connected
g.handle(HOST_ID, { t: "answer", index: 2, response: "zzz", ms: 99999 });
assert.equal(last.phase, "reveal");
g.next();
assert.equal(last.phase, "done");
g.playAgain();
assert.equal(last.phase, "lobby");
assert.equal(last.players.length, 1, "players who left are dropped on replay");
g.dispose();

// Scoring rules
assert.equal(pointsFor(true, 0, 60000), 150);
assert.equal(pointsFor(true, 60000, 60000), 100);
assert.equal(pointsFor(false, 0, 60000), 0);

// hideAnswer never leaks, and every battle course has questions.
for (const c of courses) {
  const pool = poolFor({ ...defaultSettings, courseId: c.id, style: "all" });
  if (!questionsFor({ courseId: c.id }).length) continue;
  assert.ok(pool.length > 0, c.id);
  for (const q of pool) {
    const h = hideAnswer(q);
    const real = q.kind === "numeric" ? String(q.answer) : q.answer;
    assert.ok(!grade(h, real) || (q.kind === "numeric" && q.answer === 0));
    assert.equal(h.explanation, "");
  }
  console.log(c.id, "pool", pool.length);
}
console.log("battle rules: all checks passed");
