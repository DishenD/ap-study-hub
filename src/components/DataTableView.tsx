import type { DataTable } from "@/lib/types";

// A small data table, used by lab-style questions.
export default function DataTableView({ t }: { t: DataTable }) {
  return (
    <div className="my-4 overflow-x-auto">
      <table className="border-line border text-sm">
        <thead>
          <tr className="bg-raised">
            {t.headers.map((h) => (
              <th
                key={h}
                className="border-line border px-4 py-2 text-left font-medium"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className="border-line eq border px-4 py-1.5">
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
