"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { signOut } from "@/lib/auth-client";
import { Settings, LogOut, User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { User } from "@/types/auth";

interface SidebarProfileProps {
  user?: User | null;
  role?: string;
  isCollapsed?: boolean;
}

export function SidebarProfile({
  user,
  role = "user",
  isCollapsed = false,
}: SidebarProfileProps) {
  const router = useRouter();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const isAdmin = role.toLowerCase() === "admin";
  const userName = user?.name || (isAdmin ? "Administrator" : "Team Member");
  const userEmail = user?.email || "admin@gmitsolution.net";
  const initials =
    userName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "U";

  const handleSignOut = async () => {
    try {
      await signOut();
      router.push("/login");
      router.refresh();
    } catch {
      router.push("/login");
    }
  };

  return (
    <div
      className={cn(
        "border-t border-line mt-auto shrink-0 bg-surface-card relative transition-all",
        isCollapsed ? "p-2" : "p-3",
      )}
    >
      {profileMenuOpen && (
        <div
          className={cn(
            "absolute mb-2 rounded-2xl border border-line bg-surface-card p-3 shadow-xl z-50 animate-in fade-in slide-in-from-bottom-2 duration-150",
            isCollapsed
              ? "bottom-full left-1 w-60 shadow-2xl"
              : "bottom-full left-3 right-3",
          )}
        >
          <div className="pb-2.5 mb-2 border-b border-line">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-subtle">
                Logged in as
              </span>
              <Badge
                variant={isAdmin ? "default" : "secondary"}
                className={cn(
                  "text-xs font-medium capitalize",
                  isAdmin
                    ? "bg-brand/10 text-brand border-brand/20"
                    : "bg-card-2 text-heading",
                )}
              >
                {role}
              </Badge>
            </div>
            <p className="text-xs font-bold text-heading truncate">
              {userName}
            </p>
            <p className="text-[11px] text-subtle truncate">{userEmail}</p>
          </div>

          <Link
            href="/dashboard/profile"
            onClick={() => setProfileMenuOpen(false)}
            className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium text-body hover:bg-surface hover:text-heading transition-colors cursor-pointer mb-1"
          >
            <UserIcon className="h-4 w-4 text-subtle" />
            <span>My Profile</span>
          </Link>

          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 rounded-xl px-2.5 py-2 text-xs font-medium text-danger hover:bg-danger/10 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      )}

      <div
        onClick={() => setProfileMenuOpen(!profileMenuOpen)}
        title={isCollapsed ? `${userName} (${role})` : undefined}
        className={cn(
          "flex items-center rounded-xl bg-surface transition-colors cursor-pointer hover:bg-card-2",
          isCollapsed ? "justify-center p-2" : "gap-3 p-2.5",
        )}
      >
        {user?.image ? (
          <img
            src={user.image}
            alt={userName}
            className="h-9 w-9 rounded-lg object-cover shadow-2xs border border-line shrink-0"
          />
        ) : (
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white font-bold text-sm shadow-2xs shrink-0">
            {initials}
          </div>
        )}
        {!isCollapsed && (
          <>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-xs font-semibold text-heading">
                  {userName}
                </p>
                <span className="h-1.5 w-1.5 rounded-full bg-success shrink-0" />
              </div>
              <p className="truncate text-[11px] text-subtle capitalize">
                {role}
              </p>
            </div>
            <Settings className="h-4 w-4 text-subtle hover:text-heading shrink-0" />
          </>
        )}
      </div>
    </div>
  );
}
