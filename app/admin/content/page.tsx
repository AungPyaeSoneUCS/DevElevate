import { PageHeader } from "@/components/ui";
import ContentManager from "@/components/admin/ContentManager";
import { requireAdmin } from "@/lib/auth";
import { getNotes, getQuizzes } from "@/lib/queries";

export const metadata = { title: "Content" };

export default async function AdminContentPage() {
  await requireAdmin();
  const notes = getNotes();
  const quizzes = getQuizzes();

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Content"
        description="Publish notes and quizzes that appear across the learning workspace."
      />
      <div className="card p-5 sm:p-7">
        <ContentManager notes={notes} quizzes={quizzes} />
      </div>
    </>
  );
}
