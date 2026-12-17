"use client";

import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone, Shield } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/components/Container";

export interface LegalSectionItem {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalPageShellProps {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  lastUpdated: string;
  summary: string;
  companionLabel: string;
  companionHref: string;
  sections: LegalSectionItem[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function LegalPageShell({
  eyebrow,
  titlePrefix,
  titleHighlight,
  lastUpdated,
  summary,
  companionLabel,
  companionHref,
  sections,
}: LegalPageShellProps) {
  return (
    <div className="bg-surface text-heading">
      {/* Studio Hero */}
      <section className="relative overflow-hidden border-b border-line pt-28 pb-14 sm:pt-36 sm:pb-18">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_35%,#000_25%,transparent_85%)]"
        />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-brand sm:text-xs">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              {eyebrow}
            </div>

            <h1 className="mt-5 font-heading text-[clamp(2rem,4.4vw,3.6rem)] font-bold leading-[1.1] tracking-[-0.03em] text-heading">
              {titlePrefix}{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                {titleHighlight}
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-body sm:text-base">
              {summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs font-semibold">
              <span className="rounded-full border border-line bg-surface-card px-3.5 py-1.5 text-subtle">
                Last Updated: <strong className="text-heading">{lastUpdated}</strong>
              </span>
              <Link
                href={companionHref}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-card px-3.5 py-1.5 text-brand transition-colors hover:border-brand/40 hover:text-heading"
              >
                {companionLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <Container>
          {/* Mobile & Tablet Horizontal Quick-Jump Rail */}
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden">
            {sections.map((section, idx) => (
              <a
                key={`mobile-toc-${section.id}`}
                href={`#${section.id}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading transition-colors hover:border-brand/40 hover:text-brand"
              >
                <span className="font-mono text-[11px] font-bold text-brand">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="whitespace-nowrap">{section.title}</span>
              </a>
            ))}
          </div>

          <div className="grid min-w-0 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Desktop Sticky Table of Contents */}
            <aside className="hidden min-w-0 lg:sticky lg:top-28 lg:col-span-4 lg:block">
              <div className="rounded-[24px] border border-line bg-surface p-6">
                <span className="mb-4 block text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
                  Contents
                </span>

                <nav aria-label="Document sections" className="space-y-1">
                  {sections.map((section, idx) => (
                    <a
                      key={`toc-${section.id}`}
                      href={`#${section.id}`}
                      className="group flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold text-body transition-colors hover:bg-surface-card hover:text-heading"
                    >
                      <span className="font-mono text-[11px] font-bold text-brand/80 group-hover:text-brand">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate">{section.title}</span>
                    </a>
                  ))}
                </nav>

                <div className="mt-6 border-t border-line pt-5">
                  <p className="m-0 text-xs leading-relaxed text-subtle">
                    Have a legal or compliance question for our team?
                  </p>
                  <Link
                    href="/contact"
                    className="mt-2.5 inline-flex items-center gap-1.5 font-heading text-xs font-bold text-brand transition-colors hover:text-heading"
                  >
                    Contact GM IT Solution
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </aside>

            {/* Right Legal Clauses */}
            <div className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-8">
              {sections.map((section, idx) => (
                <motion.section
                  key={section.id}
                  id={section.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.03, 0.15),
                    ease: EASE,
                  }}
                  className="scroll-mt-28 rounded-[20px] border border-line bg-surface-card p-5 shadow-[0_8px_28px_-20px_rgba(38,49,70,0.12)] sm:rounded-[24px] sm:p-7 lg:p-8"
                >
                  <div className="mb-3.5 flex items-center gap-3">
                    <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-lg border border-brand/20 bg-brand/[0.08] px-2 font-mono text-xs font-bold text-brand">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h2 className="m-0 font-heading text-lg font-bold tracking-[-0.015em] text-heading sm:text-xl">
                      {section.title}
                    </h2>
                  </div>

                  <div className="break-words text-sm leading-[1.78] text-body sm:text-[0.97rem]">
                    {section.content}
                  </div>
                </motion.section>
              ))}

              {/* Studio Contact Card */}
              <div className="rounded-[20px] border border-line bg-surface p-5 sm:rounded-[24px] sm:p-7 lg:p-8">
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand">
                  Contact Information
                </span>
                <h2 className="mt-1 font-heading text-lg font-bold text-heading sm:text-xl">
                  GM IT Solution
                </h2>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <a
                    href="mailto:gmitsolution.net@gmail.com"
                    className="flex items-center gap-3 rounded-xl border border-line bg-surface-card p-3.5 text-xs font-semibold text-heading transition-colors hover:border-brand/40 hover:text-brand sm:text-sm"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-brand" />
                    <span className="min-w-0 break-all">
                      gmitsolution.net@gmail.com
                    </span>
                  </a>

                  <div className="flex flex-col justify-center gap-1 rounded-xl border border-line bg-surface-card p-3.5 text-xs font-semibold text-heading sm:text-sm">
                    <a
                      href="tel:+8801898796506"
                      className="inline-flex items-center gap-2.5 transition-colors hover:text-brand"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-brand" />
                      <span>+880 1898-796506</span>
                    </a>
                    <a
                      href="tel:+8801898796507"
                      className="inline-flex items-center gap-2.5 pl-6.5 text-subtle transition-colors hover:text-brand"
                    >
                      <span>+880 1898-796507</span>
                    </a>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-line bg-surface-card p-3.5 text-xs font-medium text-body sm:col-span-2 sm:text-sm">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                    <span>
                      H-18, R-4/A, Block C/1, Sector-15, Uttara-1230
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
