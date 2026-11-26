import { SidebarProvider } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/layout/admin/DashboardSidebar";
import { DashboardHeader } from "@/layout/admin/DashboardHeader";
import { requireRole } from "@/lib/auth-guards";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireRole("admin", "/admin-dashboard");

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full">
        <DashboardSidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <DashboardHeader />
          <main className="flex-1 overflow-auto bg-background p-4 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
