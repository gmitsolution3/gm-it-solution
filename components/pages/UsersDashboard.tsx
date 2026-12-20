"use client";

import React, { Suspense } from "react";
import { UserManagementSystem } from "@/components/admin-dashboard/users/UserManagementSystem";
import { Skeleton } from "@/components/ui/skeleton";

export default function UsersDashboard() {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
          <span className="h-2 w-2 rounded-full bg-brand" />
          <span>Administration</span>
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-heading">
          User Directory
        </h1>
        <p className="text-sm text-body">
          Manage administrator, moderator, and standard user permissions across
          the studio.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="space-y-4">
            <Skeleton className="h-24 w-full rounded-2xl" />
            <Skeleton className="h-96 w-full rounded-2xl" />
          </div>
        }
      >
        <UserManagementSystem />
      </Suspense>
    </div>
  );
}
