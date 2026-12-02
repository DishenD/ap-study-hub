"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Question } from "@/lib/types";
import {
  answerText,
  grade,
  parseNumber,
  pickWeighted,
  shuffle,
  type Response,
} from "@/lib/grade";
import { recordAttempt, toggleFlag, useProgress } from "@/lib/progress";
import QuestionView from "./QuestionView";

interface Props {
  questions: Question[];
  title: string;
  /** Start in mini-test mode: timed, no feedback until the end. */
  defaultTimed?: boolean;
  /** Seconds allowed per question in timed mode (AP Physics 1 MCQ pace ≈ 2 min). */
  secondsPerQuestion?: number;
  /** Max questions per session (random subset). */
  limit?: number;
  /** Pick questions in proportion to these unit weights (full practice exam). */
  unitWeights?: Record<string, number>;
  /** Hide the question-count and mode pickers (fixed-format tests). */
  fixed?: boolean;
  /** Extra line shown before starting. */
  intro?: string;
}

interface Result {
  q: Question;
  response: Response;
  correct: boolean;
  ms: number;
}

type Phase = "idle" | "running" | "done";

function emptyResponse(q: Question): Response {
  return q.kind === "multi" ? [] : "";
}

function hasAnswer(q: Question, r: Response) {
  if (q.kind === "multi") return Array.isArray(r) && r.length > 0;
  if (q.kind === "numeric")
    return typeof r === "string" && parseNumber(r) !== null;
  return r !== "";
}

