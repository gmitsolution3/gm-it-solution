import LeadershipMessagesManagement from "@/components/admin-dashboard/leadership-messages/LeadershipMessagesManagement";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";

export default function AdminLeadershipMessagesPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      }
    >
      <LeadershipMessagesManagement />
    </Suspense>
  );
}
