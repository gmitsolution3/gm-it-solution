"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import React from "react";
import type { ManagedUser } from "./UserManagementSystem";

interface BanUserModalProps {
  user: ManagedUser | null;
  banReason: string;
  setBanReason: (reason: string) => void;
  banDays: number | "permanent";
  setBanDays: (days: number | "permanent") => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
  isProcessing: boolean;
}

export default function BanUserModal({
  user,
  banReason,
  setBanReason,
  banDays,
  setBanDays,
  onClose,
  onSubmit,
  isProcessing,
}: BanUserModalProps) {
  if (!user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <Card className="w-full max-w-md rounded-2xl border border-line bg-surface-card p-6 shadow-xl">
        <h3 className="font-heading text-lg font-bold text-heading">
          Suspend {user.name}
        </h3>
        <p className="text-xs text-subtle mt-1">
          Active sessions will be revoked immediately.
        </p>
        <form onSubmit={onSubmit} className="mt-4 space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Reason</Label>
            <Input
              value={banReason}
              onChange={(e) => setBanReason(e.target.value)}
              placeholder="Suspended by administrator"
              className="rounded-xl border-line bg-surface"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs font-medium">Duration</Label>
            <Select
              value={String(banDays)}
              onValueChange={(v) =>
                setBanDays(v === "permanent" ? "permanent" : Number(v))
              }
            >
              <SelectTrigger className="rounded-xl border-line bg-surface">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">7 Days</SelectItem>
                <SelectItem value="30">30 Days</SelectItem>
                <SelectItem value="permanent">Permanent</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={isProcessing}
              className="rounded-xl border-line cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isProcessing}
              className="rounded-xl bg-danger hover:bg-danger/90 text-white cursor-pointer"
            >
              {isProcessing && (
                <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
              )}
              Confirm Ban
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
