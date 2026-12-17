import AdminDashboard from "@/components/pages/AdminDashboard";
import UserDashboard from "@/components/pages/UserDashboard";
import { requireAuth } from "@/lib/auth-guards";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await requireAuth({
    allowedRoles: ["admin", "moderator", "user"],
    returnTo: "/dashboard",
  });

  const role = ((session.user as any)?.role || "user").toLowerCase();

  if (role === "admin" || role === "moderator") {
    return <AdminDashboard user={session.user as any} />;
  }

  return <UserDashboard user={session.user as any} />;
}
