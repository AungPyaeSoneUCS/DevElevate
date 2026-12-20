import Link from "next/link";
import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { PageHeader } from "@/components/ui";
import { getNotes } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Notes" };

export default function NotesPage() {
  const notes = getNotes();

  return (
    <>
      <PageHeader
        eyebrow="Learning hub"
        title="Notes"
        description="Short, practical explanations you can actually finish."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <Link
            key={note.id}
            href={`/notes/${note.slug}`}
            className="card group flex flex-col p-6 transition-all hover:-translate-y-0.5 hover:border-brand-300"
          >
            <div className="flex items-center justify-between">
              <span className="badge-brand">{note.category}</span>
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <Clock3 className="h-3.5 w-3.5" /> {note.read_minutes} min
              </span>
            </div>
            <h2 className="mt-4 text-lg font-semibold text-slate-900 group-hover:text-brand-700">
              {note.title}
            </h2>
            <p className="muted mt-2 flex-1">{note.summary}</p>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-400">
              <span>Updated {formatDate(note.updated_at)}</span>
              <ArrowRight className="h-4 w-4 text-brand-500 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>

      {notes.length === 0 && (
        <div className="card flex flex-col items-center px-6 py-16 text-center">
          <BookOpen className="h-7 w-7 text-brand-400" />
          <p className="mt-3 font-semibold text-slate-800">No notes yet</p>
          <p className="muted mt-1">Notes published by the admin will appear here.</p>
        </div>
      )}
    </>
  );
}
