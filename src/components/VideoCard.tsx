"use client";

import { useState } from "react";
import type { Video } from "@/lib/types";

// Shows a thumbnail first; the real YouTube player only loads when clicked,
// which keeps pages fast when they list many videos.
export default function VideoCard({
  v,
  context,
}: {
  v: Video;
  context?: string;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="border-line bg-surface overflow-hidden rounded-xl border">
      <div className="relative aspect-video bg-black">
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?autoplay=1&rel=0`}
            title={v.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            className="group absolute inset-0 h-full w-full"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${v.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
              alt=""
              className="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100"
            />
            <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-black/70 text-xl text-white">
              ▶
            </span>
          </button>
        )}
      </div>
      <div className="p-4">
        {context && <div className="text-faint mb-1 text-xs">{context}</div>}
        <div className="text-sm leading-snug font-medium">{v.title}</div>
        <div className="text-muted mt-1 text-xs">
          {v.channel} ·{" "}
          <a
            className="hover:text-ink underline underline-offset-2"
            href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            open on YouTube
          </a>
        </div>
        {v.note && <div className="text-muted mt-2 text-xs">{v.note}</div>}
      </div>
    </div>
  );
}
