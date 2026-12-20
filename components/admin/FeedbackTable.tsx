"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check, Loader2 } from "lucide-react";
import DeleteButton from "@/components/DeleteButton";
import type { FeedbackItem } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export default function FeedbackTable({ messages }: { messages: FeedbackItem[] }) {
  const router = useRouter();
  const [busyId, setBusyId] = useState<number | null>(null);
  const [error, setError] = useState("");

  async function toggleStatus(message: FeedbackItem) {
    setBusyId(message.id);
    setError("");
    try {
      const response = await fetch(`/api/feedback/${message.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: message.status === "open" ? "resolved" : "open" }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not update this message.");
        return;
      }
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  if (messages.length === 0) return <p className="muted">No messages yet.</p>;

  return (
    <>
      {error && <p className="mb-4 rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
      <div className="space-y-3">
        {messages.map((message) => (
          <div key={message.id} className="rounded-xl border border-slate-100 p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">{message.subject}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {message.name} · {message.email} · {formatDate(message.created_at)}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className={message.status === "open" ? "badge-amber capitalize" : "badge-green capitalize"}>{message.status}</span>
                <button
                  className="btn-secondary text-sm"
                  onClick={() => toggleStatus(message)}
                  disabled={busyId === message.id}
                >
                  {busyId === message.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                  {message.status === "open" ? "Resolve" : "Reopen"}
                </button>
                <DeleteButton endpoint={`/api/feedback/${message.id}`} confirmMessage="Delete this message?" />
              </div>
            </div>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{message.message}</p>
          </div>
        ))}
      </div>
    </>
  );
}
