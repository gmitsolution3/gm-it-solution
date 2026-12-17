"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  Check,
  ExternalLink,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSidebar } from "./SidebarContext";
import {
  HeaderNotificationsSkeleton,
  HeaderRoleSkeleton,
} from "./HeaderSkeleton";
import { signOut, useSession } from "@/lib/auth-client";
import { useFetch } from "@/hooks/swr/useFetch";

interface HeaderProps {
  onOpenMobileSidebar?: () => void;
  onRefreshData?: () => void;
}

const ACTIVITY_HREF_MAP: Record<string, string> = {
  user: "/dashboard/users",
  portfolio: "/dashboard/portfolios",
  blog: "/dashboard/blogs",
  job: "/dashboard/job-postings",
  application: "/dashboard/job-postings",
};

export function Header({ onOpenMobileSidebar, onRefreshData }: HeaderProps) {
  const router = useRouter();
  const { data: session, isPending: isSessionPending } = useSession();
  const { isCollapsed, toggleSidebar } = useSidebar();
  const [justRefreshed, setJustRefreshed] = useState(false);

  const userRole = ((session?.user as any)?.role || "user").toLowerCase();
  const canAccessAdmin = userRole === "admin" || userRole === "moderator";

  const {
    data: analyticsRes,
    isLoading: isNotifLoading,
    refetch: refetchAnalytics,
  } = useFetch<any>(canAccessAdmin ? "/analytics" : null, {
    params: { tab: "overview", period: "monthly" },
  });

  const notifications = useMemo(() => {
    const activity = analyticsRes?.data?.activity;
    if (!Array.isArray(activity)) return [];

    return activity.slice(0, 8).map((item: any, idx: number) => ({
      id: `${item.type || "event"}-${item.id || idx}`,
      title: item.title || "Studio update",
      description: item.description || "Recent workspace activity",
      timeLabel: item.date
        ? new Date(item.date).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
          })
        : "Recent",
      type: item.type || "info",
      href: ACTIVITY_HREF_MAP[item.type] || "/dashboard",
    }));
  }, [analyticsRes]);

  const storageKey = `gm_admin_read_notifs_${session?.user?.id || "anon"}`;
  const [readIds, setReadIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setReadIds(parsed);
      }
    } catch {}
  }, [storageKey]);

  const persistReadIds = (next: string[]) => {
    setReadIds(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next.slice(-100)));
    } catch {}
  };

  const markAsRead = (id: string) => {
    if (!readIds.includes(id)) {
      persistReadIds([...readIds, id]);
    }
  };

  const markAllAsRead = () => {
    const merged = Array.from(
      new Set([...readIds, ...notifications.map((n: any) => n.id)]),
    );
    persistReadIds(merged);
  };

  const unreadCount = notifications.filter(
    (n: any) => !readIds.includes(n.id),
  ).length;

  const handleRefresh = async () => {
    try {
      await refetchAnalytics();
      router.refresh();
      onRefreshData?.();
      setJustRefreshed(true);
      setTimeout(() => setJustRefreshed(false), 1800);
    } catch {
      setJustRefreshed(false);
    }
  };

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
    <header className="sticky top-0 z-30 flex h-18 w-full items-center justify-between border-b border-line bg-surface-card/95 px-4 backdrop-blur-md md:px-8">
      <div className="flex flex-1 items-center gap-2 md:gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-body cursor-pointer"
          onClick={onOpenMobileSidebar}
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </Button>

        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          title={
            isCollapsed
              ? "Expand sidebar (Ctrl+B)"
              : "Collapse sidebar (Ctrl+B)"
          }
          className="hidden md:inline-flex text-body hover:text-heading hover:bg-card-2 rounded-lg h-9 w-9 cursor-pointer transition-colors"
        >
          {isCollapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </Button>

        <Link
          href="/"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-medium text-body hover:text-brand hover:border-brand/30 transition-colors"
        >
          <span>View Website</span>
          <ExternalLink className="h-3 w-3" />
        </Link>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <ThemeToggle />
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          className={`hidden sm:inline-flex items-center gap-1.5 h-9 text-xs border-line text-body hover:text-heading cursor-pointer rounded-full px-3.5 transition-colors ${
            justRefreshed ? "border-success/40 bg-success/10 text-success" : ""
          }`}
          title="Refresh workspace data"
        >
          {justRefreshed ? (
            <>
              <Check className="h-3.5 w-3.5 text-success" />
              <span>Synced</span>
            </>
          ) : (
            <>
              <RefreshCw className="h-3.5 w-3.5 text-brand" />
              <span>Refresh</span>
            </>
          )}
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className="relative h-9 w-9 rounded-full border-line text-body hover:text-heading cursor-pointer"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-brand text-[9px] font-bold text-white">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 p-2">
            <DropdownMenuLabel className="text-sm font-semibold text-heading flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span>Activity Alerts</span>
                {unreadCount > 0 && (
                  <Badge variant="secondary" className="text-[10px]">
                    {unreadCount} new
                  </Badge>
                )}
              </div>
              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllAsRead}
                  className="text-[11px] font-medium text-brand hover:underline cursor-pointer"
                >
                  Mark all read
                </button>
              )}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <div className="space-y-1 py-1 max-h-72 overflow-y-auto">
              {isNotifLoading ? (
                <HeaderNotificationsSkeleton />
              ) : notifications.length === 0 ? (
                <div className="py-6 text-center text-xs text-subtle">
                  No recent activity
                </div>
              ) : (
                notifications.map((n: any) => {
                  const isRead = readIds.includes(n.id);
                  return (
                    <div
                      key={n.id}
                      onClick={() => {
                        markAsRead(n.id);
                        router.push(n.href);
                      }}
                      className={`w-full text-left rounded-lg p-2 transition-colors cursor-pointer group ${
                        isRead
                          ? "opacity-60 hover:opacity-100 hover:bg-surface"
                          : "bg-surface/70 hover:bg-surface"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <div className="flex items-center gap-1.5 min-w-0">
                          {!isRead && (
                            <span className="h-2 w-2 rounded-full bg-brand shrink-0" />
                          )}
                          <span className="font-semibold text-heading truncate">
                            {n.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[10px] font-medium text-subtle">
                            {n.timeLabel}
                          </span>
                          {!isRead && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                markAsRead(n.id);
                              }}
                              title="Mark as read"
                              className="opacity-0 group-hover:opacity-100 text-subtle hover:text-brand p-0.5 cursor-pointer"
                            >
                              <Check className="h-3 w-3" />
                            </button>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-body mt-0.5 line-clamp-2">
                        {n.description}
                      </p>
                    </div>
                  );
                })
              )}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {isSessionPending ? (
          <HeaderRoleSkeleton />
        ) : (
          session?.user && (
            <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-line">
              <Badge
                variant={userRole === "admin" ? "default" : "secondary"}
                className={
                  userRole === "admin"
                    ? "bg-brand/10 text-brand border-brand/20 text-xs font-medium capitalize"
                    : "bg-card-2 text-heading text-xs font-medium capitalize"
                }
              >
                {(session.user as any)?.role || "user"}
              </Badge>

              <Button
                variant="ghost"
                size="icon-sm"
                onClick={handleSignOut}
                title="Sign Out"
                className="h-8 w-8 text-subtle hover:text-danger hover:bg-danger/10 rounded-lg cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
              </Button>
            </div>
          )
        )}
      </div>
    </header>
  );
}
