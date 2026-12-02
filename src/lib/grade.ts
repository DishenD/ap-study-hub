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

/**
 * Picks `n` questions so each unit appears in proportion to its weight
 * (e.g. the AP exam weighting), then shuffles them. If a unit has too few
 * questions, the rest are filled from whatever is left.
 */
export function pickWeighted(
  pool: Question[],
  n: number,
  weights: Record<string, number>,
): Question[] {
  const units = Object.keys(weights);
  const sum = units.reduce((s, u) => s + weights[u], 0);
  const byUnit = new Map(
    units.map((u) => [u, shuffle(pool.filter((q) => q.unitId === u))]),
  );
  const picked: Question[] = [];
  for (const u of units) {
    const want = Math.round((n * weights[u]) / sum);
    picked.push(...(byUnit.get(u) ?? []).slice(0, want));
  }
  const used = new Set(picked.map((q) => q.id));
  const rest = shuffle(pool.filter((q) => !used.has(q.id)));
  while (picked.length < n && rest.length) picked.push(rest.pop()!);
  return shuffle(picked.slice(0, n));
}
