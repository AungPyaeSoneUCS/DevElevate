import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  FileText,
  GraduationCap,
  Inbox,
  Map,
  MessageSquare,
  Users,
} from "lucide-react";
import DeleteButton from "@/components/DeleteButton";
import { PageHeader, SectionCard, StatCard, Avatar } from "@/components/ui";
import { requireAdmin } from "@/lib/auth";
import { getAttempts, getDashboardStats, getFeedback, getUsers } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Admin overview" };

const quickLinks = [
  { href: "/admin/users", label: "Manage users", icon: Users },
  { href: "/admin/content", label: "Manage content", icon: BookOpen },
  { href: "/admin/community", label: "Moderate community", icon: MessageSquare },
  { href: "/admin/messages", label: "View messages", icon: Inbox },
];

export default async function AdminPage() {
  const user = await requireAdmin();
  const stats = getDashboardStats(user.id);
  const attempts = getAttempts(undefined, 6);
  const messages = getFeedback().slice(0, 5);
  const newestUsers = getUsers().slice(0, 5);

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Overview"
        description={`Signed in as ${user.username}. Here's what's happening across DevElevate.`}
        action={<Link href="/admin/settings" className="btn-secondary">Site settings</Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Members" value={stats.members} hint={`${stats.attempts} total attempts`} icon={<Users className="h-5 w-5" />} />
        <StatCard label="Content" value={stats.notes + stats.quizzes + stats.roadmaps} hint={`${stats.notes} notes · ${stats.quizzes} quizzes · ${stats.roadmaps} paths`} icon={<BookOpen className="h-5 w-5" />} />
        <StatCard label="Discussions" value={stats.discussions} hint="Community questions" icon={<MessageSquare className="h-5 w-5" />} />
        <StatCard label="Open messages" value={stats.openFeedback} hint="Need a reply" icon={<Inbox className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {quickLinks.map((link) => {
          const Icon = link.icon;
          return (
            <Link key={link.href} href={link.href} className="card group flex items-center justify-between p-5 hover:border-brand-300">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-5 w-5" /></span>
                <span className="text-sm font-semibold text-slate-800">{link.label}</span>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-1" />
            </Link>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <SectionCard title="Recent quiz attempts" description="Latest activity across learners.">
          {attempts.length === 0 ? (
            <p className="muted">No attempts recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead><tr><th>Learner</th><th>Quiz</th><th>Score</th></tr></thead>
                <tbody>
                  {attempts.map((attempt) => (
                    <tr key={attempt.id}>
                      <td className="font-medium">{attempt.username}</td>
                      <td>{attempt.quiz_title}</td>
                      <td><span className="badge-brand">{attempt.score}/{attempt.total}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </SectionCard>

        <SectionCard title="Newest accounts" description="People who joined recently.">
          <ul className="divide-y divide-slate-100">
            {newestUsers.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                <div className="flex items-center gap-3">
                  <Avatar name={item.username} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-slate-800">{item.username}</p>
                    <p className="text-xs text-slate-400">{formatDate(item.created_at)}</p>
                  </div>
                </div>
                <span className={item.role === "admin" ? "badge-brand capitalize" : "badge-slate capitalize"}>{item.role}</span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <SectionCard
        className="mt-6"
        title="Recent messages"
        description="Feedback sent from the settings page."
        action={<Link href="/admin/messages" className="text-sm font-semibold text-brand-600">All messages →</Link>}
      >
        {messages.length === 0 ? (
          <p className="muted">No messages yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {messages.map((message) => (
              <li key={message.id} className="flex items-start justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{message.subject}</p>
                  <p className="muted mt-0.5 line-clamp-1">{message.message}</p>
                  <p className="mt-1 text-xs text-slate-400">{message.name} · {formatDate(message.created_at)}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className={message.status === "open" ? "badge-amber capitalize" : "badge-green capitalize"}>{message.status}</span>
                  <DeleteButton endpoint={`/api/feedback/${message.id}`} confirmMessage="Delete this message?" />
                </div>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>

      <div className="mt-6 flex flex-wrap gap-6 text-sm text-slate-500">
        <span className="flex items-center gap-2"><GraduationCap className="h-4 w-4" /> {stats.questions} questions</span>
        <span className="flex items-center gap-2"><Map className="h-4 w-4" /> {stats.roadmaps} learning paths</span>
        <span className="flex items-center gap-2"><FileText className="h-4 w-4" /> {stats.notes} notes</span>
      </div>
    </>
  );
}
