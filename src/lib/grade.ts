import type { Question } from "./types";

export type Response = string | string[];

export function parseNumber(text: string): number | null {
  const cleaned = text.replace(/[−–]/g, "-").replace(/[,\s]/g, "").trim();
  const num = /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?$/i;
  // A fraction such as 3/4 or -5/2.
  const parts = cleaned.split("/");
  if (parts.length === 2 && num.test(parts[0]) && num.test(parts[1])) {
    const d = Number(parts[1]);
    return d === 0 ? null : Number(parts[0]) / d;
  }
  if (!num.test(cleaned)) return null;
  return Number(cleaned);
}

/** True when the response is a correct answer to the question. */
export function grade(q: Question, r: Response): boolean {
  switch (q.kind) {
    case "mcq":
      return r === q.answer;
    case "multi": {
      const picked = new Set(Array.isArray(r) ? r : [r]);
      return (
        picked.size === q.answer.length &&
        q.answer.every((id) => picked.has(id))
      );
    }
    case "numeric": {
      const n = parseNumber(typeof r === "string" ? r : "");
      if (n === null) return false;
      const tol = q.tolerance ?? 0.02;
      if (q.answer === 0) return Math.abs(n) < 1e-9;
      return Math.abs(n - q.answer) / Math.abs(q.answer) <= tol;
    }
  }
}

export function answerText(q: Question): string {
  switch (q.kind) {
    case "mcq":
      return q.choices.find((c) => c.id === q.answer)?.text ?? q.answer;
    case "multi":
      return q.choices
        .filter((c) => q.answer.includes(c.id))
        .map((c) => c.text)
        .join("; ");
    case "numeric":
      return `${+q.answer.toPrecision(6)} ${q.unit}`.trim();
  }
}

export function kindLabel(q: Question) {
  if (q.graph) return "Graph interpretation";
  return {
    mcq: "Multiple choice",
    multi: "Multiple select",
    numeric: "Numerical response",
  }[q.kind];
}

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Questions that share a source (same `set`) form one block; others are blocks of one. */
function toBlocks(pool: Question[]): Question[][] {
  const blocks: Question[][] = [];
  const bySet = new Map<string, Question[]>();
  for (const q of pool) {
    if (!q.set) {
      blocks.push([q]);
      continue;
    }
    let b = bySet.get(q.set);
    if (!b) {
      b = [];
      bySet.set(q.set, b);
      blocks.push(b);
    }
    b.push(q);
  }
  return blocks;
}

/** Takes whole blocks until there are `n` questions (the last block may be cut short). */
function takeBlocks(blocks: Question[][], n: number): Question[] {
  const out: Question[] = [];
  for (const b of blocks) {
    if (out.length >= n) break;
    out.push(...b.slice(0, n - out.length));
  }
  return out;
}

/** A random `n` questions. Questions on the same source stay together, as on AP history exams. */
export function pickRandom(pool: Question[], n: number): Question[] {
  return takeBlocks(shuffle(toBlocks(pool)), Math.min(n, pool.length));
}

/**
 * Picks `n` questions so each unit appears in proportion to its weight
 * (e.g. the AP exam weighting), then shuffles them. If a unit has too few
 * questions, the rest are filled from whatever is left. Questions that share
 * a source are kept together.
 */
export function pickWeighted(
  pool: Question[],
  n: number,
  weights: Record<string, number>,
): Question[] {
  const units = Object.keys(weights);
  const sum = units.reduce((s, u) => s + weights[u], 0);
  const chosen: Question[][] = [];
  const used = new Set<Question[]>();
  const blocks = toBlocks(pool);
  let count = 0;
  for (const u of units) {
    const want = Math.round((n * weights[u]) / sum);
    let got = 0;
    for (const b of shuffle(blocks.filter((b) => b[0].unitId === u))) {
      if (got >= want) break;
      chosen.push(b);
      used.add(b);
      got += b.length;
      count += b.length;
    }
  }
  for (const b of shuffle(blocks.filter((b) => !used.has(b)))) {
    if (count >= n) break;
    chosen.push(b);
    count += b.length;
  }
  return takeBlocks(shuffle(chosen), n);
}
