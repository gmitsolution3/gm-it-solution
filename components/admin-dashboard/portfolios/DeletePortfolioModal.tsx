"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IPortfolioItem } from "@/types";
import { Loader2 } from "lucide-react";

interface DeletePortfolioModalProps {
  portfolio: IPortfolioItem | null;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

export default function DeletePortfolioModal({
  portfolio,
  onClose,
  onConfirm,
  isDeleting,
}: DeletePortfolioModalProps) {
  if (!portfolio) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4">
      <Card className="w-full max-w-md rounded-2xl border border-line bg-surface-card p-6 shadow-xl">
        <h3 className="font-heading text-lg font-bold text-heading">
          Delete &ldquo;{portfolio.title}&rdquo;?
        </h3>
        <p className="text-xs text-body mt-2">
          This permanently deletes the portfolio item. This action cannot be
          undone.
        </p>
        <div className="flex justify-end gap-2 mt-6">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isDeleting}
            className="rounded-xl border-line cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={isDeleting}
            onClick={onConfirm}
            className="rounded-xl bg-danger hover:bg-danger/90 text-white cursor-pointer"
          >
            {isDeleting && (
              <Loader2 className="h-3.5 w-3.5 mr-1.5 animate-spin" />
            )}
            Delete Item
          </Button>
        </div>
      </Card>
    </div>
  );
}
