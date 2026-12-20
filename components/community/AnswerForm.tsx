"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export default function AnswerForm({ postId }: { postId: number }) {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const response = await fetch(`/api/community/${postId}/answers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ body }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not post your answer.");
        return;
      }
      setBody("");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="card p-5 sm:p-6">
      <h2 className="text-base font-semibold text-slate-900">Add your answer</h2>
      <p className="muted mt-1">Be specific and kind — the next learner will thank you.</p>
      <textarea
        className="input mt-4 min-h-28 resize-y"
        placeholder="Share what worked for you…"
        value={body}
        onChange={(event) => setBody(event.target.value)}
        required
        minLength={5}
      />
      {error && <p className="mt-2 text-sm text-rose-600">{error}</p>}
      <button className="btn-primary mt-4" disabled={loading}>
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Post answer
      </button>
    </form>
  );
}
