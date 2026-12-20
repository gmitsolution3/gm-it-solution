import TeamMembersManagement from "@/components/admin-dashboard/team-members/TeamMembersManagement";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";

export default function AdminTeamMembersPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      }
    >
      <TeamMembersManagement />
    </Suspense>
  );
}
