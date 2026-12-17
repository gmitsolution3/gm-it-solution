"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import type { NavSection } from "./sidebar.config";

interface SidebarNavProps {
  sections: NavSection[];
  onCloseMobile?: () => void;
  isCollapsed?: boolean;
}

export function SidebarNav({
  sections,
  onCloseMobile,
  isCollapsed = false,
}: SidebarNavProps) {
  const pathname = usePathname();

  const isItemActive = (href: string, exact?: boolean) => {
    if (exact || href === "/dashboard") {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  if (isCollapsed) {
    return (
      <div className="mt-4 px-2 space-y-4">
        {sections.map((section, idx) => (
          <div key={section.title} className="space-y-1">
            {idx > 0 && <div className="my-2 border-t border-line mx-1" />}
            <nav className="space-y-1 flex flex-col items-center">
              {section.items.map((item) => {
                const Icon = item.icon;
                const active = isItemActive(item.href, item.exact);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onCloseMobile}
                    title={item.title}
                    className={cn(
                      "group flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 cursor-pointer",
                      active
                        ? "bg-brand text-white shadow-xs"
                        : "text-body hover:bg-card-2 hover:text-heading",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5 transition-colors shrink-0",
                        active
                          ? "text-white"
                          : "text-subtle group-hover:text-brand",
                      )}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="mt-5 px-3 space-y-6">
      {sections.map((section) => (
        <div key={section.title}>
          <div className="px-3 pb-2 text-xs font-medium text-subtle truncate">
            {section.title}
          </div>
          <nav className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              const active = isItemActive(item.href, item.exact);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onCloseMobile}
                  className={cn(
                    "group flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer overflow-hidden",
                    active
                      ? "bg-brand text-white shadow-xs"
                      : "text-body hover:bg-card-2 hover:text-heading",
                  )}
                >
                  <div className="flex items-center gap-3 truncate">
                    <Icon
                      className={cn(
                        "h-4 w-4 transition-colors shrink-0",
                        active
                          ? "text-white/90"
                          : "text-subtle group-hover:text-brand",
                      )}
                    />
                    <span className="truncate">{item.title}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      ))}
    </div>
  );
}
