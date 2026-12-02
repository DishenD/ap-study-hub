import { useId } from "react";
import type { GraphSpec } from "@/lib/types";

// Draws a line graph with a labeled grid. Used for graph-interpretation
// questions: motion graphs in physics, function graphs in precalculus.
export default function MotionGraph({ g }: { g: GraphSpec }) {
  const clipId = useId();
  const W = 420;
  const H = 260;
  const pad = { l: 52, r: 16, t: 14, b: 44 };
  const iw = W - pad.l - pad.r;
  const ih = H - pad.t - pad.b;
  const xMin = g.xMin ?? 0;
  const sx = (x: number) => pad.l + ((x - xMin) / (g.xMax - xMin)) * iw;
  const sy = (y: number) => pad.t + ((g.yMax - y) / (g.yMax - g.yMin)) * ih;

  const xTicks: number[] = [];
  for (let x = xMin; x <= g.xMax + 1e-9; x += g.xStep)
    xTicks.push(+x.toFixed(6));
  const yTicks: number[] = [];
  for (let y = g.yMin; y <= g.yMax + 1e-9; y += g.yStep)
    yTicks.push(+y.toFixed(6));
  const xLabels = g.xTickLabels ?? xTicks.map((x) => ({ x, label: String(x) }));

  const toPath = (pts: [number, number][]) =>
    pts
      .map(
        ([x, y], i) =>
          `${i ? "L" : "M"}${sx(x).toFixed(1)},${sy(y).toFixed(1)}`,
      )
      .join(" ");
  const curves = [g.points, ...(g.series ?? [])].filter((c) => c.length > 1);
  const zeroY = sy(Math.max(g.yMin, Math.min(g.yMax, 0)));
  const zeroX = sx(Math.max(xMin, Math.min(g.xMax, 0)));

  return (
    <figure className="border-line bg-bg my-4 rounded-xl border p-3">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="h-auto w-full max-w-md"
        role="img"
        aria-label={`${g.yLabel} versus ${g.xLabel} graph`}
      >
        <defs>
          <clipPath id={clipId}>
            <rect x={pad.l} y={pad.t} width={iw} height={ih} />
          </clipPath>
        </defs>
        {/* grid */}
        {xTicks.map((x) => (
          <line
            key={`gx${x}`}
            x1={sx(x)}
            x2={sx(x)}
            y1={pad.t}
            y2={pad.t + ih}
            stroke="var(--color-line)"
            strokeWidth={1}
          />
        ))}
        {yTicks.map((y) => (
          <line
            key={`gy${y}`}
            x1={pad.l}
            x2={pad.l + iw}
            y1={sy(y)}
            y2={sy(y)}
            stroke="var(--color-line)"
            strokeWidth={1}
          />
        ))}
        {/* axes */}
        <line
          x1={zeroX}
          x2={zeroX}
          y1={pad.t}
          y2={pad.t + ih}
          stroke="var(--color-muted)"
          strokeWidth={1.5}
        />
        <line
          x1={pad.l}
          x2={pad.l + iw}
          y1={zeroY}
          y2={zeroY}
          stroke="var(--color-muted)"
          strokeWidth={1.5}
        />
        {/* tick labels */}
        {xLabels.map(({ x, label }) => (
          <text
            key={`tx${x}`}
            x={sx(x)}
            y={pad.t + ih + 16}
            textAnchor="middle"
            fontSize={11}
            fill="var(--color-muted)"
          >
            {label}
          </text>
        ))}
        {yTicks.map((y) => (
          <text
            key={`ty${y}`}
            x={pad.l - 8}
            y={sy(y) + 4}
            textAnchor="end"
            fontSize={11}
            fill="var(--color-muted)"
          >
            {y}
          </text>
        ))}
        {/* axis titles */}
        <text
          x={pad.l + iw / 2}
          y={H - 6}
          textAnchor="middle"
          fontSize={12}
          fill="var(--color-ink)"
        >
          {g.xLabel}
        </text>
        <text
          x={14}
          y={pad.t + ih / 2}
          textAnchor="middle"
          fontSize={12}
          fill="var(--color-ink)"
          transform={`rotate(-90 14 ${pad.t + ih / 2})`}
        >
          {g.yLabel}
        </text>
        <g clipPath={`url(#${clipId})`}>
          {/* dashed guide lines (asymptotes, midlines) */}
          {g.dashed?.x?.map((x) => (
            <line
              key={`dx${x}`}
              x1={sx(x)}
              x2={sx(x)}
              y1={pad.t}
              y2={pad.t + ih}
              stroke="var(--color-ink)"
              strokeWidth={1.2}
              strokeDasharray="5 4"
              opacity={0.7}
            />
          ))}
          {g.dashed?.y?.map((y) => (
            <line
              key={`dy${y}`}
              x1={pad.l}
              x2={pad.l + iw}
              y1={sy(y)}
              y2={sy(y)}
              stroke="var(--color-ink)"
              strokeWidth={1.2}
              strokeDasharray="5 4"
              opacity={0.7}
            />
          ))}
          {/* data */}
          {curves.map((c, i) => (
            <path
              key={i}
              d={toPath(c)}
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth={2.5}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}
        </g>
        {g.dots?.map((d, i) => (
          <g key={`dot${i}`}>
            <circle
              cx={sx(d.x)}
              cy={sy(d.y)}
              r={4}
              fill={d.open ? "var(--color-bg)" : "var(--color-accent)"}
              stroke="var(--color-accent)"
              strokeWidth={2}
            />
            {d.label && (
              <text
                x={sx(d.x) + 7}
                y={sy(d.y) - 7}
                fontSize={12}
                fontWeight={600}
                fill="var(--color-ink)"
              >
                {d.label}
              </text>
            )}
          </g>
        ))}
      </svg>
    </figure>
  );
}
