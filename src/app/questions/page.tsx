import { Suspense } from "react";
import QuestionBankFromUrl from "@/components/QuestionBankFromUrl";

export const metadata = { title: "Question Bank — StudyHub" };

// Static page: the ?course=&unit=&lesson= filters are read in the browser, so
// the whole site can be exported as plain files (GitHub Pages).
export default function QuestionsPage() {
  return (
    <div>
      <h1 className="font-display text-4xl tracking-tight">Question Bank</h1>
      <p className="text-muted mt-2 max-w-2xl">
        Filter by course, unit, lesson, difficulty, type or topic, then practice
        exactly that set. Every question has a worked explanation and a source
        record.
      </p>
      <div className="mt-8">
        <Suspense>
          <QuestionBankFromUrl />
        </Suspense>
      </div>
    </div>
  );
}
