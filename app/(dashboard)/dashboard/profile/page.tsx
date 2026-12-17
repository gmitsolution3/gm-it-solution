import ProfileDashboard from "@/components/pages/ProfileDashboard";
import { requireAuth } from "@/lib/auth-guards";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const session = await requireAuth({ returnTo: "/dashboard/profile" });
  return <ProfileDashboard user={session.user as any} />;
}
