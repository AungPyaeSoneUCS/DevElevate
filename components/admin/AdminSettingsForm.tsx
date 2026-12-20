"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import type { AppSetting } from "@/lib/types";

export default function AdminSettingsForm({ settings }: { settings: AppSetting[] }) {
  const router = useRouter();
  const initial = Object.fromEntries(settings.map((item) => [item.key, item.value]));
  const [form, setForm] = useState({
    site_name: initial.site_name ?? "DevElevate",
    site_tagline: initial.site_tagline ?? "Learn. Build. Get hired.",
    allow_registration: initial.allow_registration !== "false",
    maintenance_mode: initial.maintenance_mode === "true",
    weekly_goal: Number(initial.weekly_goal ?? 10),
    contact_email: initial.contact_email ?? "hello@develevate.local",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await response.json();
      if (!response.ok) {
        setError(payload.error ?? "Could not save settings.");
        return;
      }
      setSuccess("Settings saved.");
      router.refresh();
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="site-name">Site name</label>
          <input id="site-name" className="input" value={form.site_name} onChange={(event) => setForm({ ...form, site_name: event.target.value })} required minLength={2} />
        </div>
        <div>
          <label className="label" htmlFor="site-tagline">Tagline</label>
          <input id="site-tagline" className="input" value={form.site_tagline} onChange={(event) => setForm({ ...form, site_tagline: event.target.value })} required minLength={2} />
        </div>
        <div>
          <label className="label" htmlFor="contact-email">Contact email</label>
          <input id="contact-email" type="email" className="input" value={form.contact_email} onChange={(event) => setForm({ ...form, contact_email: event.target.value })} required />
        </div>
        <div>
          <label className="label" htmlFor="weekly-goal">Default weekly goal</label>
          <input id="weekly-goal" type="number" min={1} max={100} className="input" value={form.weekly_goal} onChange={(event) => setForm({ ...form, weekly_goal: Number(event.target.value) })} />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">
          <input type="checkbox" className="mt-0.5 h-4 w-4 accent-brand-600" checked={form.allow_registration} onChange={(event) => setForm({ ...form, allow_registration: event.target.checked })} />
          <span>
            <span className="block text-sm font-semibold text-slate-800">Allow registration</span>
            <span className="mt-0.5 block text-xs text-slate-500">Let new members create accounts.</span>
          </span>
        </label>
        <label className="flex items-start gap-3 rounded-xl border border-slate-200 p-4">
          <input type="checkbox" className="mt-0.5 h-4 w-4 accent-brand-600" checked={form.maintenance_mode} onChange={(event) => setForm({ ...form, maintenance_mode: event.target.checked })} />
          <span>
            <span className="block text-sm font-semibold text-slate-800">Maintenance mode</span>
            <span className="mt-0.5 block text-xs text-slate-500">Reserved for future use.</span>
          </span>
        </label>
      </div>

      {error && <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm text-rose-700">{error}</p>}
      {success && <p className="rounded-xl bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{success}</p>}
      <button className="btn-primary" disabled={loading}>
        {loading && <Loader2 className="h-4 w-4 animate-spin" />} Save settings
      </button>
    </form>
  );
}
