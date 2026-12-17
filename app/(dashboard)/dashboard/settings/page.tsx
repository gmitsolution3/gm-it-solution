import SettingsDashboard from "@/components/pages/SettingsDashboard";
import { requireRole } from "@/lib/auth-guards";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await requireRole("admin", "/dashboard/settings");
  return <SettingsDashboard user={session.user as any} />;
}
