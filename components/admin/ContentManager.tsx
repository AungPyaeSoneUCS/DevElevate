"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { BookOpen, Loader2, ListChecks, Plus, X } from "lucide-react";
import DeleteButton from "@/components/DeleteButton";
import type { Note, Quiz } from "@/lib/types";
import { cn, formatDate } from "@/lib/utils";

type DraftQuestion = {
  question: string;
  options: string;
  answerIndex: number;
  explanation: string;
};

export default function ContentManager({ notes, quizzes }: { notes: Note[]; quizzes: Quiz[] }) {
  const router = useRouter();
  const [tab, setTab] = useState<"notes" | "quizzes">("notes");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const [note, setNote] = useState({ title: "", category: "", summary: "", content: "", read_minutes: "5" });
  const [quiz, setQuiz] = useState({ title: "", description: "", category: "", difficulty: "Beginner" });
  const [questions, setQuestions] = useState<DraftQuestion[]>([
    { question: "", options: "", answerIndex: 0, explanation: "" },
  ]);

  async function submitNote(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...note, read_minutes: Number(note.read_minutes) }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not create the note.");
        return;
      }
      setNote({ title: "", category: "", summary: "", content: "", read_minutes: "5" });
      setSuccess("Note published.");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function submitQuiz(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    const prepared = questions.map((question) => ({
      question: question.question.trim(),
      options: question.options.split(",").map((option) => option.trim()).filter(Boolean),
      answer_index: question.answerIndex,
      explanation: question.explanation.trim(),
    }));
    if (prepared.some((question) => question.options.length < 2 || question.answer_index >= question.options.length)) {
      setError("Every question needs at least two options and a valid correct answer.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("/api/quizzes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...quiz, questions: prepared }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not create the quiz.");
        return;
      }
      setQuiz({ title: "", description: "", category: "", difficulty: "Beginner" });
      setQuestions([{ question: "", options: "", answerIndex: 0, explanation: "" }]);
      setSuccess("Quiz published.");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function updateQuestion(index: number, patch: Partial<DraftQuestion>) {
    setQuestions((current) => current.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  }

  return (
    <>
      <div className="mb-6 flex gap-2 border-b border-slate-200">
        {([
          { key: "notes", label: "Notes", icon: BookOpen, count: notes.length },
          { key: "quizzes", label: "Quizzes", icon: ListChecks, count: quizzes.length },
        ] as const).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => { setTab(item.key); setError(""); setSuccess(""); }}
              className={cn(
                "flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition-colors",
                tab === item.key
                  ? "border-brand-600 text-brand-700"
                  : "border-transparent text-slate-500 hover:text-slate-800",
              )}
            >
              <Icon className="h-4 w-4" /> {item.label} <span className="badge-slate">{item.count}</span>
            </button>
          );
        })}
      </div>

      {error && <p className="mb-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
      {success && <p className="mb-4 rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{success}</p>}

      {tab === "notes" ? (
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <form onSubmit={submitNote} className="space-y-4">
            <h2 className="text-base font-semibold text-slate-900">Publish a note</h2>
            <div>
              <label className="label" htmlFor="note-title">Title</label>
              <input id="note-title" className="input" value={note.title} onChange={(event) => setNote({ ...note, title: event.target.value })} required minLength={3} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="note-category">Category</label>
                <input id="note-category" className="input" placeholder="Frontend" value={note.category} onChange={(event) => setNote({ ...note, category: event.target.value })} required />
              </div>
              <div>
                <label className="label" htmlFor="note-minutes">Read minutes</label>
                <input id="note-minutes" type="number" min={1} max={120} className="input" value={note.read_minutes} onChange={(event) => setNote({ ...note, read_minutes: event.target.value })} required />
              </div>
            </div>
            <div>
              <label className="label" htmlFor="note-summary">Summary</label>
              <input id="note-summary" className="input" value={note.summary} onChange={(event) => setNote({ ...note, summary: event.target.value })} required minLength={10} />
            </div>
            <div>
              <label className="label" htmlFor="note-content">Content <span className="font-normal text-slate-400">(# heading, ## subheading)</span></label>
              <textarea id="note-content" className="input min-h-48 resize-y" value={note.content} onChange={(event) => setNote({ ...note, content: event.target.value })} required minLength={20} />
            </div>
            <button className="btn-primary" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" />} <Plus className="h-4 w-4" /> Publish note
            </button>
          </form>

          <div>
            <h2 className="mb-4 text-base font-semibold text-slate-900">Published notes</h2>
            <ul className="space-y-3">
              {notes.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 p-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                    <p className="muted mt-1 line-clamp-1">{item.summary}</p>
                    <p className="mt-1 text-xs text-slate-400">{item.category} · {formatDate(item.updated_at)}</p>
                  </div>
                  <DeleteButton endpoint={`/api/notes/${item.slug}`} confirmMessage={`Delete "${item.title}"?`} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <form onSubmit={submitQuiz} className="space-y-4">
            <h2 className="text-base font-semibold text-slate-900">Create a quiz</h2>
            <div>
              <label className="label" htmlFor="quiz-title">Title</label>
              <input id="quiz-title" className="input" value={quiz.title} onChange={(event) => setQuiz({ ...quiz, title: event.target.value })} required minLength={3} />
            </div>
            <div>
              <label className="label" htmlFor="quiz-description">Description</label>
              <input id="quiz-description" className="input" value={quiz.description} onChange={(event) => setQuiz({ ...quiz, description: event.target.value })} required minLength={5} />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="quiz-category">Category</label>
                <input id="quiz-category" className="input" value={quiz.category} onChange={(event) => setQuiz({ ...quiz, category: event.target.value })} required />
              </div>
              <div>
                <label className="label" htmlFor="quiz-difficulty">Difficulty</label>
                <select id="quiz-difficulty" className="input" value={quiz.difficulty} onChange={(event) => setQuiz({ ...quiz, difficulty: event.target.value })}>
                  <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-800">Questions</p>
                <button type="button" onClick={() => setQuestions((current) => [...current, { question: "", options: "", answerIndex: 0, explanation: "" }])} className="btn-ghost text-sm">
                  <Plus className="h-4 w-4" /> Add question
                </button>
              </div>
              {questions.map((item, index) => (
                <div key={index} className="space-y-3 rounded-xl border border-slate-200 p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-700">Question {index + 1}</p>
                    {questions.length > 1 && (
                      <button type="button" onClick={() => setQuestions((current) => current.filter((_, i) => i !== index))} className="text-slate-400 hover:text-rose-600" aria-label="Remove question">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <input className="input" placeholder="Question text" value={item.question} onChange={(event) => updateQuestion(index, { question: event.target.value })} required minLength={5} />
                  <input className="input" placeholder="Options, separated by commas" value={item.options} onChange={(event) => updateQuestion(index, { options: event.target.value })} required />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="label">Correct option number</label>
                      <input type="number" min={1} className="input" value={item.answerIndex + 1} onChange={(event) => updateQuestion(index, { answerIndex: Math.max(0, Number(event.target.value) - 1) })} />
                    </div>
                    <div>
                      <label className="label">Explanation (optional)</label>
                      <input className="input" value={item.explanation} onChange={(event) => updateQuestion(index, { explanation: event.target.value })} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="btn-primary" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" />} <Plus className="h-4 w-4" /> Publish quiz
            </button>
          </form>

          <div>
            <h2 className="mb-4 text-base font-semibold text-slate-900">Published quizzes</h2>
            <ul className="space-y-3">
              {quizzes.map((item) => (
                <li key={item.id} className="flex items-start justify-between gap-3 rounded-xl border border-slate-100 p-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{item.title}</p>
                    <p className="muted mt-1 line-clamp-1">{item.description}</p>
                    <p className="mt-1 text-xs text-slate-400">{item.category} · {item.questionCount} questions</p>
                  </div>
                  <DeleteButton endpoint={`/api/quizzes/${item.id}`} confirmMessage={`Delete "${item.title}"?`} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
