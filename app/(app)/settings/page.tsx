import Link from "next/link";
import { ArrowRight, GraduationCap, LockKeyhole, MessageSquare, Shield, UserRound } from "lucide-react";
import ContactForm from "@/components/account/ContactForm";
import PasswordForm from "@/components/account/PasswordForm";
import { PageHeader, SectionCard } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { getSetting } from "@/lib/settings";

export const metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();
  const tagline = getSetting("site_tagline", "Learn. Build. Get hired.");

  return (
    <>
      <PageHeader eyebrow="Preferences" title="Settings" description={`Manage your account security and reach the team. ${tagline}`} />

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <SectionCard
            title="Account details"
            description="Update your username, email or bio."
          >
            <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-100 p-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><UserRound className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{user.username}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
              </div>
              <Link href="/profile" className="btn-secondary text-sm">Edit</Link>
            </div>
          </SectionCard>

          <SectionCard
            title="Password"
            description="Use at least 8 characters for a new password."
          >
            <PasswordForm />
          </SectionCard>

          {user.role === "admin" && (
            <SectionCard title="Administration" description="Manage users, content and site settings.">
              <Link href="/admin" className="btn-secondary">
                <Shield className="h-4 w-4" /> Open admin console <ArrowRight className="h-4 w-4" />
              </Link>
            </SectionCard>
          )}
        </div>

        <div className="space-y-6">
          <SectionCard
            title="Contact & support"
            description="Questions, feedback or bug reports — we read every message."
          >
            <ContactForm name={user.username} email={user.email} />
          </SectionCard>

          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-5">
            <div className="flex items-center gap-2 text-brand-800">
              <LockKeyhole className="h-4 w-4" />
              <p className="text-sm font-semibold">Your data stays local</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-brand-700">
              This instance stores accounts and activity in a local SQLite database. No external
              analytics or tracking services are included.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-brand-600">
              <GraduationCap className="h-4 w-4" /> Built for focused learning.
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2 text-slate-800">
              <MessageSquare className="h-4 w-4" />
              <p className="text-sm font-semibold">Community first</p>
            </div>
            <p className="muted mt-2">Stuck on something? A question in the community often helps the next learner too.</p>
            <Link href="/community" className="btn-secondary mt-4 text-sm">Ask the community</Link>
          </div>
        </div>
      </div>
    </>
  );
}
