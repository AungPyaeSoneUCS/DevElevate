import Link from "next/link";
import { ArrowRight, BookOpen, CalendarDays, Mail, Target } from "lucide-react";
import ProfileForm from "@/components/account/ProfileForm";
import { Avatar, PageHeader, SectionCard, StatCard } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { getDashboardStats } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "My profile" };

export default async function ProfilePage() {
  const user = await requireUser();
  const stats = getDashboardStats(user.id);

  return (
    <>
      <PageHeader eyebrow="Account" title="My profile" description="Manage the details shown around your workspace." />

      <div className="grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <div className="space-y-5">
          <div className="card flex flex-col items-center p-6 text-center">
            <Avatar name={user.username} size="lg" />
            <h2 className="mt-4 text-lg font-semibold text-slate-900">{user.username}</h2>
            <p className="muted mt-1 flex items-center justify-center gap-1.5"><Mail className="h-3.5 w-3.5" /> {user.email}</p>
            <span className="badge-brand mt-3 capitalize">{user.role}</span>
            <p className="mt-4 text-sm leading-6 text-slate-600">{user.bio || "No bio yet — add one from the form."}</p>
            <p className="mt-5 flex items-center gap-1.5 text-xs text-slate-400">
              <CalendarDays className="h-3.5 w-3.5" /> Joined {formatDate(user.created_at)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <StatCard label="Attempts" value={stats.myAttempts} icon={<Target className="h-5 w-5" />} />
            <StatCard label="Notes" value={stats.notes} icon={<BookOpen className="h-5 w-5" />} />
          </div>

          <Link href="/settings" className="btn-secondary w-full">
            Account settings <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <SectionCard title="Edit profile" description="Your username appears on community posts and quiz attempts.">
          <ProfileForm user={user} />
        </SectionCard>
      </div>
    </>
  );
}
