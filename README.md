# StudyHub — AP study site

Notes, videos, practice questions and live quiz battles for AP Physics 1, Precalculus,
Statistics and World History: Modern.

## Live site

https://dishend.github.io/ap-study-hub/ — rebuilt and published automatically by
`.github/workflows/pages.yml` every time `main` is pushed (it runs `npm run check` first, so a
broken question stops the deploy). Progress is saved in each visitor's own browser.

## Run it

    npm run dev        # then open http://localhost:3000

## Check the question bank

    npm run check      # every question must accept its own answer, point at a real lesson, etc.
    npm run test:battle  # Battle Arena rules (scoring, timeouts, players leaving) without a network
    python scripts/verify-precalc.py   # re-computes every Precalc answer with SymPy (needs sympy + numpy)

## Where things live

| What | File |
| --- | --- |
| Courses + units (all 4 courses) | `src/content/index.ts` |
| Physics 1 lessons per unit (notes, definitions, videos, links, College Board links) | `src/content/physics-1/unit-N.ts` |
| Physics 1 AP-style questions per unit | `src/content/physics-1/unit-N-questions.ts` (Unit 1: `unit-1-ap-questions.ts`; `unit-1-questions.ts` = skill drills) |
| Physics 1 free-response questions (MR / TBR / LAB / QQT) | `src/content/physics-1/frqs.ts` |
| Builders (`apMaker` also balances the A–D answer key) | `src/content/physics-1/helpers.ts` |
| Precalc lessons per unit (notes, videos, Flipped Math packets, links) | `src/content/precalc/unit-N.ts` |
| Precalc questions per unit (AP-style + type-in drills) | `src/content/precalc/unit-N-questions.ts`, plus `bank.ts` and `calc-questions.ts` |
| Precalc free-response questions (FC / NPC / PC / SM) | `src/content/precalc/frqs.ts` |
| Precalc builders + Flipped Math / Khan / OpenStax / Paul's link helpers | `src/content/precalc/helpers.ts` |
| Flipped Math video IDs and PDF file names (generated) | `src/content/precalc/flipped-math.ts` |
| Extra verified videos per Precalc lesson (generated) | `src/content/precalc/videos.ts` |
| Practice-exam formats (Precalc has a no-calculator and a calculator part) | `src/lib/exam.ts` |
| The shape of every piece of content | `src/lib/types.ts` |
| Progress (saved in the browser for now) | `src/lib/progress.ts` |

## Adding content

1. Add a lesson to a unit's file (copy an existing lesson as a template).
2. Add questions with matching `courseId`, `unitId`, `lessonId`.
3. Every video/link must be checked to exist before it goes in.
4. Run `npm run check`, then `npm run build`.

New questions start as `reviewStatus: "unreviewed"`. Switch to `"verified"` once a person has
checked the answer and explanation.

## Status

- Done: all of AP Physics 1 (8 units, 43 lessons, 184 AP-style + 35 drill questions, 15 free-response
  questions, 221 verified videos incl. The Organic Chemistry Tutor in every lesson), unit tests,
  full practice exam (`/exam/physics-1`), dashboard, question bank, video library.
- Done: all of AP Precalculus (4 units, 58 lessons, 279 AP-style + 137 drill questions, 12
  free-response questions in all four exam types, 239 verified videos incl. every Flipped Math lesson
  video, 432 checked links incl. every Flipped Math notes packet, answer key and extra-practice PDF).
  Every Precalc answer is re-computed by `scripts/verify-precalc.py`. The practice exam
  (`/exam/precalc`) has Part A (29, no calculator) and Part B (13, graphing calculator); Unit 4 is
  taught but left out of the exam, like the real one.
- Next: AP Statistics and AP World History (ask first).
- Battle Arena (built 2026-12-03): /battle. Room codes, 2-8 players, host picks course/unit/lesson,
  count, difficulty, question type and timer. Browsers connect directly with PeerJS (WebRTC); the
  host's browser runs the game (`src/lib/battle/game.ts`), `src/lib/battle/net.ts` is the only
  network code, so it can move to Supabase Realtime later. Head-to-head records are per browser.
- After that: Supabase accounts (invite-only).
