import JobApplicationsManagement from "@/components/admin-dashboard/job-postings/JobApplicationsManagement";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";

export default function AdminJobApplicationsPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      }
    >
      <JobApplicationsManagement />
    </Suspense>
  );
}
