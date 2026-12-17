import Image from "next/image";
import Link from "next/link";
import React from "react";

interface SidebarHeaderProps {
  isCollapsed?: boolean;
}

export function SidebarHeader({ isCollapsed = false }: SidebarHeaderProps) {
  if (isCollapsed) {
    return (
      <Link
        href="/"
        className="flex h-18 items-center justify-center border-b border-line px-2 py-4 shrink-0"
        title="GM IT Solution"
      >
        <Image
          src="/logo.png"
          alt="GM IT Solution"
          width={40}
          height={40}
          className="h-9 w-9 rounded-xl object-contain dark:brightness-0 dark:invert"
          priority
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className="flex h-18 items-center gap-3 border-b border-line px-5 py-4 shrink-0 overflow-hidden transition-colors hover:bg-surface/60"
    >
      <Image
        src="/logo.png"
        alt="GM IT Solution"
        width={120}
        height={40}
        className="h-9 w-auto object-contain shrink-0 dark:brightness-0 dark:invert"
        priority
      />
      <div className="min-w-0">
        <div className="flex items-center gap-1.5 truncate">
          <span className="text-sm font-bold tracking-tight text-heading">
            GM IT
          </span>
          <span className="text-xs font-semibold text-brand truncate">
            Admin
          </span>
        </div>
        <p className="text-[11px] text-subtle truncate">
          Engineering Studio CMS
        </p>
      </div>
    </Link>
  );
}
