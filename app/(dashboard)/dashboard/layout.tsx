import { AppShell } from "@/components/layout/dashboard";
import { requireRole } from "@/lib/auth-guards";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireRole(
    ["admin", "moderator", "user"],
    "/dashboard",
  );

  return <AppShell user={session.user as any}>{children}</AppShell>;
}
