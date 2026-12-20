"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";

export default function ContactForm({
  name,
  email,
}: {
  name: string;
  email: string;
}) {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not send your message.");
        return;
      }
      setSubject("");
      setMessage("");
      setSuccess("Thanks! Your message is with the maintainer.");
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="label" htmlFor="contact-subject">Subject</label>
        <input id="contact-subject" className="input" placeholder="How can we help?" value={subject} onChange={(event) => setSubject(event.target.value)} required minLength={3} />
      </div>
      <div>
        <label className="label" htmlFor="contact-message">Message</label>
        <textarea id="contact-message" className="input min-h-28 resize-y" placeholder="Tell us what's on your mind…" value={message} onChange={(event) => setMessage(event.target.value)} required minLength={10} />
      </div>
      {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
      {success && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{success}</p>}
      <button className="btn-primary" disabled={loading}>
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} Send message
      </button>
    </form>
  );
}
