import Link from "next/link";
import { ArrowRight, CircleHelp, ListChecks } from "lucide-react";
import { PageHeader } from "@/components/ui";
import { getAttempts, getQuizzes } from "@/lib/queries";

export const metadata = { title: "Quizzes" };

export default async function QuizzesPage() {
  const quizzes = getQuizzes();
  const attempts = getAttempts(undefined, 5);

  return (
    <>
      <PageHeader
        eyebrow="Knowledge checks"
        title="Quizzes"
        description="100-question tracks split into 10 levels. Each run picks a fresh mix for that level."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          {quizzes.map((quiz) => (
            <Link
              key={quiz.id}
              href={`/quizzes/${quiz.id}`}
              className="card group flex flex-col gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-brand-300 sm:flex-row sm:items-center sm:p-6"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <ListChecks className="h-6 w-6" />
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="badge-brand">{quiz.category}</span>
                  <span className="badge-slate">{quiz.difficulty}</span>
                </div>
                <h2 className="mt-2 text-lg font-semibold text-slate-900 group-hover:text-brand-700">{quiz.title}</h2>
                <p className="muted mt-1">{quiz.description}</p>
              </div>
              <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                <span className="text-xs text-slate-500">{quiz.questionCount} questions ? 10 levels</span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Start <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}

          {quizzes.length === 0 && (
            <div className="card flex flex-col items-center px-6 py-14 text-center">
              <CircleHelp className="h-7 w-7 text-brand-400" />
              <p className="mt-3 font-semibold text-slate-800">No quizzes yet</p>
              <p className="muted mt-1">Quizzes published by the admin will appear here.</p>
            </div>
          )}
        </div>

        <aside className="card h-fit p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-900">Recent attempts</h2>
          <p className="muted mt-1">Across all learners.</p>
          {attempts.length === 0 ? (
            <p className="muted mt-6">No attempts recorded yet. Be the first!</p>
          ) : (
            <ul className="mt-5 space-y-3">
              {attempts.map((attempt) => {
                const percent = Math.round((attempt.score / attempt.total) * 100);
                return (
                  <li key={attempt.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 px-3 py-2.5">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-800">{attempt.quiz_title}</p>
                      <p className="text-xs text-slate-400">{attempt.username}</p>
                    </div>
                    <span className={percent >= 70 ? "badge-green" : "badge-amber"}>{percent}%</span>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      </div>
    </>
  );
}
