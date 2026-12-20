import { PageHeader, SectionCard } from "@/components/ui";
import UserTable from "@/components/admin/UserTable";
import { requireAdmin } from "@/lib/auth";
import { getUsers } from "@/lib/queries";

export const metadata = { title: "Users" };

export default async function AdminUsersPage() {
  const user = await requireAdmin();
  const users = getUsers();

  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Users"
        description={`${users.length} accounts. Change roles or remove accounts here. You can't modify your own role.`}
      />
      <SectionCard>
        <UserTable users={users} currentUsername={user.username} />
      </SectionCard>
    </>
  );
}
