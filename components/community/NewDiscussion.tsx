"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, MessageSquarePlus, X } from "lucide-react";

export default function NewDiscussion() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tags, setTags] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch("/api/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          body,
          tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
        }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not post your question.");
        return;
      }
      setTitle("");
      setBody("");
      setTags("");
      setOpen(false);
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  if (!open) {
    return (
      <button onClick={() => setOpen(true)} className="btn-primary">
        <MessageSquarePlus className="h-4 w-4" /> Ask a question
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="card mb-6 space-y-4 p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900">Ask the community</h2>
        <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100" aria-label="Close form">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div>
        <label className="label" htmlFor="post-title">Title</label>
        <input id="post-title" className="input" placeholder="What would you like to know?" value={title} onChange={(event) => setTitle(event.target.value)} required minLength={8} />
      </div>
      <div>
        <label className="label" htmlFor="post-body">Details</label>
        <textarea id="post-body" className="input min-h-28 resize-y" placeholder="Add context, what you've tried and what you're stuck on." value={body} onChange={(event) => setBody(event.target.value)} required minLength={15} />
      </div>
      <div>
        <label className="label" htmlFor="post-tags">Tags <span className="font-normal text-slate-400">(comma separated)</span></label>
        <input id="post-tags" className="input" placeholder="react, career" value={tags} onChange={(event) => setTags(event.target.value)} />
      </div>
      {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
      <div className="flex gap-3">
        <button className="btn-primary" disabled={loading}>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />} Post question
        </button>
        <button type="button" onClick={() => setOpen(false)} className="btn-secondary">Cancel</button>
      </div>
    </form>
  );
}
