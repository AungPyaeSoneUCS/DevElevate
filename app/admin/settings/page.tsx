import { PageHeader, SectionCard } from "@/components/ui";
import AdminSettingsForm from "@/components/admin/AdminSettingsForm";
import { requireAdmin } from "@/lib/auth";
import { getSettingsRows } from "@/lib/queries";

export const metadata = { title: "Site settings" };

export default async function AdminSettingsPage() {
  await requireAdmin();
  const settings = getSettingsRows();

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Site settings"
        description="Customise the site identity and account policies."
      />
      <div className="max-w-3xl">
        <SectionCard>
          <AdminSettingsForm settings={settings} />
        </SectionCard>
      </div>
    </>
  );
}
