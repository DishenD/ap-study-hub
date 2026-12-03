"use client";

import { useState } from "react";
import { frqOrder, type CourseId, type Frq } from "@/lib/types";
import FrqView from "./FrqView";

// Section II of a practice exam: one question of each type, in exam order.
// "New set" rotates to a different question of each type.
export default function ExamFrqSet({
  frqs,
  courseId,
  minutes,
}: {
  frqs: Frq[];
  courseId: CourseId;
  minutes: number;
}) {
  const order = frqOrder[courseId] ?? [];
  const [set, setSet] = useState(0);
  const byType = order.map((t) => frqs.filter((f) => f.type === t));
  const maxSets = Math.max(1, ...byType.map((l) => l.length));
  const chosen = byType
    .map((l) => l[set % Math.max(1, l.length)])
    .filter(Boolean);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <span className="text-muted text-sm">
          Set {set + 1} of {maxSets} · about {minutes} minutes for all {order.length}
        </span>
        {maxSets > 1 && (
          <button
            onClick={() => setSet((set + 1) % maxSets)}
            className="border-line rounded-lg border px-4 py-1.5 text-sm"
          >
            New set
          </button>
        )}
      </div>
      <div className="space-y-6">
        {chosen.map((f, i) => (
          <FrqView key={f.id} frq={f} number={i + 1} />
        ))}
      </div>
    </div>
  );
}
