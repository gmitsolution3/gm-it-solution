"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import type { ManagedUser } from "./UserManagementSystem";

interface DeleteUserModalProps {
  user: ManagedUser | null;
  onClose: () => void;
  onConfirm: () => void;
  isProcessing: boolean;
}

export default function DeleteUserModal({
  user,
  onClose,
  onConfirm,
  isProcessing,
}: DeleteUserModalProps) {
  if (!user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <Card className="w-full max-w-md rounded-2xl border border-line bg-surface-card p-6 shadow-xl">
        <h3 className="font-heading text-lg font-bold text-heading">
          Delete {user.name}?
        </h3>
        <p className="text-xs text-body mt-2">
          This permanently removes the user account, sessions, and linked
          authentication credentials. This action cannot be undone.
        </p>
        <div className="flex justify-end gap-2 mt-6">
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
            type="button"
            disabled={isProcessing}
            onClick={onConfirm}
            className="rounded-xl bg-danger hover:bg-danger/90 text-white cursor-pointer"
          >
            {isProcessing && (
              <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
            )}
            Delete User
          </Button>
        </div>
      </Card>
    </div>
  );
}