function fmtTime(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, "0")}`;
}

function responseText(q: Question, r: Response) {
  if (q.kind === "numeric") return r ? `${r} ${q.unit}` : "(no answer)";
  const ids = Array.isArray(r) ? r : r ? [r] : [];
  if (!ids.length) return "(no answer)";
  return q.choices
    .filter((c) => ids.includes(c.id))
    .map((c) => c.text)
    .join("; ");
}

export default function PracticeSession({
  questions,
  title,
  defaultTimed = false,
  secondsPerQuestion = 120,
  limit = 10,
  unitWeights,
  fixed = false,
  intro,
}: Props) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [timed, setTimed] = useState(defaultTimed);
  const [count, setCount] = useState(Math.min(limit, questions.length));
  const [queue, setQueue] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [response, setResponse] = useState<Response>("");
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState<Result[]>([]);
  const [deadline, setDeadline] = useState(0);
  const [now, setNow] = useState(0);
  const shownAt = useRef(0);
  const { flagged } = useProgress();

  const resultsRef = useRef<Result[]>([]);
  resultsRef.current = results;

  const start = (pool: Question[], n = count) => {
    const picked =
      unitWeights && n < pool.length
        ? pickWeighted(pool, n, unitWeights)
        : shuffle(pool).slice(0, Math.min(n, pool.length));
    setQueue(picked);
    setIdx(0);
    setResults([]);
    setResponse(emptyResponse(picked[0]));
    setChecked(false);
    shownAt.current = Date.now();
    if (timed) {
      setDeadline(Date.now() + picked.length * secondsPerQuestion * 1000);
      setNow(Date.now());
    }
    setPhase("running");
  };

  const finish = useCallback((final: Result[]) => {
    setResults(final);
    setPhase("done");
  }, []);

  // Countdown for timed mode. When time runs out, unanswered questions count as wrong.
  useEffect(() => {
    if (phase !== "running" || !timed) return;
    const t = setInterval(() => {
      const n = Date.now();
      setNow(n);
      if (n >= deadline) {
        clearInterval(t);
        const prev = resultsRef.current;
        const rest = queue.slice(prev.length).map((q) => ({
          q,
          response: emptyResponse(q),
          correct: false,
          ms: 0,
        }));
        rest.forEach((r) =>
          recordAttempt({ questionId: r.q.id, correct: false, at: n, ms: 0 }),
        );
        finish([...prev, ...rest]);
      }
    }, 250);
    return () => clearInterval(t);
  }, [phase, timed, deadline, queue, finish]);

  const q = queue[idx];

  const submit = () => {
    if (!q || !hasAnswer(q, response)) return;
    const correct = grade(q, response);
    const ms = Date.now() - shownAt.current;
    recordAttempt({ questionId: q.id, correct, at: Date.now(), ms });
    const next = [...results, { q, response, correct, ms }];
    setResults(next);
    if (timed) advance(next);
    else setChecked(true);
  };

  const advance = (res: Result[] = results) => {
    if (idx + 1 >= queue.length) return finish(res);
    const nq = queue[idx + 1];
    setIdx(idx + 1);
    setResponse(emptyResponse(nq));
    setChecked(false);
    shownAt.current = Date.now();
  };

  // ------------------------------------------------------------ idle
  if (phase === "idle") {
    const options = [5, 10, 15, 20].filter((n) => n < questions.length);
    return (
      <div className="border-line bg-surface rounded-2xl border p-6">
        <h3 className="font-display text-xl">{title}</h3>
        <p className="text-muted mt-1 text-sm">
          {questions.length} questions available
        </p>
        {intro && (
          <p className="text-muted mt-3 max-w-2xl text-sm leading-relaxed">
            {intro}
          </p>
        )}

        {!fixed && (
          <div className="mt-5 flex flex-wrap gap-6">
            <div>
              <div className="text-faint mb-2 text-xs tracking-wider uppercase">
                Questions
              </div>
              <div className="flex gap-1.5">
                {[...options, questions.length].map((n) => (
                  <button
                    key={n}
                    onClick={() => setCount(n)}
                    className={`rounded-md border px-3 py-1.5 text-sm ${count === n ? "border-accent bg-accent/10" : "border-line text-muted"}`}
                  >
                    {n === questions.length ? `All ${n}` : n}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="text-faint mb-2 text-xs tracking-wider uppercase">
                Mode
              </div>
              <div className="flex gap-1.5">
                <button
                  onClick={() => setTimed(false)}
                  className={`rounded-md border px-3 py-1.5 text-sm ${!timed ? "border-accent bg-accent/10" : "border-line text-muted"}`}
                >
                  Practice — feedback each question
                </button>
                <button
                  onClick={() => setTimed(true)}
                  className={`rounded-md border px-3 py-1.5 text-sm ${timed ? "border-accent bg-accent/10" : "border-line text-muted"}`}
                >
                  Mini test — timed
                </button>
              </div>
            </div>
          </div>
        )}
        {timed && (
          <p className="text-muted mt-3 text-sm">
            {fmtTime(count * secondsPerQuestion)} total for {count} questions
            (about {Math.round(secondsPerQuestion / 6) / 10} min each, AP exam
            pace). Answers are revealed at the end.
          </p>
        )}
        <button
          onClick={() => start(questions)}
          className="bg-accent mt-6 rounded-lg px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110"
        >
          Start
        </button>
      </div>
    );
  }

  // ------------------------------------------------------------ done
  if (phase === "done") {
    const right = results.filter((r) => r.correct).length;
    const missed = results.filter((r) => !r.correct);
    const answered = results.filter((r) => r.ms > 0);
    const avg = answered.length
      ? answered.reduce((s, r) => s + r.ms, 0) / answered.length / 1000
      : 0;

    return (
      <div className="border-line bg-surface rounded-2xl border p-6">
        <div className="text-faint text-xs tracking-wider uppercase">
          Results
        </div>
        <div className="mt-2 flex flex-wrap items-end gap-8">
          <div>
            <div className="font-display text-5xl">
              {right}
              <span className="text-faint text-2xl">/{results.length}</span>
            </div>
            <div className="text-muted text-sm">
              {Math.round((right / results.length) * 100)}% correct
            </div>
          </div>
          <div>
            <div className="font-display text-3xl">{avg.toFixed(0)}s</div>
            <div className="text-muted text-sm">avg. per question</div>
          </div>
        </div>

        <div className="mt-6 space-y-3">
          {results.map((r, i) => (
            <details
              key={r.q.id + i}
              open={!r.correct}
              className="border-line rounded-lg border p-4"
            >
              <summary className="cursor-pointer list-none text-sm">
                <span className={r.correct ? "text-good" : "text-bad"}>
                  {r.correct ? "✓" : "✗"}
                </span>{" "}
                <span className="text-muted">Q{i + 1}.</span>{" "}
                {r.q.prompt.length > 110
                  ? r.q.prompt.slice(0, 110) + "…"
                  : r.q.prompt}
              </summary>
              <div className="mt-3 space-y-1.5 pl-5 text-sm">
                {!r.correct && (
                  <div>
                    <span className="text-faint">Your answer: </span>
                    {responseText(r.q, r.response)}
                  </div>
                )}
                <div>
                  <span className="text-faint">Correct answer: </span>
                  {answerText(r.q)}
                </div>
                <p className="text-muted leading-relaxed">{r.q.explanation}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {missed.length > 0 && (
            <button
              onClick={() =>
                start(
                  missed.map((m) => m.q),
                  missed.length,
                )
              }
              className="bg-accent rounded-lg px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110"
            >
              Retry the {missed.length} I missed
            </button>
          )}
          <button
            onClick={() => setPhase("idle")}
            className="border-line rounded-lg border px-5 py-2.5 text-sm"
          >
            New session
          </button>
        </div>
      </div>
    );
  }

  // ------------------------------------------------------------ running
  const last = results[results.length - 1];
  const remaining = Math.max(0, (deadline - now) / 1000);

  return (
    <div className="border-line bg-surface rounded-2xl border p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div className="text-muted text-sm">
          Question {idx + 1} of {queue.length}
        </div>
        {timed && (
          <div
            className={`font-mono text-sm ${remaining < 30 ? "text-bad" : "text-muted"}`}
          >
            ⏱ {fmtTime(remaining)}
          </div>
        )}
      </div>
      <div className="bg-line mb-6 h-1 overflow-hidden rounded-full">
        <div
          className="bg-accent h-full transition-all"
          style={{ width: `${(idx / queue.length) * 100}%` }}
        />
      </div>

      <QuestionView
        key={q.id + idx}
        q={q}
        response={response}
        onChange={setResponse}
        reveal={checked}
        onSubmit={checked ? () => advance() : submit}
      />

      {checked && last && (
        <div
          className={`mt-6 rounded-lg border p-4 ${last.correct ? "border-good/40 bg-good/5" : "border-bad/40 bg-bad/5"}`}
        >
          <div
            className={`font-semibold ${last.correct ? "text-good" : "text-bad"}`}
          >
            {last.correct ? "Correct" : "Not quite"}
          </div>
          {!last.correct && (
            <div className="mt-1 text-sm">
              <span className="text-faint">Answer: </span>
              {answerText(q)}
            </div>
          )}
          <p className="text-muted mt-2 text-sm leading-relaxed">
            {q.explanation}
          </p>
          <div className="text-faint mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            <span>Source: {q.source}</span>
            <span>Review: {q.reviewStatus}</span>
            <button
              onClick={() => toggleFlag(q.id)}
              className="hover:text-ink underline underline-offset-2"
            >
              {flagged.includes(q.id)
                ? "Flagged — undo"
                : "Flag: I think this question is wrong"}
            </button>
          </div>
        </div>
      )}

      <div className="mt-6 flex gap-3">
        {!checked ? (
          <button
            onClick={submit}
            disabled={!hasAnswer(q, response)}
            className="bg-accent rounded-lg px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110 disabled:opacity-40"
          >
            {timed
              ? idx + 1 === queue.length
                ? "Finish"
                : "Submit & next"
              : "Check answer"}
          </button>
        ) : (
          <button
            onClick={() => advance()}
            className="bg-accent rounded-lg px-5 py-2.5 text-sm font-semibold text-black hover:brightness-110"
          >
            {idx + 1 === queue.length ? "See results" : "Next question"}
          </button>
        )}
      </div>
    </div>
  );
}
