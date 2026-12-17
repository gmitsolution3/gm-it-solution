import UsersDashboard from "@/components/pages/UsersDashboard";
import { requireRole } from "@/lib/auth-guards";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  await requireRole("admin", "/dashboard/users");
  return <UsersDashboard />;
}
