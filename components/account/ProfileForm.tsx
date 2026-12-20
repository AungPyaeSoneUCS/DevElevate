"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import type { User } from "@/lib/types";

export default function ProfileForm({ user }: { user: User }) {
  const router = useRouter();
  const [username, setUsername] = useState(user.username);
  const [email, setEmail] = useState(user.email);
  const [bio, setBio] = useState(user.bio);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const response = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, bio }),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not save your profile.");
        return;
      }
      setSuccess("Profile saved.");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="profile-username">Username</label>
          <input id="profile-username" className="input" value={username} onChange={(event) => setUsername(event.target.value)} required minLength={3} />
        </div>
        <div>
          <label className="label" htmlFor="profile-email">Email</label>
          <input id="profile-email" type="email" className="input" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </div>
      </div>
      <div>
        <label className="label" htmlFor="profile-bio">Short bio</label>
        <textarea id="profile-bio" className="input min-h-24 resize-y" placeholder="What are you learning right now?" value={bio} onChange={(event) => setBio(event.target.value)} maxLength={300} />
        <p className="mt-1 text-xs text-slate-400">{bio.length}/300</p>
      </div>
      {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
      {success && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{success}</p>}
      <button className="btn-primary" disabled={loading}>
        {loading && <Loader2 className="h-4 w-4 animate-spin" />} Save profile
      </button>
    </form>
  );
}
