// Writes every question as JSON (with the correct choice's text) for
// scripts/verify-precalc.py. Usage: npx tsx scripts/dump-questions.ts out.json
import { writeFileSync } from "node:fs";
import { questions } from "../src/content";

const out = questions.map((q) => ({
  id: q.id,
  kind: q.kind,
  answer:
    q.kind === "mcq"
      ? q.choices.find((c) => c.id === q.answer)?.text
      : q.kind === "numeric"
        ? q.answer
        : q.answer,
}));
writeFileSync(process.argv[2], JSON.stringify(out));
