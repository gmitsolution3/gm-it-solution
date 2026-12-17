import React from "react";
import {
  Briefcase,
  FileText,
  FolderKanban,
  LayoutDashboard,
  LucideIcon,
  MessageSquareQuote,
  Settings,
  User as UserIcon,
  UserCog,
  Users,
} from "lucide-react";

export type UserRole = "admin" | "moderator" | "user" | string;

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon | React.ComponentType<{ className?: string }>;
  roles?: string[];
  exact?: boolean;
}

export interface NavSection {
  title: string;
  roles?: string[];
  items: NavItem[];
}

export const MASTER_NAVIGATION: NavSection[] = [
  {
    title: "Main Workspace",
    items: [
      {
        title: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
        roles: ["admin", "moderator", "user"],
        exact: true,
      },
    ],
  },
  {
    title: "Content & Studio",
    roles: ["admin", "moderator"],
    items: [
      {
        title: "Portfolios",
        href: "/dashboard/portfolios",
        icon: FolderKanban,
        roles: ["admin", "moderator"],
      },
      {
        title: "Blogs",
        href: "/dashboard/blogs",
        icon: FileText,
        roles: ["admin", "moderator"],
      },
      {
        title: "Team Members",
        href: "/dashboard/team-members",
        icon: Users,
        roles: ["admin", "moderator"],
      },
      {
        title: "Leadership Messages",
        href: "/dashboard/leadership-messages",
        icon: MessageSquareQuote,
        roles: ["admin", "moderator"],
      },
      {
        title: "Job Postings",
        href: "/dashboard/job-postings",
        icon: Briefcase,
        roles: ["admin", "moderator"],
      },
    ],
  },
  {
    title: "Administration",
    roles: ["admin"],
    items: [
      {
        title: "User Directory",
        href: "/dashboard/users",
        icon: UserCog,
        roles: ["admin"],
      },
    ],
  },
  {
    title: "Account",
    items: [
      {
        title: "My Profile",
        href: "/dashboard/profile",
        icon: UserIcon,
        roles: ["admin", "moderator", "user"],
      },
      {
        title: "Settings",
        href: "/dashboard/settings",
        icon: Settings,
        roles: ["admin"],
      },
    ],
  },
];

export function getNavSectionsForRole(role: string = "user"): NavSection[] {
  const norm = role.toLowerCase();

  if (norm === "admin") {
    return MASTER_NAVIGATION;
  }

  return MASTER_NAVIGATION.map((section) => {
    if (
      section.roles &&
      !section.roles.map((r) => r.toLowerCase()).includes(norm)
    ) {
      return null;
    }

    const permittedItems = section.items.filter((item) => {
      if (!item.roles || item.roles.length === 0) return true;
      return item.roles.map((r) => r.toLowerCase()).includes(norm);
    });

    if (permittedItems.length === 0) return null;

    return {
      ...section,
      items: permittedItems,
    };
  }).filter((section): section is NavSection => section !== null);
}
