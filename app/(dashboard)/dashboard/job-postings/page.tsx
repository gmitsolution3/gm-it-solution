import JobPostingsManagement from "@/components/admin-dashboard/job-postings/JobPostingsManagement";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";

export default function AdminJobPostingsPage() {
  return (
    <Suspense
      fallback={
        <div className="space-y-6">
          <Skeleton className="h-24 w-full rounded-2xl" />
          <Skeleton className="h-96 w-full rounded-2xl" />
        </div>
      }
    >
      <JobPostingsManagement />
    </Suspense>
  );
}
