"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Database,
  Globe,
  Lock,
  Shield,
  User as UserIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { User } from "@/types/auth";

interface SettingsDashboardProps {
  user?: User | null;
}

export default function SettingsDashboard({ user }: SettingsDashboardProps) {
  const [activeTab, setActiveTab] = useState<
    "workspace" | "security" | "profile"
  >("workspace");

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand">
          <span className="h-2 w-2 rounded-full bg-brand" />
          <span>System Configuration</span>
        </div>
        <h1 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-heading">
          Workspace Settings
        </h1>
        <p className="text-sm text-body">
          Review studio configuration, authentication policies, and account
          access.
        </p>
      </div>

      {/* Section Tabs */}
      <div className="inline-flex items-center rounded-full border border-line bg-surface-card p-1">
        {[
          { id: "workspace", label: "Workspace", icon: Globe },
          { id: "security", label: "Security & Auth", icon: Shield },
          { id: "profile", label: "Account", icon: UserIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? "bg-brand text-white shadow-2xs"
                  : "text-body hover:text-heading"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {activeTab === "workspace" && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="rounded-2xl border border-line bg-surface-card">
            <CardHeader className="border-b border-line pb-4">
              <CardTitle className="flex items-center gap-2 text-base font-semibold text-heading">
                <Database className="h-4 w-4 text-brand" />
                CMS & API Connections
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5 space-y-3 text-xs">
              <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
                <span className="font-medium text-heading">
                  Backend Express API
                </span>
                <Badge className="bg-success/10 text-success border-success/20">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Connected
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
                <span className="font-medium text-heading">
                  MongoDB Auth Store
                </span>
                <Badge className="bg-success/10 text-success border-success/20">
                  <CheckCircle2 className="h-3 w-3 mr-1" />
                  Active
                </Badge>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
                <span className="font-medium text-heading">
                  Cloudinary Media CDN
                </span>
                <Badge className="bg-brand/10 text-brand border-brand/20">
                  Configured
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border border-line bg-surface-card">
            <CardHeader className="border-b border-line pb-4">
              <CardTitle className="flex items-center gap-2 text-base font-semibold text-heading">
                <Globe className="h-4 w-4 text-brand" />
                Quick Links
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-5 space-y-3">
              <p className="text-xs text-body leading-relaxed">
                Manage user roles, review studio analytics, or update your
                personal profile from the shortcuts below.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="rounded-xl border-line text-xs"
                >
                  <Link href="/dashboard/users">User Directory</Link>
                </Button>
                <Button
                  size="sm"
                  asChild
                  className="rounded-xl bg-brand hover:bg-brand-soft text-white text-xs"
                >
                  <Link href="/dashboard/profile">Edit My Profile</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "security" && (
        <Card className="rounded-2xl border border-line bg-surface-card">
          <CardHeader className="border-b border-line pb-4">
            <CardTitle className="flex items-center gap-2 text-base font-semibold text-heading">
              <Lock className="h-4 w-4 text-brand" />
              Authentication & Access Policies
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-5 space-y-3 text-xs">
            <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
              <div>
                <p className="font-medium text-heading">
                  First-User Admin Bootstrap
                </p>
                <p className="text-subtle">
                  First registered account is promoted to admin; subsequent
                  signups default to standard user.
                </p>
              </div>
              <Badge className="bg-success/10 text-success border-success/20">
                Enabled
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
              <div>
                <p className="font-medium text-heading">
                  Banned Session Enforcement
                </p>
                <p className="text-subtle">
                  Suspended accounts are blocked at session creation and active
                  sessions are revoked.
                </p>
              </div>
              <Badge className="bg-success/10 text-success border-success/20">
                Enforced
              </Badge>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3">
              <div>
                <p className="font-medium text-heading">Session Lifetime</p>
                <p className="text-subtle">
                  Better Auth cookie & bearer token validity window.
                </p>
              </div>
              <Badge variant="secondary" className="bg-card-2 text-heading">
                7 Days
              </Badge>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "profile" && (
        <Card className="rounded-2xl border border-line bg-surface-card p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-heading text-base font-semibold text-heading">
                {user?.name || "Administrator"}
              </h2>
              <p className="text-xs text-subtle">{user?.email}</p>
            </div>
            <Button
              size="sm"
              asChild
              className="rounded-xl bg-brand hover:bg-brand-soft text-white text-xs"
            >
              <Link href="/dashboard/profile">
                Open Profile & Password Settings
              </Link>
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
