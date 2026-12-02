"use client";

import { useState } from "react";
import type { Lesson, NoteBlock, Question } from "@/lib/types";
import PracticeSession from "./PracticeSession";
import VideoCard from "./VideoCard";

const tabs = [
  "Notes",
  "Definitions",
  "Videos",
  "Practice",
  "Mini test",
  "Resources",
] as const;
type Tab = (typeof tabs)[number];

function Note({ b }: { b: NoteBlock }) {
  switch (b.type) {
    case "h":
      return (
        <h3 className="font-display mt-8 mb-3 text-xl first:mt-0">{b.text}</h3>
      );
    case "p":
      return <p className="text-ink/90 my-3 leading-relaxed">{b.text}</p>;
    case "eq":
      return (
        <div className="border-line bg-bg my-3 flex flex-wrap items-baseline justify-between gap-2 rounded-lg border px-5 py-3">
          <span className="eq text-[15px]">{b.text}</span>
          {b.label && <span className="text-faint text-xs">{b.label}</span>}
        </div>
      );
    case "list":
      return (
        <ul className="my-3 space-y-1.5">
          {b.items.map((i) => (
            <li key={i} className="text-ink/90 flex gap-3 leading-relaxed">
              <span className="text-faint">–</span>
              {i}
            </li>
          ))}
        </ul>
      );
    case "analogy":
      return (
        <div className="border-accent/40 bg-accent/5 my-4 rounded-lg border-l-2 px-5 py-3">
          <div className="text-accent mb-1 text-xs font-semibold tracking-wider uppercase">
            Think of it like this
          </div>
          <p className="leading-relaxed">{b.text}</p>
        </div>
      );
    case "mistake":
      return (
        <div className="border-warn/40 bg-warn/5 my-4 rounded-lg border-l-2 px-5 py-3">
          <div className="text-warn mb-1 text-xs font-semibold tracking-wider uppercase">
            Common mistake
          </div>
          <p className="leading-relaxed">{b.text}</p>
        </div>
      );
  }
}

export default function LessonTabs({
  lesson,
  questions,
}: {
  lesson: Lesson;
  questions: Question[];
}) {
  const [tab, setTab] = useState<Tab>("Notes");
  const ap = questions.filter((q) => q.ap);
  const apOnly = ap.length >= 3 ? ap : questions;

  return (
    <div>
      <div className="border-line -mx-4 flex gap-1 overflow-x-auto border-b px-4 md:mx-0 md:px-0">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px shrink-0 border-b-2 px-4 py-3 text-sm transition-colors ${
              tab === t
                ? "border-accent text-ink"
                : "text-muted hover:text-ink border-transparent"
            }`}
          >
            {t}
            {t === "Videos" && (
              <span className="text-faint ml-1.5">{lesson.videos.length}</span>
            )}
            {t === "Practice" && (
              <span className="text-faint ml-1.5">{questions.length}</span>
            )}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === "Notes" && (
          <article className="max-w-3xl">
            {lesson.notes.map((b, i) => (
              <Note key={i} b={b} />
            ))}
          </article>
        )}

        {tab === "Definitions" && (
          <dl className="border-line divide-line divide-y rounded-xl border">
            {lesson.definitions.map((d) => (
              <div
                key={d.term}
                className="grid gap-1 px-5 py-4 sm:grid-cols-[200px_1fr] sm:gap-6"
              >
                <dt className="font-medium">{d.term}</dt>
                <dd className="text-muted leading-relaxed">{d.meaning}</dd>
              </div>
            ))}
          </dl>
        )}

        {tab === "Videos" && (
          <div className="grid gap-4 sm:grid-cols-2">
            {lesson.videos.map((v) => (
              <VideoCard key={v.youtubeId} v={v} />
            ))}
          </div>
        )}

        {tab === "Practice" && (
          <PracticeSession
            questions={questions}
            title={`Practice: ${lesson.code} ${lesson.title}`}
          />
        )}

        {tab === "Mini test" && (
          <PracticeSession
            questions={apOnly}
            title={`Mini test: ${lesson.code} ${lesson.title}`}
            defaultTimed
            limit={5}
            intro={
              apOnly === questions
                ? undefined
                : "Mini tests use only the AP exam-style questions for this lesson."
            }
          />
        )}

        {tab === "Resources" && (
          <div className="space-y-3">
            {lesson.resources.map((r) => (
              <a
                key={r.url}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-line bg-surface hover:bg-raised block rounded-xl border px-5 py-4 transition-colors"
              >
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <span className="font-medium">{r.title} ↗</span>
                  <span className="text-faint text-xs tracking-wider uppercase">
                    {r.kind}
                  </span>
                </div>
                <div className="text-muted mt-1 text-sm">{r.source}</div>
                {r.note && (
                  <div className="text-muted mt-1 text-sm">{r.note}</div>
                )}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
