import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3 } from "lucide-react";
import NoteContent from "@/components/notes/NoteContent";
import { getNoteBySlug, getNotes } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  return { title: note?.title ?? "Note" };
}

export default async function NoteDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);
  if (!note) notFound();
  const related = getNotes().filter((item) => item.id !== note.id).slice(0, 3);

  return (
    <>
      <Link href="/notes" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> All notes
      </Link>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="card p-6 sm:p-9">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-brand">{note.category}</span>
            <span className="badge-slate"><Clock3 className="h-3.5 w-3.5" /> {note.read_minutes} min read</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{note.title}</h1>
          <p className="muted mt-3">{note.summary}</p>
          <div className="my-7 border-t border-slate-100" />
          <NoteContent content={note.content} />
          <p className="mt-10 border-t border-slate-100 pt-5 text-xs text-slate-400">
            Last updated {formatDate(note.updated_at)}
          </p>
        </article>

        <aside className="space-y-4">
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-slate-900">Keep learning</h2>
            <ul className="mt-4 space-y-3">
              {related.map((item) => (
                <li key={item.id}>
                  <Link href={`/notes/${item.slug}`} className="group block rounded-lg px-2 py-2 hover:bg-slate-50">
                    <span className="block text-sm font-medium text-slate-700 group-hover:text-brand-700">
                      {item.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-400">{item.category} · {item.read_minutes} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-brand-50 p-5">
            <p className="text-sm font-semibold text-brand-900">Ready to test yourself?</p>
            <p className="mt-1 text-xs leading-5 text-brand-700">
              Short quizzes help turn reading into knowledge.
            </p>
            <Link href="/quizzes" className="btn-primary mt-4 w-full text-sm">Browse quizzes</Link>
          </div>
        </aside>
      </div>
    </>
  );
}
