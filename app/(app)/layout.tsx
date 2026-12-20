import AppShell from "@/components/layout/AppShell";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();

  return (
    <AppShell user={{ username: user.username, role: user.role }}>
      {children}
    </AppShell>
  );
}
