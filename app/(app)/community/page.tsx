import Link from "next/link";
import { ArrowRight, MessageCircle, MessagesSquare } from "lucide-react";
import { Avatar, PageHeader } from "@/components/ui";
import NewDiscussion from "@/components/community/NewDiscussion";
import { requireUser } from "@/lib/auth";
import { getCommunityPosts } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Community" };

export default async function CommunityPage() {
  const user = await requireUser();
  const posts = getCommunityPosts();

  return (
    <>
      <PageHeader
        eyebrow="Learn together"
        title="Community"
        description="Ask questions, share answers and help someone else get unstuck."
        action={<NewDiscussion />}
      />

      <div className="space-y-4">
        {posts.map((post) => (
          <Link
            key={post.id}
            href={`/community/${post.id}`}
            className="card group block p-5 transition-all hover:border-brand-300 sm:p-6"
          >
            <div className="flex items-start gap-4">
              <Avatar name={post.username} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  {post.tags.map((tag) => <span key={tag} className="badge-brand">#{tag}</span>)}
                </div>
                <h2 className="mt-2 text-base font-semibold text-slate-900 group-hover:text-brand-700 sm:text-lg">
                  {post.title}
                </h2>
                <p className="muted mt-1.5 line-clamp-2">{post.body}</p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="font-medium text-slate-600">{post.username}</span>
                  <span>{formatDate(post.created_at)}</span>
                  <span className="flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5" /> {post.answer_count} answers</span>
                </div>
              </div>
              <ArrowRight className="mt-2 hidden h-5 w-5 shrink-0 text-slate-300 transition-transform group-hover:translate-x-1 sm:block" />
            </div>
          </Link>
        ))}

        {posts.length === 0 && (
          <div className="card flex flex-col items-center px-6 py-16 text-center">
            <MessagesSquare className="h-7 w-7 text-brand-400" />
            <p className="mt-3 font-semibold text-slate-800">No discussions yet</p>
            <p className="muted mt-1">Start the first conversation, {user.username}.</p>
          </div>
        )}
      </div>
    </>
  );
}
