"use client";

import type { Question } from "@/lib/types";
import type { Response } from "@/lib/grade";
import DataTableView from "./DataTableView";
import MotionGraph from "./MotionGraph";
import SourceBox from "./SourceBox";

interface Props {
  q: Question;
  response: Response;
  onChange: (r: Response) => void;
  reveal: boolean; // show right/wrong styling
  onSubmit?: () => void;
}

const diffColor = { easy: "text-good", medium: "text-warn", hard: "text-bad" };

export default function QuestionView({
  q,
  response,
  onChange,
  reveal,
  onSubmit,
}: Props) {
  const locked = reveal;

  return (
    <div>
      <div className="text-faint mb-3 flex flex-wrap gap-x-3 gap-y-1 text-xs">
        <span className={diffColor[q.difficulty]}>{q.difficulty}</span>
        {q.ap ? (
          <span className="text-accent">AP exam style</span>
        ) : (
          <span>skill drill</span>
        )}
        {q.calc && <span className="text-warn">graphing calculator</span>}
        {q.courseId === "precalc" && q.ap && !q.calc && (
          <span>no calculator</span>
        )}
        {q.kind === "multi" && <span>select all that apply</span>}
        {q.tags.slice(0, 3).map((t) => (
          <span key={t}>#{t}</span>
        ))}
      </div>

      {q.stimulus && (
        <SourceBox
          label={q.set ? "Source" : undefined}
          intro={q.stimulus.intro}
          text={q.stimulus.text}
          source={q.stimulus.source}
          table={q.stimulus.table}
        />
      )}
      {q.prompt.split("\n\n").map((para, i) => (
        <p key={i} className="mb-3 text-[17px] leading-relaxed last:mb-0">
          {para}
        </p>
      ))}
      {q.table && <DataTableView t={q.table} />}
      {q.graph && <MotionGraph g={q.graph} />}

      <div className="mt-5">
        {(q.kind === "mcq" || q.kind === "multi") && (
          <div className="space-y-2">
            {q.choices.map((c, i) => {
              const picked =
                q.kind === "mcq"
                  ? response === c.id
                  : Array.isArray(response) && response.includes(c.id);
              const isAnswer =
                q.kind === "mcq" ? q.answer === c.id : q.answer.includes(c.id);
              let style = picked
                ? "border-accent bg-accent/10"
                : "border-line hover:border-faint";
              if (reveal && isAnswer) style = "border-good bg-good/10";
              else if (reveal && picked && !isAnswer)
                style = "border-bad bg-bad/10";

              return (
                <button
                  key={c.id}
                  disabled={locked}
                  onClick={() => {
                    if (q.kind === "mcq") onChange(c.id);
                    else {
                      const cur = Array.isArray(response) ? response : [];
                      onChange(
                        cur.includes(c.id)
                          ? cur.filter((x) => x !== c.id)
                          : [...cur, c.id],
                      );
                    }
                  }}
                  className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left text-[15px] transition-colors disabled:cursor-default ${style}`}
                >
                  <span
                    className={`border-line text-muted mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border text-xs ${
                      q.kind === "multi" ? "rounded-md" : "rounded-full"
                    }`}
                  >
                    {q.kind === "multi" && picked
                      ? "✓"
                      : String.fromCharCode(65 + i)}
                  </span>
                  <span>{c.text}</span>
                </button>
              );
            })}
          </div>
        )}

        {q.kind === "numeric" && (
          <form
            className="flex items-center gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit?.();
            }}
          >
            <input
              inputMode="decimal"
              autoFocus
              disabled={locked}
              value={typeof response === "string" ? response : ""}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Number or fraction"
              className="border-line bg-bg focus:border-accent w-44 rounded-lg border px-4 py-2.5 text-[15px] outline-none disabled:opacity-70"
            />
            <span className="text-muted">{q.unit}</span>
          </form>
        )}
      </div>
    </div>
  );
}
