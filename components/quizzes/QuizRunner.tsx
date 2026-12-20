"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Layers, Loader2, RotateCcw, Shuffle, XCircle } from "lucide-react";
import type { Question, Quiz } from "@/lib/types";
import { cn } from "@/lib/utils";

type Result = {
  score: number;
  total: number;
  results: Array<{
    question: string;
    correct: boolean;
    answer_index: number;
    explanation: string;
    options: string[];
  }>;
};

type RunnerQuestion = Omit<Question, "answer_index">;
type QuizLevel = { level: number; count: number };

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function levelLabel(level: number) {
  if (level <= 2) return "Easy";
  if (level <= 4) return "Medium";
  if (level <= 6) return "Hard";
  if (level <= 8) return "Advanced";
  return "Expert";
}

export default function QuizRunner({
  quiz,
  questions,
  levels,
  level,
}: {
  quiz: Quiz;
  questions: RunnerQuestion[];
  levels: QuizLevel[];
  level: number;
}) {
  const router = useRouter();
  const [deck, setDeck] = useState<RunnerQuestion[]>(questions);
  const [answers, setAnswers] = useState<number[]>(Array(questions.length).fill(-1));
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setDeck(shuffle(questions));
    setAnswers(Array(questions.length).fill(-1));
    setResult(null);
    setError("");
  }, [questions, level]);

  const answered = answers.filter((answer) => answer >= 0).length;
  const totalQuestions = useMemo(() => levels.reduce((sum, l) => sum + l.count, 0), [levels]);

  async function submit() {
    if (answered !== deck.length) {
      setError("Answer every question before submitting.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const response = await fetch(`/api/quizzes/${quiz.id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, level }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not submit your answers.");
        return;
      }
      setResult(payload);
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function retake() {
    setDeck(shuffle(questions));
    setAnswers(Array(questions.length).fill(-1));
    setResult(null);
    setError("");
  }

  function changeLevel(next: number) {
    router.push(`/quizzes/${quiz.id}?level=${next}`);
  }

  if (result) {
    const percent = Math.round((result.score / result.total) * 100);
    return (
      <>
        <Link href="/quizzes" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600">
          <ArrowLeft className="h-4 w-4" /> All quizzes
        </Link>
        <div className="card overflow-hidden">
          <div className="bg-gradient-to-r from-brand-600 to-sky-500 px-6 py-10 text-center text-white sm:px-10">
            <p className="text-sm font-medium uppercase tracking-widest text-brand-100">Level {level} ? {levelLabel(level)}</p>
            <p className="mt-3 text-5xl font-bold">{percent}%</p>
            <p className="mt-2 text-brand-50">
              {result.score} of {result.total} correct ? {quiz.title}
            </p>
          </div>
          <div className="space-y-4 p-6 sm:p-8">
            {result.results.map((item, index) => (
              <div key={index} className={cn("rounded-xl border p-4", item.correct ? "border-emerald-200 bg-emerald-50/50" : "border-rose-200 bg-rose-50/50")}>
                <div className="flex items-start gap-3">
                  {item.correct ? (
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      {index + 1}. {item.question}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Correct answer: <strong>{item.options[item.answer_index]}</strong>
                    </p>
                    {item.explanation && <p className="muted mt-1">{item.explanation}</p>}
                  </div>
                </div>
              </div>
            ))}
            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:flex-wrap">
              <button onClick={retake} className="btn-primary">
                <RotateCcw className="h-4 w-4" /> Retry level (new mix)
              </button>
              {level < (levels[levels.length - 1]?.level ?? level) && (
                <button onClick={() => changeLevel(level + 1)} className="btn-secondary">
                  Next level <ArrowLeft className="h-4 w-4 rotate-180" />
                </button>
              )}
              <Link href="/quizzes" className="btn-secondary">Back to quizzes</Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Link href="/quizzes" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> All quizzes
      </Link>

      <div className="mb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge-brand">{quiz.category}</span>
          <span className="badge-slate">10 levels ? {totalQuestions} questions</span>
        </div>
        <h1 className="page-title mt-3">{quiz.title}</h1>
        <p className="muted mt-2">{quiz.description}</p>
      </div>

      <div className="card mb-5 p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-medium text-slate-800">
            <Layers className="h-4 w-4 text-brand-600" />
            Choose level
            <span className="text-slate-400">(easy ? hardest)</span>
          </div>
          <button type="button" onClick={retake} className="btn-secondary !px-3 !py-2 text-xs">
            <Shuffle className="h-3.5 w-3.5" /> New mix
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {levels.map((item) => (
            <button
              key={item.level}
              type="button"
              onClick={() => changeLevel(item.level)}
              className={cn(
                "rounded-xl border px-3 py-2 text-left text-xs transition-colors sm:text-sm",
                item.level === level
                  ? "border-brand-400 bg-brand-50 font-semibold text-brand-800"
                  : "border-slate-200 bg-white text-slate-600 hover:border-brand-200 hover:bg-slate-50",
              )}
            >
              <span className="block">Level {item.level}</span>
              <span className="block text-[11px] opacity-75">{levelLabel(item.level)}</span>
            </button>
          ))}
        </div>
        <p className="muted mt-3">
          Level {level} of {levels.length || 10}: <span className="font-medium text-slate-700">{levelLabel(level)}</span>. Questions are shuffled each time you open or retry this level.
        </p>
      </div>

      <div className="space-y-5">
        {deck.map((question, index) => (
          <div key={question.id} className="card p-5 sm:p-6">
            <p className="flex items-start gap-3 text-base font-semibold text-slate-900">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-sm text-brand-700">
                {index + 1}
              </span>
              {question.question}
            </p>
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              {question.options.map((option, optionIndex) => (
                <button
                  key={optionIndex}
                  type="button"
                  onClick={() =>
                    setAnswers((current) => current.map((value, i) => (i === index ? optionIndex : value)))
                  }
                  className={cn(
                    "rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                    answers[index] === optionIndex
                      ? "border-brand-400 bg-brand-50 font-medium text-brand-900"
                      : "border-slate-200 bg-white text-slate-700 hover:border-brand-200 hover:bg-slate-50",
                  )}
                >
                  <span className="mr-2 font-semibold text-slate-400">{String.fromCharCode(65 + optionIndex)}.</span>
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="sticky bottom-4 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur">
        <p className="text-sm text-slate-500">
          {answered} of {deck.length} answered ? Level {level}
        </p>
        <div className="flex items-center gap-3">
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <button onClick={submit} className="btn-primary" disabled={loading}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Submit level
          </button>
        </div>
      </div>
    </>
  );
}
