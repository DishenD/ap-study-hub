import type { GraphSpec, NoteBlock, Resource, Video } from "@/lib/types";

// Builders shared by every course's content files.

export const h = (text: string): NoteBlock => ({ type: "h", text });
export const p = (text: string): NoteBlock => ({ type: "p", text });
export const eq = (text: string, label?: string): NoteBlock => ({
  type: "eq",
  text,
  label,
});
export const list = (...items: string[]): NoteBlock => ({
  type: "list",
  items,
});
export const analogy = (text: string): NoteBlock => ({ type: "analogy", text });
export const mistake = (text: string): NoteBlock => ({ type: "mistake", text });

/** Every video ID was taken from YouTube search results with its real channel name, then checked with YouTube oEmbed. */
export const vid = (
  youtubeId: string,
  title: string,
  channel: string,
  note?: string,
): Video => ({ youtubeId, title, channel, note });

export const res = (
  title: string,
  url: string,
  source: string,
  kind: Resource["kind"],
  note?: string,
): Resource => ({
  title,
  url,
  source,
  kind,
  note,
});

// ---------- Balanced answer key ----------
// Questions are written with the correct choice wherever it was easiest to
// write. Real AP answer keys are spread about evenly over A–D, so the choices
// are re-ordered here: a fixed (seeded by question id) order, so a question
// always looks the same on every visit.

export type Letter = "a" | "b" | "c" | "d";

const hash = (s: string) => {
  let x = 2166136261;
  for (const ch of s) x = Math.imul(x ^ ch.charCodeAt(0), 16777619) >>> 0;
  return x;
};

/** Number- or symbol-style choices ("2T", "0.50 m/s", "x = 3") stay in order, like on the AP exam. */
const isOrdered = (c: string[]) =>
  c.every((t) => t.length <= 26 && /[\d÷×√²/π]/.test(t));

/** "−12/7", "0.949%", "$11", "1056.306" → a number; anything else → null. */
const asNumber = (t: string): number | null => {
  const s = t.replace(/[\s$%,]/g, "").replace(/−/g, "-");
  const m = s.match(/^(-?\d+(?:\.\d+)?)(?:\/(\d+(?:\.\d+)?))?$/);
  if (!m) return null;
  return m[2] ? +m[1] / +m[2] : +m[1];
};

export const balanceChoices = (
  id: string,
  choices: string[],
  answer: Letter,
  /** Precalc: sort plain-number choices by value and shuffle everything else. */
  mathMode = false,
): { c: string[]; a: Letter } => {
  const h = hash(id);
  const target = h % 4;
  const correct = "abcd".indexOf(answer);
  let order = [0, 1, 2, 3];
  const nums = choices.map(asNumber);
  if (mathMode && nums.every((n) => n !== null)) {
    // Numbers are listed smallest to largest (or largest to smallest), as on
    // the AP exam; pick the direction that puts the answer nearer the target.
    const up = [0, 1, 2, 3].sort((i, j) => nums[i]! - nums[j]!);
    const down = [...up].reverse();
    order =
      Math.abs(up.indexOf(correct) - target) <=
      Math.abs(down.indexOf(correct) - target)
        ? up
        : down;
  } else if (!mathMode && isOrdered(choices)) {
    // Ascending or descending: pick whichever puts the answer nearer the target.
    const rev = 3 - correct;
    if (Math.abs(rev - target) < Math.abs(correct - target))
      order = [3, 2, 1, 0];
  } else {
    const others = order.filter((i) => i !== correct);
    // Seeded shuffle of the wrong choices.
    for (
      let i = others.length - 1, r = h >>> 2;
      i > 0;
      i--, r = Math.floor(r / 7)
    ) {
      const j = r % (i + 1);
      [others[i], others[j]] = [others[j], others[i]];
    }
    order = [...others];
    order.splice(target, 0, correct);
  }
  return {
    c: order.map((i) => choices[i]),
    a: "abcd"[order.indexOf(correct)] as Letter,
  };
};

// ---------- Function graphs ----------

/**
 * Samples y = f(x) into curve pieces for a GraphSpec. A piece ends wherever the
 * curve leaves the window or jumps (asymptotes), so no false vertical lines are drawn.
 */
export const plot = (
  f: (x: number) => number,
  from: number,
  to: number,
  yMin: number,
  yMax: number,
  steps = 240,
): [number, number][][] => {
  const pieces: [number, number][][] = [];
  let cur: [number, number][] = [];
  const span = yMax - yMin;
  let prev: number | null = null;
  for (let i = 0; i <= steps; i++) {
    const x = from + ((to - from) * i) / steps;
    const y = f(x);
    const ok = Number.isFinite(y) && y >= yMin - span && y <= yMax + span;
    const jump = prev !== null && ok && Math.abs(y - prev) > span * 0.8;
    if (!ok || jump) {
      if (cur.length > 1) pieces.push(cur);
      cur = [];
    }
    if (ok) cur.push([+x.toFixed(4), +y.toFixed(4)]);
    prev = ok ? y : null;
  }
  if (cur.length > 1) pieces.push(cur);
  return pieces;
};

/** A graph of one or more functions, ready to drop into a question. */
export const fnGraph = (
  opts: Omit<GraphSpec, "points" | "series"> & {
    fns: ((x: number) => number)[];
    from?: number;
    to?: number;
  },
): GraphSpec => {
  const { fns, from, to, ...g } = opts;
  const lo = from ?? g.xMin ?? 0;
  const hi = to ?? g.xMax;
  const series = fns.flatMap((f) => plot(f, lo, hi, g.yMin, g.yMax));
  return { ...g, points: series[0] ?? [], series: series.slice(1) };
};
