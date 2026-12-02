export const metadata = { title: "Battle Arena — StudyHub" };

const settings = [
  ["Players", "2 or 3"],
  ["Course", "Any course with questions"],
  ["Content", "Full course, unit, or lesson"],
  ["Questions", "5, 10, 15, 20, or 30"],
  ["Difficulty", "Easy, medium, hard, or mixed"],
  ["Timer", "Set by question type and exam pace"],
];

export default function BattlePage() {
  return (
    <div>
      <div className="text-faint text-xs tracking-[0.18em] uppercase">
        Next on the build list
      </div>
      <h1 className="font-display mt-2 text-4xl tracking-tight">
        Battle Arena
      </h1>
      <p className="text-muted mt-3 max-w-2xl leading-relaxed">
        Live 1v1 and 1v1v1 quiz battles against friends. One person makes a room
        and shares a code, everyone joins, and you all get the same questions at
        the same time. This needs accounts and a live database (Supabase), which
        is the next thing to set up.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <div className="border-line bg-surface rounded-2xl border p-6">
          <h2 className="font-display text-xl">Battle settings</h2>
          <dl className="mt-4 space-y-2.5 text-sm">
            {settings.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="border-line bg-surface rounded-2xl border p-6">
          <h2 className="font-display text-xl">Scoring</h2>
          <p className="text-muted mt-3 text-sm leading-relaxed">
            A correct answer earns 100 points, plus a speed bonus of up to 50
            more. A wrong answer earns nothing, no matter how fast. So being
            right always beats being quick: the fastest wrong answer scores less
            than the slowest right one.
          </p>
          <h3 className="mt-5 text-sm font-medium">After every battle</h3>
          <ul className="text-muted mt-2 space-y-1 text-sm">
            <li>– Final rankings and points</li>
            <li>– Each player&apos;s answers and response times</li>
            <li>– Explanations for every missed question</li>
            <li>– Head-to-head record against each friend</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
