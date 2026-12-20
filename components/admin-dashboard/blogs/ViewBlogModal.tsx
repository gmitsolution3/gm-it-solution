// components/admin-dashboard/modals/ViewBlogModal.tsx
"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  User,
  Clock,
  ImageIcon,
  CalendarDays,
} from "lucide-react";
import { formatDate } from "@/utils";
import { IBlog } from "@/types";
import Image from "next/image";

interface ViewBlogModalProps {
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  selectedBlog: IBlog | null;
}

export default function ViewBlogModal({
  isModalOpen,
  setIsModalOpen,
  selectedBlog,
}: ViewBlogModalProps) {
  if (!selectedBlog) return null;

  return (
    <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
      <DialogContent className="!max-w-3xl max-h-[90vh] overflow-y-auto overflow-x-hidden">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Blog Post Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 min-w-0">
          {/* Featured Image */}
          {selectedBlog.image && (
            <div>
              <h3 className="text-sm font-medium text-muted-foreground mb-2 flex items-center gap-2">
                <ImageIcon className="h-4 w-4" />
                Featured Image
              </h3>
              <div className="rounded-lg overflow-hidden border bg-muted h-64 relative">
                <Image
                  src={selectedBlog.image}
                  alt={selectedBlog.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}

          {/* Title */}
          <div>
            <h2 className="text-xl font-bold leading-tight break-words [overflow-wrap:anywhere]">
              {selectedBlog.title}
            </h2>
          </div>

          {/* Meta Information */}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <User className="h-4 w-4" />
              <span>By {selectedBlog.author}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{selectedBlog.readTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>Published: {formatDate(selectedBlog.date)}</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {selectedBlog.category}
            </Badge>
          </div>

          {/* Excerpt */}
          <div className="min-w-0">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              Excerpt
            </h3>
            <p className="text-base leading-relaxed italic text-muted-foreground break-words [overflow-wrap:anywhere]">
              {selectedBlog.excerpt}
            </p>
          </div>

          {/* Full Content */}
          <div className="min-w-0">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">
              Content
            </h3>
            <div className="rounded-lg border bg-muted/30 p-4 overflow-hidden min-w-0">
              <div
                className="text-sm text-muted-foreground prose prose-sm max-w-none break-words [overflow-wrap:anywhere]"
                dangerouslySetInnerHTML={{ __html: selectedBlog.content }}
              />
            </div>
          </div>

          {/* Metadata */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div>
              <p className="text-xs text-muted-foreground">Created</p>
              <p className="text-sm font-medium flex items-center mt-1">
                <CalendarDays className="h-3 w-3 mr-1 text-muted-foreground" />
                {formatDate(selectedBlog.createdAt)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Last Updated
              </p>
              <p className="text-sm font-medium flex items-center mt-1">
                <CalendarDays className="h-3 w-3 mr-1 text-muted-foreground" />
                {formatDate(selectedBlog.updatedAt)}
              </p>
            </div>
            <div className="col-span-2">
              <p className="text-xs text-muted-foreground">ID</p>
              <p className="text-xs font-mono mt-1 break-all">
                {selectedBlog._id}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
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