import Link from "next/link";
import { PageHeader, SectionCard, Avatar } from "@/components/ui";
import DeleteButton from "@/components/DeleteButton";
import { requireAdmin } from "@/lib/auth";
import { getCommunityPosts } from "@/lib/queries";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Community moderation" };

export default async function AdminCommunityPage() {
  await requireAdmin();
  const posts = getCommunityPosts();

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Community"
        description="Review discussions and remove anything that doesn't belong."
      />
      <SectionCard>
        {posts.length === 0 ? (
          <p className="muted">No discussions yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr><th>Discussion</th><th>Author</th><th>Answers</th><th>Posted</th><th className="text-right">Actions</th></tr>
              </thead>
              <tbody>
                {posts.map((post) => (
                  <tr key={post.id}>
                    <td>
                      <Link href={`/community/${post.id}`} className="font-medium text-slate-800 hover:text-brand-600">
                        {post.title}
                      </Link>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-400">{post.body}</p>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <Avatar name={post.username} size="sm" />
                        <span className="whitespace-nowrap text-sm">{post.username}</span>
                      </div>
                    </td>
                    <td><span className="badge-slate">{post.answer_count}</span></td>
                    <td className="whitespace-nowrap text-xs text-slate-500">{formatDate(post.created_at)}</td>
                    <td className="text-right">
                      <DeleteButton endpoint={`/api/community/${post.id}`} confirmMessage="Delete this discussion and its answers?" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SectionCard>
    </>
  );
}
