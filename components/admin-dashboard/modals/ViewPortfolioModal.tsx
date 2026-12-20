// components/admin-dashboard/modals/ViewPortfolioModal.tsx
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Globe, ExternalLink, Star } from "lucide-react";
import { formatDate } from "@/utils";
import { IPortfolioItem } from "@/types";
import Image from "next/image";

interface ViewPortfolioModalProps {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  selectedPortfolio: IPortfolioItem | null;
}

export default function ViewPortfolioModal({
  isModalOpen,
  setIsModalOpen,
  selectedPortfolio,
}: ViewPortfolioModalProps) {
  if (!selectedPortfolio) return null;

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogContent className="!max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold pr-6">
            {selectedPortfolio.title}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Image */}
          {selectedPortfolio.image && (
            <div className="group/preview relative h-[320px] overflow-hidden rounded-xl border border-line bg-surface">
              <Image
                src={selectedPortfolio.image}
                alt={selectedPortfolio.title}
                fill
                className="object-cover object-top transition-[object-position] duration-[3500ms] ease-linear group-hover/preview:object-bottom"
              />
              <span className="pointer-events-none absolute right-3 bottom-3 rounded-full border border-line bg-surface-card/90 px-2.5 py-1 text-[11px] font-medium text-heading opacity-90 shadow-xs backdrop-blur-sm transition-opacity duration-300 group-hover/preview:opacity-0">
                Hover to scroll preview
              </span>
            </div>
          )}

          {/* Category & Featured Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="capitalize text-xs px-3 py-1 bg-brand text-white">
              {selectedPortfolio.category}
            </Badge>
            {selectedPortfolio.featured && (
              <Badge className="bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30 text-xs px-3 py-1 gap-1">
                <Star className="h-3 w-3 fill-current" />
                Featured
              </Badge>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              Description
            </h3>
            <p className="text-base leading-relaxed break-words">
              {selectedPortfolio.description}
            </p>
          </div>

          {/* URL - Fixed wrapping */}
          <div>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              Project URL
            </h3>
            <div className="rounded-xl border border-line bg-surface p-3 break-all">
              <a
                href={selectedPortfolio.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center text-hl-text hover:underline group"
              >
                <Globe className="h-4 w-4 mr-2 flex-shrink-0" />
                <span className="break-all">
                  {selectedPortfolio.url}
                </span>
                <ExternalLink className="h-3 w-3 ml-1 opacity-60 group-hover:opacity-100 flex-shrink-0" />
              </a>
            </div>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <p className="text-xs text-muted-foreground">Created</p>
              <p className="text-sm font-medium flex items-center mt-1">
                <Calendar className="h-3 w-3 mr-1 text-muted-foreground flex-shrink-0" />
                <span className="truncate">{formatDate(selectedPortfolio.createdAt)}</span>
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Last Updated
              </p>
              <p className="text-sm font-medium flex items-center mt-1">
                <Calendar className="h-3 w-3 mr-1 text-muted-foreground flex-shrink-0" />
                <span className="truncate">{formatDate(selectedPortfolio.updatedAt)}</span>
              </p>
            </div>
            <div className="col-span-2">
              <p className="text-xs text-muted-foreground">ID</p>
              <p className="text-xs font-mono mt-1 break-all">
                {selectedPortfolio._id}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4 py-2">
            <Button
              variant="outline"
              className="rounded-xl border-line cursor-pointer"
              onClick={() => setIsModalOpen(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}