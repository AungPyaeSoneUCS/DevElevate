import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  GraduationCap,
  Map,
  MessageSquare,
  Sparkles,
  Target,
  Users,
} from "lucide-react";
import { PageHeader, SectionCard, StatCard, Avatar } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { getAttempts, getCommunityPosts, getDashboardStats, getNotes, getRoadmaps } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const stats = getDashboardStats(user.id);
  const attempts = getAttempts(user.id, 5);
  const roadmaps = getRoadmaps().slice(0, 3);
  const notes = getNotes().slice(0, 3);
  const discussions = getCommunityPosts().slice(0, 3);

  return (
    <>
      <PageHeader
        eyebrow="Your workspace"
        title={`Welcome back, ${user.username}`}
        description="Here's a quick look at your progress and what you can tackle next."
        action={
          <Link href="/learn" className="btn-primary">
            Explore paths <ArrowRight className="h-4 w-4" />
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Your average score" value={`${stats.myAverage}%`} hint={`From ${stats.myAttempts} attempts`} icon={<Target className="h-5 w-5" />} />
        <StatCard label="Quizzes available" value={stats.quizzes} hint={`${stats.questions} questions`} icon={<GraduationCap className="h-5 w-5" />} />
        <StatCard label="Notes to read" value={stats.notes} hint="Curated and concise" icon={<BookOpen className="h-5 w-5" />} />
        <StatCard label="Learning paths" value={stats.roadmaps} hint="Role-based plans" icon={<Map className="h-5 w-5" />} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <SectionCard
            title="Recent quiz attempts"
            description="Your latest knowledge checks."
            action={<Link href="/quizzes" className="text-sm font-semibold text-brand-600 hover:text-brand-700">All quizzes →</Link>}
          >
            {attempts.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 px-5 py-10 text-center">
                <Sparkles className="mx-auto h-6 w-6 text-brand-400" />
                <p className="mt-3 text-sm font-medium text-slate-700">No attempts yet</p>
                <p className="muted mt-1">Take a quiz to start tracking your progress.</p>
                <Link href="/quizzes" className="btn-secondary mt-4 text-sm">Browse quizzes</Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="table">
                  <thead><tr><th>Quiz</th><th>Score</th><th>Date</th></tr></thead>
                  <tbody>
                    {attempts.map((attempt) => {
                      const percent = Math.round((attempt.score / attempt.total) * 100);
                      return (
                        <tr key={attempt.id}>
                          <td className="font-medium text-slate-800">{attempt.quiz_title}</td>
                          <td>
                            <span className={percent >= 70 ? "badge-green" : "badge-amber"}>
                              {attempt.score}/{attempt.total} · {percent}%
                            </span>
                          </td>
                          <td className="whitespace-nowrap text-xs text-slate-500">{formatDate(attempt.created_at)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </SectionCard>

          <SectionCard
            title="Community activity"
            description="Questions other learners are working through."
            action={<Link href="/community" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Open community →</Link>}
          >
            <ul className="divide-y divide-slate-100">
              {discussions.map((post) => (
                <li key={post.id}>
                  <Link href={`/community/${post.id}`} className="flex items-center justify-between gap-4 py-3 hover:text-brand-700">
                    <span className="text-sm font-medium text-slate-700">{post.title}</span>
                    <span className="badge-slate whitespace-nowrap">{post.answer_count} answers</span>
                  </Link>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>

        <div className="space-y-6">
          <SectionCard title="Recommended paths" description="Pick a direction and follow the stages.">
            <ul className="space-y-3">
              {roadmaps.map((roadmap) => (
                <li key={roadmap.id}>
                  <Link href={`/learn/${roadmap.slug}`} className="group flex items-start gap-3 rounded-xl border border-slate-100 p-3 hover:border-brand-200 hover:bg-brand-50/40">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <Map className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-800">{roadmap.title}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{roadmap.stages.length} stages · {roadmap.level}</span>
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Suggested reading" description="Short notes for a quick win.">
            <ul className="space-y-3">
              {notes.map((note) => (
                <li key={note.id}>
                  <Link href={`/notes/${note.slug}`} className="group flex items-start gap-3 rounded-xl border border-slate-100 p-3 hover:border-brand-200 hover:bg-brand-50/40">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-800">{note.title}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{note.category} · {note.read_minutes} min read</span>
                    </span>
                    <ArrowRight className="mt-1 h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </SectionCard>

          <div className="rounded-2xl bg-slate-900 p-5 text-white">
            <div className="flex items-center gap-3">
              <Avatar name={user.username} size="md" />
              <div>
                <p className="text-sm font-semibold">{user.username}</p>
                <p className="text-xs capitalize text-slate-400">{user.role} account</p>
              </div>
            </div>
            <p className="mt-4 text-xs leading-5 text-slate-300">
              Have a question or an idea? Send a message from settings and the maintainer will see it in the admin console.
            </p>
            <Link href="/settings" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-300 hover:text-brand-200">
              <MessageSquare className="h-4 w-4" /> Contact us
            </Link>
            {user.role === "admin" && (
              <Link href="/admin" className="mt-3 flex items-center gap-2 text-sm font-semibold text-brand-300 hover:text-brand-200">
                <Users className="h-4 w-4" /> Open admin console
              </Link>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
