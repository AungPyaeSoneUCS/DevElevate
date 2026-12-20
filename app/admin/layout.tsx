import AppShell from "@/components/layout/AppShell";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdmin();
  return (
    <AppShell user={{ username: user.username, role: user.role }} mode="admin">
      {children}
    </AppShell>
  );
}
