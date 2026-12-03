"use client";

import { useState } from "react";
import { frqTypeInfo, type Frq } from "@/lib/types";
import DataTableView from "./DataTableView";
import MotionGraph from "./MotionGraph";
import SourceBox from "./SourceBox";

// One free-response question. Students answer on paper, then reveal the
// scoring guide and tick each point they earned, the way AP readers score.
export default function FrqView({
  frq,
  number,
}: {
  frq: Frq;
  number?: number;
}) {
  const [revealed, setRevealed] = useState(false);
  const [earned, setEarned] = useState<Record<string, boolean>>({});
  const info = frqTypeInfo[frq.type];
  const total = frq.parts.reduce((s, p) => s + p.points.length, 0);
  const score = Object.values(earned).filter(Boolean).length;

  return (
    <article className="border-line bg-surface rounded-2xl border p-6">
      <div className="text-faint flex flex-wrap gap-x-4 gap-y-1 text-xs tracking-wider uppercase">
        {number !== undefined && <span>Question {number}</span>}
        <span className="text-accent">
          {info.name} ({frq.type})
        </span>
        <span>{total} points</span>
        <span>suggested {info.minutes} min</span>
      </div>
      <h3 className="font-display mt-2 text-xl">{frq.title}</h3>

      <div className="mt-4 space-y-3">
        {frq.setup.map((p, i) => (
          <p key={i} className="leading-relaxed">
            {p}
          </p>
        ))}
      </div>
      {frq.documents && (
        <div className="mt-5">
          {frq.documents.map((d) => (
            <SourceBox
              key={d.label}
              label={d.label}
              text={d.text}
              source={d.source}
              table={d.table}
            />
          ))}
        </div>
      )}
      {frq.table && <DataTableView t={frq.table} />}
      {frq.graph && <MotionGraph g={frq.graph} />}

      <ol className="mt-6 space-y-6">
        {frq.parts.map((part) => (
          <li key={part.label} className="border-line border-t pt-5">
            <div className="flex gap-3">
              <span className="text-accent shrink-0 font-mono text-sm">
                Part {part.label}
              </span>
              <p className="leading-relaxed whitespace-pre-line">
                {part.prompt}
              </p>
            </div>

            {revealed && (
              <div className="mt-4 ml-0 space-y-3 sm:ml-16">
                <div className="text-faint text-xs tracking-wider uppercase">
                  Scoring guide — tick the points you earned
                </div>
                {part.points.map((pt, i) => {
                  const key = `${part.label}-${i}`;
                  return (
                    <label
                      key={key}
                      className="border-line hover:bg-raised flex cursor-pointer gap-3 rounded-lg border px-4 py-2.5 text-sm"
                    >
                      <input
                        type="checkbox"
                        className="accent-[var(--color-accent)] mt-0.5"
                        checked={!!earned[key]}
                        onChange={(e) =>
                          setEarned({ ...earned, [key]: e.target.checked })
                        }
                      />
                      <span>
                        <span className="text-faint mr-2 font-mono">1 pt</span>
                        {pt}
                      </span>
                    </label>
                  );
                })}
                <div className="border-good/30 bg-good/5 rounded-lg border px-4 py-3 text-sm">
                  <div className="text-good mb-1 text-xs font-semibold tracking-wider uppercase">
                    Example full-credit response
                  </div>
                  <p className="leading-relaxed whitespace-pre-line">
                    {part.example}
                  </p>
                </div>
              </div>
            )}
          </li>
        ))}
      </ol>

      <div className="border-line mt-6 flex flex-wrap items-center gap-4 border-t pt-5">
        {!revealed ? (
          <>
            <button
              onClick={() => setRevealed(true)}
              className="bg-accent rounded-lg px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110"
            >
              I&apos;m done — show the scoring guide
            </button>
            <span className="text-muted text-sm">
              Write your full answer on paper first, like on the real exam.
            </span>
          </>
        ) : (
          <div className="font-display text-2xl">
            {score}
            <span className="text-faint text-base"> / {total} points</span>
          </div>
        )}
        <span className="text-faint ml-auto text-xs">
          {frq.source} · review: {frq.reviewStatus}
        </span>
      </div>
    </article>
  );
}
