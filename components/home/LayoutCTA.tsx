"use client";

import { usePathname } from "next/navigation";

import CTA from "@/components/home/CTA";

const EXCLUDED_PREFIXES = [
  "/contact",
  "/career",
  "/privacy-policy",
  "/terms-and-condition",
];

export function LayoutCTA() {
  const pathname = usePathname();

  if (
    pathname &&
    EXCLUDED_PREFIXES.some((prefix) => pathname.startsWith(prefix))
  ) {
    return null;
  }

  return <CTA />;
}
