import { PageHeader, SectionCard } from "@/components/ui";
import FeedbackTable from "@/components/admin/FeedbackTable";
import { requireAdmin } from "@/lib/auth";
import { getFeedback } from "@/lib/queries";

export const metadata = { title: "Messages" };

export default async function AdminMessagesPage() {
  await requireAdmin();
  const messages = getFeedback();

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Messages"
        description="Feedback and support requests sent by learners."
      />
      <SectionCard>
        <FeedbackTable messages={messages} />
      </SectionCard>
    </>
  );
}
