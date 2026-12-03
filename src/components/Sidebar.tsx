"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { examFormats } from "@/lib/exam";

const nav = [
  { href: "/", label: "Dashboard", icon: "◧" },
  { href: "/courses", label: "Courses", icon: "▤" },
  { href: "/questions", label: "Question Bank", icon: "?" },
  { href: "/exam/physics-1", label: "Practice Exam", icon: "✎" },
  { href: "/videos", label: "Video Library", icon: "▶" },
  { href: "/battle", label: "Battle Arena", icon: "⚔" },
];

const later = ["Leaderboard", "Profile"];

export default function Sidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  // The Practice Exam link follows the course being viewed (default Physics 1).
  const viewing = path.match(/^\/(?:courses|exam)\/([^/]+)/)?.[1];
  const examCourse =
    viewing && viewing in examFormats ? viewing : "physics-1";
  const links = nav.map((n) =>
    n.label === "Practice Exam" ? { ...n, href: `/exam/${examCourse}` } : n,
  );
  const isActive = (href: string) =>
    href === "/"
      ? path === "/"
      : href.startsWith("/exam/")
        ? path.startsWith("/exam/")
        : path.startsWith(href);

  return (
    <aside className="border-line bg-surface md:sticky md:top-0 md:h-screen md:w-60 md:shrink-0 md:border-r">
      <div className="flex items-center justify-between px-5 py-4 md:block md:py-7">
        <Link href="/" className="block" onClick={() => setOpen(false)}>
          <div className="font-display text-xl font-semibold tracking-tight">
            StudyHub
          </div>
          <div className="text-faint text-[11px] tracking-[0.18em] uppercase">
            AP learning space
          </div>
        </Link>
        <button
          className="text-muted rounded-md border border-line px-3 py-1.5 text-sm md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Toggle navigation"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        className={`${open ? "block" : "hidden"} thin-scroll px-3 pb-4 md:block`}
      >
        {links.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            className={`mb-0.5 flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
              isActive(n.href)
                ? "bg-raised text-ink"
                : "text-muted hover:bg-raised/60 hover:text-ink"
            }`}
          >
            <span className="w-4 text-center text-xs opacity-70">{n.icon}</span>
            {n.label}
          </Link>
        ))}
        <div className="text-faint mt-6 mb-2 px-3 text-[11px] tracking-[0.14em] uppercase">
          Coming later
        </div>
        {later.map((l) => (
          <div
            key={l}
            className="text-faint flex items-center gap-3 px-3 py-2 text-sm"
          >
            <span className="w-4" />
            {l}
          </div>
        ))}
      </nav>
    </aside>
  );
}
