"use client";

import { useSearchParams } from "next/navigation";
import QuestionBank from "./QuestionBank";

/** Reads the starting filters from the URL, e.g. /questions?course=precalc&unit=unit-2. */
export default function QuestionBankFromUrl() {
  const sp = useSearchParams();
  const initial = {
    course: sp.get("course") ?? "",
    unit: sp.get("unit") ?? "",
    lesson: sp.get("lesson") ?? "",
  };
  // key: start fresh if the URL's filters change while the page is open
  return (
    <QuestionBank
      key={`${initial.course}|${initial.unit}|${initial.lesson}`}
      initial={initial}
    />
  );
}
