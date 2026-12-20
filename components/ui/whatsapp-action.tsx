"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { notify } from "@/utils";
import { Copy, ExternalLink, MessageCircle } from "lucide-react";
import React from "react";

interface WhatsAppActionProps {
  number: string;
  label?: string;
  className?: string;
  iconOnly?: boolean;
  align?: "start" | "center" | "end";
}

export function WhatsAppAction({
  number,
  label,
  className,
  iconOnly = false,
  align = "end",
}: WhatsAppActionProps) {
  const cleanDigits = number.replace(/[^\d]/g, "");
  const waUrl = `https://wa.me/${cleanDigits}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(number);
      notify.success(`Copied ${number}`);
    } catch {
      notify.error("Failed to copy number");
    }
  };

  const handleOpen = () => {
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          title={`WhatsApp: ${number}`}
          aria-label={`WhatsApp ${number}`}
          className={
            className ||
            "inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2 py-1 text-[11px] text-emerald-600 dark:text-emerald-400 hover:border-emerald-500/40 cursor-pointer"
          }
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" />
          {!iconOnly && <span>{label || "WhatsApp"}</span>}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={align}
        className="w-48"
        onClick={(e) => e.stopPropagation()}
      >
        <DropdownMenuItem onClick={handleCopy} className="cursor-pointer">
          <Copy className="h-3.5 w-3.5 mr-2" />
          Copy Number
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleOpen} className="cursor-pointer">
          <ExternalLink className="h-3.5 w-3.5 mr-2" />
          Open WhatsApp
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
