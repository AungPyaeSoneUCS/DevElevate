import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import AnswerForm from "@/components/community/AnswerForm";
import DeleteButton from "@/components/DeleteButton";
import { Avatar, SectionCard } from "@/components/ui";
import { requireUser } from "@/lib/auth";
import { getAnswers, getPostById } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = getPostById(Number(id));
  return { title: post?.title ?? "Discussion" };
}

export default async function DiscussionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser();
  const post = getPostById(Number(id));
  if (!post) notFound();
  const answers = getAnswers(post.id);
  const canDelete = user.role === "admin" || post.user_id === user.id;

  return (
    <>
      <Link href="/community" className="mb-6 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-brand-600">
        <ArrowLeft className="h-4 w-4" /> All discussions
      </Link>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="space-y-6">
          <article className="card p-6 sm:p-8">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => <span key={tag} className="badge-brand">#{tag}</span>)}
            </div>
            <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">{post.title}</h1>
            <div className="mt-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <Avatar name={post.username} />
                <div>
                  <p className="text-sm font-semibold text-slate-800">{post.username}</p>
                  <p className="text-xs text-slate-400">{formatDate(post.created_at)}</p>
                </div>
              </div>
              {canDelete && (
                <DeleteButton
                  endpoint={`/api/community/${post.id}`}
                  confirmMessage="Delete this discussion and all its answers?"
                  redirectTo="/community"
                />
              )}
            </div>
            <p className="mt-5 whitespace-pre-wrap leading-7 text-slate-600">{post.body}</p>
          </article>

          <SectionCard title={`${answers.length} ${answers.length === 1 ? "answer" : "answers"}`}>
            {answers.length === 0 ? (
              <p className="muted">No answers yet. Share what you know!</p>
            ) : (
              <ul className="space-y-4">
                {answers.map((answer) => (
                  <li key={answer.id} className="rounded-xl border border-slate-100 p-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={answer.username} size="sm" />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{answer.username}</p>
                        <p className="text-xs text-slate-400">{formatDate(answer.created_at)}</p>
                      </div>
                    </div>
                    <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">{answer.body}</p>
                  </li>
                ))}
              </ul>
            )}
          </SectionCard>

          <AnswerForm postId={post.id} />
        </div>

        <aside className="card h-fit p-5">
          <h2 className="text-sm font-semibold text-slate-900">Community guidelines</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            <li>• Be clear and respectful.</li>
            <li>• Include what you&apos;ve already tried.</li>
            <li>• Share the solution when you find it.</li>
            <li>• Keep posts focused on learning and careers.</li>
          </ul>
          <Link href="/learn" className="btn-secondary mt-5 w-full text-sm">Browse learning paths</Link>
        </aside>
      </div>
    </>
  );
}
