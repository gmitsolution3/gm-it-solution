"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  FileText,
  FolderKanban,
  Layers,
  MessageSquareQuote,
  TrendingUp,
  UserPlus,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AdminDashboardSkeleton } from "@/components/features/admin/AdminDashboardSkeleton";
import { useFetch } from "@/hooks/swr/useFetch";
import type { User } from "@/types/auth";

export type AnalyticsPeriod = "daily" | "weekly" | "monthly" | "yearly";

interface AdminDashboardProps {
  user?: User | null;
}

const PERIOD_OPTIONS: { value: AnalyticsPeriod; label: string }[] = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

export default function AdminDashboard({ user }: AdminDashboardProps) {
  const [period, setPeriod] = useState<AnalyticsPeriod>("monthly");

  const {
    data: overviewRes,
    isLoading,
    refetch,
  } = useFetch<any>("/analytics", {
    params: { tab: "overview", period },
  });

  const data = overviewRes?.data;
  const summary = data?.summary;
  const trends = data?.trends;
  const breakdowns = data?.breakdowns;
  const activity = data?.activity || [];

  const kpiCards = useMemo(() => {
    const users = summary?.users || { total: 0, admins: 0, regularUsers: 0 };
    const portfolios = summary?.portfolios || { total: 0 };
    const blog = summary?.blog || { total: 0, featured: 0, regular: 0 };
    const recruitment = summary?.recruitment || {
      totalJobs: 0,
      activeJobs: 0,
      totalApplications: 0,
    };

    return [
      {
        title: "Registered Users",
        value: users.total ?? 0,
        meta: `${users.admins ?? 0} admins · ${users.regularUsers ?? 0} standard`,
        icon: Users,
        href: "/dashboard/users",
      },
      {
        title: "Portfolio Projects",
        value: portfolios.total ?? 0,
        meta: `${breakdowns?.portfolioCategories?.length ?? 0} active categories`,
        icon: FolderKanban,
        href: "/dashboard/portfolios",
      },
      {
        title: "Published Blogs",
        value: blog.total ?? 0,
        meta: `${blog.featured ?? 0} featured articles`,
        icon: FileText,
        href: "/dashboard/blogs",
      },
      {
        title: "Job Applications",
        value: recruitment.totalApplications ?? 0,
        meta: `${recruitment.activeJobs ?? 0} of ${recruitment.totalJobs ?? 0} roles active`,
        icon: Briefcase,
        href: "/dashboard/job-postings",
      },
    ];
  }, [summary, breakdowns]);

  const chartSeries = useMemo(() => {
    const periodMap = new Map<
      string,
      { period: string; users: number; blogs: number; portfolios: number; applications: number }
    >();

    const mergeSeries = (
      items: Array<{ period: string; count: number }> = [],
      key: "users" | "blogs" | "portfolios" | "applications",
    ) => {
      items.forEach((item) => {
        const existing = periodMap.get(item.period) || {
          period: item.period,
          users: 0,
          blogs: 0,
          portfolios: 0,
          applications: 0,
        };
        existing[key] = item.count;
        periodMap.set(item.period, existing);
      });
    };

    mergeSeries(trends?.users, "users");
    mergeSeries(trends?.blogs, "blogs");
    mergeSeries(trends?.portfolios, "portfolios");
    mergeSeries(trends?.applications, "applications");

    return Array.from(periodMap.values())
      .sort((a, b) => a.period.localeCompare(b.period))
      .slice(-8);
  }, [trends]);

  const maxChartTotal = useMemo(() => {
    if (chartSeries.length === 0) return 1;
    return Math.max(
      1,
      ...chartSeries.map(
        (d) => d.users + d.blogs + d.portfolios + d.applications,
      ),
    );
  }, [chartSeries]);

  if (isLoading && !data) {
    return <AdminDashboardSkeleton />;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8"
    >
      {/* Top Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
            <span className="h-2 w-2 rounded-full bg-brand" />
            <span>GM IT Solution Workspace</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-heading">
            Dashboard Overview
          </h1>
          <p className="text-sm text-body">
            Signed in as{" "}
            <span className="font-medium text-heading">
              {user?.name || "Administrator"}
            </span>
            . Monitor studio content, recruitment, and team activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-full border border-line bg-surface-card p-1">
            {PERIOD_OPTIONS.map((opt) => {
              const active = period === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPeriod(opt.value)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-brand text-white shadow-2xs"
                      : "text-body hover:text-heading"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            className="rounded-full border-line bg-surface-card text-xs font-medium text-heading hover:bg-card-2 cursor-pointer h-9 px-4"
          >
            Sync Metrics
          </Button>
        </div>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.title} href={card.href} className="group block">
              <Card className="h-full rounded-2xl border border-line bg-surface-card p-5 transition-colors hover:border-brand/35">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-subtle">
                    {card.title}
                  </span>
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10 text-brand">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-heading text-3xl font-semibold tracking-tight text-heading tabular-nums">
                    {card.value}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-subtle opacity-0 transition-opacity group-hover:opacity-100 group-hover:text-brand" />
                </div>
                <p className="mt-2 text-xs text-subtle">{card.meta}</p>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Main Analytics + Breakdowns */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Growth Chart */}
        <Card className="lg:col-span-2 rounded-2xl border border-line bg-surface-card p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
            <div>
              <h2 className="font-heading text-base font-semibold text-heading">
                Studio Activity & Growth
              </h2>
              <p className="text-xs text-subtle">
                Users, portfolios, blogs, and job applications grouped by{" "}
                {period} interval
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-body">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-brand" />
                Users
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-hl" />
                Applications
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-heading/70" />
                Content
              </span>
            </div>
          </div>

          {chartSeries.length === 0 ? (
            <div className="flex h-56 flex-col items-center justify-center rounded-xl border border-dashed border-line bg-surface/60 text-center p-6">
              <TrendingUp className="h-8 w-8 text-subtle mb-2" />
              <p className="text-sm font-medium text-heading">
                No trend data for this period
              </p>
              <p className="text-xs text-subtle mt-1">
                Try switching the interval above or adding new studio items.
              </p>
            </div>
          ) : (
            <div className="flex h-60 items-end gap-3 pt-4 border-b border-line pb-3">
              {chartSeries.map((bucket) => {
                const contentCount = bucket.blogs + bucket.portfolios;
                const total =
                  bucket.users + bucket.applications + contentCount;
                const heightPct = Math.max(
                  8,
                  Math.round((total / maxChartTotal) * 100),
                );
                const usersPct =
                  total > 0 ? Math.round((bucket.users / total) * 100) : 0;
                const appsPct =
                  total > 0
                    ? Math.round((bucket.applications / total) * 100)
                    : 0;
                const contentPct = Math.max(0, 100 - usersPct - appsPct);

                return (
                  <div
                    key={bucket.period}
                    className="flex flex-1 flex-col items-center gap-2 min-w-0"
                  >
                    <span className="text-[11px] font-medium text-subtle tabular-nums">
                      {total}
                    </span>
                    <div className="flex h-44 w-full max-w-12 items-end justify-center rounded-lg bg-surface p-1">
                      <div
                        style={{ height: `${heightPct}%` }}
                        className="flex w-full flex-col overflow-hidden rounded-md transition-[height] duration-300"
                        title={`${bucket.period}: ${bucket.users} users, ${bucket.applications} applications, ${contentCount} content`}
                      >
                        {contentPct > 0 && (
                          <div
                            style={{ height: `${contentPct}%` }}
                            className="w-full bg-heading/70"
                          />
                        )}
                        {appsPct > 0 && (
                          <div
                            style={{ height: `${appsPct}%` }}
                            className="w-full bg-hl"
                          />
                        )}
                        {usersPct > 0 && (
                          <div
                            style={{ height: `${usersPct}%` }}
                            className="w-full bg-brand"
                          />
                        )}
                      </div>
                    </div>
                    <span className="w-full truncate text-center text-[11px] font-mono text-subtle">
                      {bucket.period}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </Card>

        {/* Studio Inventory & Categories */}
        <Card className="rounded-2xl border border-line bg-surface-card p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-heading text-base font-semibold text-heading">
              Studio Inventory
            </h2>
            <p className="text-xs text-subtle mb-5">
              Distribution across CMS collections
            </p>

            <div className="space-y-3.5">
              <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <Users className="h-4 w-4 text-brand" />
                  <span className="text-xs font-medium text-heading">
                    Team Members
                  </span>
                </div>
                <span className="text-sm font-semibold text-heading tabular-nums">
                  {summary?.team?.total ?? 0}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <MessageSquareQuote className="h-4 w-4 text-brand" />
                  <span className="text-xs font-medium text-heading">
                    Leadership Messages
                  </span>
                </div>
                <span className="text-sm font-semibold text-heading tabular-nums">
                  {summary?.leadership?.total ?? 0}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-3.5 py-2.5">
                <div className="flex items-center gap-2.5">
                  <Layers className="h-4 w-4 text-brand" />
                  <span className="text-xs font-medium text-heading">
                    Active Job Openings
                  </span>
                </div>
                <span className="text-sm font-semibold text-heading tabular-nums">
                  {summary?.recruitment?.activeJobs ?? 0}
                </span>
              </div>
            </div>

            {Array.isArray(breakdowns?.portfolioCategories) &&
              breakdowns.portfolioCategories.length > 0 && (
                <div className="mt-6">
                  <p className="text-xs font-medium text-subtle mb-3">
                    Top Portfolio Categories
                  </p>
                  <div className="space-y-2">
                    {breakdowns.portfolioCategories
                      .slice(0, 4)
                      .map((cat: any) => (
                        <div
                          key={cat.category || "uncategorized"}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-body truncate pr-2">
                            {cat.category || "Uncategorized"}
                          </span>
                          <Badge
                            variant="secondary"
                            className="bg-card-2 text-heading font-mono tabular-nums"
                          >
                            {cat.count}
                          </Badge>
                        </div>
                      ))}
                  </div>
                </div>
              )}
          </div>

          <div className="mt-6 pt-4 border-t border-line grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              asChild
              className="rounded-xl border-line text-xs font-medium justify-center"
            >
              <Link href="/dashboard/portfolios">Manage Portfolios</Link>
            </Button>
            <Button
              size="sm"
              asChild
              className="rounded-xl bg-brand hover:bg-brand-soft text-white text-xs font-medium justify-center"
            >
              <Link href="/dashboard/users">User Directory</Link>
            </Button>
          </div>
        </Card>
      </div>

      {/* Bottom Row: Recent Activity & Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2 rounded-2xl border border-line bg-surface-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-heading text-base font-semibold text-heading">
                Recent Activity
              </h2>
              <p className="text-xs text-subtle">
                Latest users, content publications, and candidate applications
              </p>
            </div>
            <Badge
              variant="secondary"
              className="bg-surface text-subtle font-mono text-[11px] tabular-nums"
            >
              {activity.length} events
            </Badge>
          </div>

          {activity.length === 0 ? (
            <div className="py-10 text-center text-sm text-subtle">
              No recent activity recorded yet.
            </div>
          ) : (
            <div className="divide-y divide-line">
              {activity.slice(0, 7).map((item: any, idx: number) => (
                <div
                  key={`${item.id || idx}-${item.type}`}
                  className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-heading truncate">
                      {item.title}
                    </p>
                    <p className="text-xs text-subtle truncate">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <Badge
                      variant="secondary"
                      className="capitalize bg-surface text-body text-[11px]"
                    >
                      {item.type}
                    </Badge>
                    <span className="text-xs text-subtle tabular-nums">
                      {item.date
                        ? new Date(item.date).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })
                        : "—"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="rounded-2xl border border-line bg-surface-card p-6">
          <h2 className="font-heading text-base font-semibold text-heading mb-1">
            Quick Actions
          </h2>
          <p className="text-xs text-subtle mb-5">
            Jump directly to studio workflows
          </p>
          <div className="space-y-2.5">
            <Link
              href="/dashboard/portfolios"
              className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-heading transition-colors hover:border-brand/40 hover:bg-card-2/60"
            >
              <span className="flex items-center gap-2.5">
                <FolderKanban className="h-4 w-4 text-brand" />
                Add Portfolio Project
              </span>
              <ArrowUpRight className="h-4 w-4 text-subtle" />
            </Link>
            <Link
              href="/dashboard/blogs"
              className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-heading transition-colors hover:border-brand/40 hover:bg-card-2/60"
            >
              <span className="flex items-center gap-2.5">
                <FileText className="h-4 w-4 text-brand" />
                Publish Blog Post
              </span>
              <ArrowUpRight className="h-4 w-4 text-subtle" />
            </Link>
            <Link
              href="/dashboard/job-postings"
              className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-heading transition-colors hover:border-brand/40 hover:bg-card-2/60"
            >
              <span className="flex items-center gap-2.5">
                <Briefcase className="h-4 w-4 text-brand" />
                Manage Job Postings
              </span>
              <ArrowUpRight className="h-4 w-4 text-subtle" />
            </Link>
            <Link
              href="/dashboard/users"
              className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3 text-sm font-medium text-heading transition-colors hover:border-brand/40 hover:bg-card-2/60"
            >
              <span className="flex items-center gap-2.5">
                <UserPlus className="h-4 w-4 text-brand" />
                Review Users & Roles
              </span>
              <ArrowUpRight className="h-4 w-4 text-subtle" />
            </Link>
          </div>
        </Card>
      </div>
    </motion.div>
  );
}
