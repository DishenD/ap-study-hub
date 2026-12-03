"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Video } from "@/lib/types";
import VideoCard from "./VideoCard";

// The library data is built on the server (see app/videos/page.tsx) so this
// client component doesn't have to load every course's questions.
export interface LibLesson {
  code: string;
  title: string;
  href: string;
  /** The lesson summary, so searching a topic finds its videos. */
  about: string;
  videos: Video[];
}
export interface LibUnit {
  id: string;
  number: number;
  title: string;
  review: Video[];
  lessons: LibLesson[];
}
export interface LibCourse {
  id: string;
  short: string;
  accent: string;
  units: LibUnit[];
}

const selectCls =
  "border-line bg-bg focus:border-accent min-w-0 rounded-lg border px-3 py-2 text-sm outline-none";

const STORE = "studyhub-video-course";

const unitCount = (u: LibUnit) =>
  u.review.length + u.lessons.reduce((s, l) => s + l.videos.length, 0);

export default function VideoLibrary({ courses }: { courses: LibCourse[] }) {
  const [courseId, setCourseId] = useState(courses[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const [unitId, setUnitId] = useState("");
  const [channel, setChannel] = useState("");
  const [open, setOpen] = useState<Set<string>>(new Set());

  // Remember the last course picked (or take ?course= from the URL).
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("course");
    const saved = fromUrl || localStorage.getItem(STORE);
    if (saved && courses.some((c) => c.id === saved)) setCourseId(saved);
  }, [courses]);

  const course = courses.find((c) => c.id === courseId) ?? courses[0];

  const pickCourse = (id: string) => {
    setCourseId(id);
    setUnitId("");
    setChannel("");
    setQuery("");
    setOpen(new Set());
    localStorage.setItem(STORE, id);
  };

  // Channels in this course, most videos first.
  const channels = useMemo(() => {
    const n = new Map<string, number>();
    for (const u of course.units)
      for (const v of [...u.review, ...u.lessons.flatMap((l) => l.videos)])
        n.set(v.channel, (n.get(v.channel) ?? 0) + 1);
    return [...n.entries()].sort((a, b) => b[1] - a[1]);
  }, [course]);

  const q = query.trim().toLowerCase();
  const filtering = q !== "" || channel !== "";

  // Apply search + channel + unit filters.
  const units = useMemo(() => {
    const keep = (v: Video, where: string) =>
      (!channel || v.channel === channel) &&
      (!q ||
        `${v.title} ${v.channel} ${v.note ?? ""} ${where}`
          .toLowerCase()
          .includes(q));
    return course.units
      .filter((u) => !unitId || u.id === unitId)
      .map((u) => {
        const unitText = `unit ${u.number} ${u.title}`;
        return {
          ...u,
          review: u.review.filter((v) => keep(v, `${unitText} review`)),
          lessons: u.lessons
            .map((l) => ({
              ...l,
              videos: l.videos.filter((v) =>
                keep(v, `${unitText} ${l.code} ${l.title} ${l.about}`),
              ),
            }))
            .filter((l) => l.videos.length),
        };
      })
      .filter((u) => unitCount(u) > 0);
  }, [course, unitId, channel, q]);

  const total = units.reduce((s, u) => s + unitCount(u), 0);
  const allCount = course.units.reduce((s, u) => s + unitCount(u), 0);

  // While searching, or when one unit is picked, everything is shown open.
  const isOpen = (id: string) => filtering || unitId !== "" || open.has(id);
  const toggle = (id: string) =>
    setOpen((s) => {
      const n = new Set(s);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });

  return (
    <div>
      {/* Course tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {courses.map((c) => {
          const active = c.id === course.id;
          return (
            <button
              key={c.id}
              onClick={() => pickCourse(c.id)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                active
                  ? "border-transparent text-black"
                  : "border-line text-muted hover:text-ink"
              }`}
              style={active ? { background: c.accent } : undefined}
            >
              {c.short}
              <span className="ml-2 opacity-70">
                {c.units.reduce((s, u) => s + unitCount(u), 0)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filters */}
      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a topic, lesson number or channel"
          className={`${selectCls} w-full`}
        />
        <select
          value={unitId}
          onChange={(e) => setUnitId(e.target.value)}
          className={selectCls}
          aria-label="Unit"
        >
          <option value="">All units</option>
          {course.units.map((u) => (
            <option key={u.id} value={u.id}>
              Unit {u.number}: {u.title}
            </option>
          ))}
        </select>
        <select
          value={channel}
          onChange={(e) => setChannel(e.target.value)}
          className={selectCls}
          aria-label="Channel"
        >
          <option value="">All channels</option>
          {channels.map(([name, n]) => (
            <option key={name} value={name}>
              {name} ({n})
            </option>
          ))}
        </select>
      </div>

      <div className="text-muted mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
        <span>
          {filtering || unitId
            ? `${total} of ${allCount} videos`
            : `${allCount} videos in ${course.units.length} units`}
        </span>
        {(filtering || unitId) && (
          <button
            className="hover:text-ink underline underline-offset-2"
            onClick={() => {
              setQuery("");
              setChannel("");
              setUnitId("");
            }}
          >
            Clear filters
          </button>
        )}
        {!filtering && !unitId && (
          <>
            <button
              className="hover:text-ink underline underline-offset-2"
              onClick={() => setOpen(new Set(course.units.map((u) => u.id)))}
            >
              Open all units
            </button>
            <button
              className="hover:text-ink underline underline-offset-2"
              onClick={() => setOpen(new Set())}
            >
              Close all
            </button>
          </>
        )}
      </div>

      {/* Units */}
      <div className="mt-6 space-y-3">
        {units.map((u) => {
          const shown = isOpen(u.id);
          return (
            <section
              key={u.id}
              className="border-line bg-surface rounded-xl border"
            >
              <button
                onClick={() => toggle(u.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                aria-expanded={shown}
              >
                <span className="font-display text-xl">
                  <span style={{ color: course.accent }}>Unit {u.number}</span>{" "}
                  {u.title}
                </span>
                <span className="text-muted flex shrink-0 items-center gap-3 text-sm">
                  {unitCount(u)} videos
                  <span
                    className={`transition-transform ${shown ? "rotate-90" : ""}`}
                  >
                    ›
                  </span>
                </span>
              </button>

              {shown && (
                <div className="border-line border-t px-5 pt-2 pb-6">
                  {/* Quick jump to a lesson inside this unit */}
                  {u.lessons.length > 3 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {u.review.length > 0 && (
                        <a
                          href={`#${course.id}-${u.id}-review`}
                          className="border-line text-muted hover:text-ink rounded-md border px-2 py-0.5 text-xs"
                        >
                          Review
                        </a>
                      )}
                      {u.lessons.map((l) => (
                        <a
                          key={l.code}
                          href={`#${course.id}-${l.code}`}
                          className="border-line text-muted hover:text-ink rounded-md border px-2 py-0.5 text-xs"
                        >
                          {l.code}
                        </a>
                      ))}
                    </div>
                  )}

                  {u.review.length > 0 && (
                    <div id={`${course.id}-${u.id}-review`} className="mt-5 scroll-mt-4">
                      <h3 className="text-sm font-semibold">Full-unit review</h3>
                      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {u.review.map((v) => (
                          <VideoCard key={v.youtubeId} v={v} />
                        ))}
                      </div>
                    </div>
                  )}

                  {u.lessons.map((l) => (
                    <div
                      key={l.code}
                      id={`${course.id}-${l.code}`}
                      className="mt-6 scroll-mt-4"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold">
                          <span className="text-faint mr-2 font-mono">
                            {l.code}
                          </span>
                          {l.title}
                        </h3>
                        <Link
                          href={l.href}
                          className="text-muted hover:text-ink text-xs underline underline-offset-2"
                        >
                          Go to lesson →
                        </Link>
                      </div>
                      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {l.videos.map((v) => (
                          <VideoCard key={`${l.code}-${v.youtubeId}`} v={v} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}

        {units.length === 0 && (
          <div className="border-line text-muted rounded-xl border px-5 py-10 text-center text-sm">
            No videos match. Try a different word or clear the filters.
          </div>
        )}
      </div>
    </div>
  );
}
