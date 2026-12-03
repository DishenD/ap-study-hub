import type { DataTable } from "@/lib/types";
import DataTableView from "./DataTableView";

// A primary or secondary source, shown the way AP history exams print them:
// an optional line of context, the excerpt, then the citation.
export default function SourceBox({
  label,
  intro,
  text,
  source,
  table,
}: {
  label?: string;
  intro?: string;
  text?: string;
  source: string;
  table?: DataTable;
}) {
  return (
    <figure className="border-line bg-bg/60 mb-5 rounded-xl border px-5 py-4">
      {label && (
        <div className="text-accent mb-2 text-xs font-semibold tracking-wider uppercase">
          {label}
        </div>
      )}
      {intro && <p className="text-muted mb-3 text-sm italic">{intro}</p>}
      {text && (
        <blockquote className="space-y-3 font-serif text-[16px] leading-relaxed">
          {text.split("\n\n").map((para, i) => (
            <p key={i} className="whitespace-pre-line">{para}</p>
          ))}
        </blockquote>
      )}
      {table && <DataTableView t={table} />}
      <figcaption className="text-muted mt-3 text-sm">— {source}</figcaption>
    </figure>
  );
}
