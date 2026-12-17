"use client";

import React, { useState } from "react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Ban,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Fingerprint,
  Mail,
  Phone,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  User as UserIcon,
  UserCheck,
} from "lucide-react";
import type { ManagedUser } from "./UserManagementSystem";

interface UserDetailSheetProps {
  user: ManagedUser | null;
  isOpen: boolean;
  onClose: () => void;
  currentUserId?: string;
  onUpdateRole?: (
    userId: string,
    newRole: "admin" | "moderator" | "user",
  ) => void;
  onOpenBanModal?: (user: ManagedUser) => void;
  onUnbanUser?: (userId: string, userName: string) => void;
  onOpenDeleteModal?: (user: ManagedUser) => void;
  isProcessing?: boolean;
}

export function UserDetailSheet({
  user,
  isOpen,
  onClose,
  currentUserId,
  onUpdateRole,
  onOpenBanModal,
  onUnbanUser,
  onOpenDeleteModal,
  isProcessing = false,
}: UserDetailSheetProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!user) return null;

  const isCurrentUser = user.id === currentUserId;
  const isBanned = user.banned;
  const userRole = (user.role || "user").toLowerCase();
  const isAdmin = userRole === "admin";
  const isModerator = userRole === "moderator";
  const isPending = !isAdmin && !isModerator;

  const copyToClipboard = (text: string, fieldName: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const formatDate = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const formatDateTime = (dateStr: string) => {
    try {
      return new Date(dateStr).toLocaleString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  const initials = (user.name || "U")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full sm:max-w-lg p-0 flex flex-col bg-surface-card border-l border-line overflow-hidden">
        <SheetTitle className="sr-only">User Account Details</SheetTitle>

        <div className="p-6 border-b border-line bg-surface/60">
          <div className="flex items-start gap-4">
            {user.image ? (
              <img
                src={user.image}
                alt={user.name}
                className="h-14 w-14 rounded-2xl object-cover border border-line shrink-0"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand text-white text-lg font-bold shrink-0">
                {initials}
              </div>
            )}

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-heading text-lg font-bold text-heading truncate">
                  {user.name}
                </h2>
                {isCurrentUser && (
                  <Badge className="bg-brand/10 text-brand border-brand/20 text-[11px]">
                    You
                  </Badge>
                )}
              </div>
              <p className="text-xs text-subtle truncate mt-0.5">{user.email}</p>

              <div className="flex flex-wrap items-center gap-2 mt-3">
                <Badge
                  variant="secondary"
                  className={
                    isAdmin
                      ? "bg-brand/10 text-brand border-brand/20 capitalize"
                      : isModerator
                        ? "bg-hl/10 text-hl-text border-hl/20 capitalize"
                        : "bg-card-2 text-body capitalize"
                  }
                >
                  {isAdmin ? (
                    <ShieldCheck className="h-3 w-3 mr-1" />
                  ) : isModerator ? (
                    <UserCheck className="h-3 w-3 mr-1" />
                  ) : (
                    <Clock className="h-3 w-3 mr-1" />
                  )}
                  {userRole}
                </Badge>

                <Badge
                  variant="secondary"
                  className={
                    isBanned
                      ? "bg-danger/10 text-danger border-danger/20"
                      : isPending
                        ? "bg-amber-50 text-amber-700 border-amber-200"
                        : "bg-success/10 text-success border-success/20"
                  }
                >
                  {isBanned ? "Banned" : isPending ? "Standard" : "Active"}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {isBanned && (
            <div className="rounded-xl border border-danger/25 bg-danger/5 p-4 space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-danger">
                <ShieldAlert className="h-4 w-4" />
                <span>Account Suspended</span>
              </div>
              <p className="text-xs text-body">
                Reason: {user.banReason || "Suspended by administrator"}
              </p>
              {user.banExpires && (
                <p className="text-[11px] text-subtle">
                  Expires: {formatDateTime(user.banExpires)}
                </p>
              )}
            </div>
          )}

          <div className="space-y-3">
            <h3 className="text-xs font-semibold text-subtle">
              Account Metadata
            </h3>
            <div className="rounded-2xl border border-line bg-surface/50 divide-y divide-line">
              <div className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="flex items-center gap-2 text-subtle">
                  <Fingerprint className="h-3.5 w-3.5" />
                  User ID
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(user.id, "id")}
                  className="inline-flex items-center gap-1.5 font-mono text-heading hover:text-brand cursor-pointer"
                >
                  <span className="truncate max-w-44">{user.id}</span>
                  {copiedField === "id" ? (
                    <Check className="h-3 w-3 text-success" />
                  ) : (
                    <Copy className="h-3 w-3 text-subtle" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="flex items-center gap-2 text-subtle">
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </span>
                <button
                  type="button"
                  onClick={() => copyToClipboard(user.email, "email")}
                  className="inline-flex items-center gap-1.5 text-heading hover:text-brand cursor-pointer"
                >
                  <span className="truncate max-w-48">{user.email}</span>
                  {copiedField === "email" ? (
                    <Check className="h-3 w-3 text-success" />
                  ) : (
                    <Copy className="h-3 w-3 text-subtle" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="flex items-center gap-2 text-subtle">
                  <Phone className="h-3.5 w-3.5" />
                  Phone
                </span>
                <span className="text-heading">
                  {user.phone || "Not provided"}
                </span>
              </div>

              <div className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="flex items-center gap-2 text-subtle">
                  <Calendar className="h-3.5 w-3.5" />
                  Joined
                </span>
                <span className="text-heading tabular-nums">
                  {formatDate(user.createdAt)}
                </span>
              </div>

              <div className="flex items-center justify-between px-4 py-3 text-xs">
                <span className="flex items-center gap-2 text-subtle">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Last Updated
                </span>
                <span className="text-heading tabular-nums">
                  {formatDateTime(user.updatedAt)}
                </span>
              </div>
            </div>
          </div>

          {!isCurrentUser && (
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-subtle">
                Role & Access Controls
              </h3>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  variant={isAdmin ? "default" : "outline"}
                  size="sm"
                  disabled={isProcessing || isAdmin}
                  onClick={() => onUpdateRole?.(user.id, "admin")}
                  className={
                    isAdmin
                      ? "bg-brand text-white text-xs rounded-xl"
                      : "border-line text-xs rounded-xl cursor-pointer"
                  }
                >
                  Admin
                </Button>
                <Button
                  variant={isModerator ? "default" : "outline"}
                  size="sm"
                  disabled={isProcessing || isModerator}
                  onClick={() => onUpdateRole?.(user.id, "moderator")}
                  className={
                    isModerator
                      ? "bg-brand text-white text-xs rounded-xl"
                      : "border-line text-xs rounded-xl cursor-pointer"
                  }
                >
                  Moderator
                </Button>
                <Button
                  variant={isPending ? "default" : "outline"}
                  size="sm"
                  disabled={isProcessing || isPending}
                  onClick={() => onUpdateRole?.(user.id, "user")}
                  className={
                    isPending
                      ? "bg-heading text-white text-xs rounded-xl"
                      : "border-line text-xs rounded-xl cursor-pointer"
                  }
                >
                  User
                </Button>
              </div>
            </div>
          )}
        </div>

        {!isCurrentUser && (
          <div className="p-4 border-t border-line bg-surface/60 flex items-center justify-between gap-3">
            {isBanned ? (
              <Button
                variant="outline"
                size="sm"
                disabled={isProcessing}
                onClick={() => onUnbanUser?.(user.id, user.name)}
                className="flex-1 rounded-xl border-success/30 text-success hover:bg-success/10 text-xs cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
                Unban Account
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                disabled={isProcessing}
                onClick={() => onOpenBanModal?.(user)}
                className="flex-1 rounded-xl border-amber-300 text-amber-700 hover:bg-amber-50 text-xs cursor-pointer"
              >
                <Ban className="h-3.5 w-3.5 mr-1.5" />
                Ban Account
              </Button>
            )}

            <Button
              variant="outline"
              size="sm"
              disabled={isProcessing}
              onClick={() => onOpenDeleteModal?.(user)}
              className="rounded-xl border-danger/30 text-danger hover:bg-danger/10 text-xs cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5 mr-1.5" />
              Delete
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
