"use client";

import { ArrowLeft, CheckCircle2, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

interface AuthShellProps {
  headingId: string;
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
  securityTitle: string;
  securityDescription: string;
  highlights: string[];
  children: ReactNode;
}

export function AuthShell({
  headingId,
  eyebrow,
  titlePrefix,
  titleHighlight,
  description,
  securityTitle,
  securityDescription,
  highlights,
  children,
}: AuthShellProps) {
  return (
    <section
      aria-labelledby={headingId}
      className="relative flex min-h-screen items-center overflow-hidden bg-surface px-3 py-6 sm:px-6 sm:py-10 lg:py-12"
    >
      {/* Subtle Studio Grid Backdrop */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_35%,#000_25%,transparent_85%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto grid w-full max-w-2xl min-w-0 overflow-hidden rounded-[22px] border border-line bg-surface-card shadow-[0_24px_70px_-28px_rgba(38,49,70,0.18)] sm:rounded-[28px] lg:max-w-5xl lg:grid-cols-[0.88fr_1.12fr]"
      >
        {/* Left Studio Brand Panel */}
        <aside className="relative order-2 flex min-w-0 flex-col justify-between overflow-hidden border-t border-line bg-card-2/75 p-4 sm:p-8 lg:order-1 lg:border-t-0 lg:border-r lg:p-10">
          <div className="relative z-10">
            <Link
              href="/"
              className="mb-8 hidden items-center gap-2.5 lg:inline-flex"
              aria-label="GM IT Solution home"
            >
              <Image
                src="/logo.png"
                alt="GM IT Solution"
                width={120}
                height={44}
                className="h-9 w-auto object-contain"
                priority
              />
            </Link>

            <span className="mb-3 inline-flex items-center gap-2 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              {eyebrow}
            </span>

            <h1
              id={headingId}
              className="m-0 font-heading text-2xl font-bold leading-[1.15] tracking-[-0.025em] text-heading sm:text-[1.9rem]"
            >
              {titlePrefix}{" "}
              <span className="font-serif font-semibold italic text-hl-text">
                {titleHighlight}
              </span>
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-body">
              {description}
            </p>

            {/* Security Callout Card */}
            <div className="mt-7 rounded-[20px] border border-line bg-surface-card p-4 shadow-xs sm:p-5">
              <div className="flex items-start gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-[12px] border border-brand/20 bg-brand/[0.08] text-brand">
                  <ShieldCheck className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <h2 className="m-0 font-heading text-sm font-bold text-heading">
                    {securityTitle}
                  </h2>
                  <p className="m-0 mt-1 text-xs leading-relaxed text-subtle">
                    {securityDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* Studio Highlights */}
            <ul className="mt-6 space-y-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-xs font-medium text-body"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative z-10 mt-8 hidden border-t border-line pt-6 lg:block">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-heading transition-colors hover:text-brand"
            >
              <ArrowLeft className="h-4 w-4 text-brand" />
              Back to Home
            </Link>
          </div>
        </aside>

        {/* Right Form Area */}
        <div className="order-1 min-w-0 p-4 sm:p-8 lg:order-2 lg:p-10">
          {/* Mobile & Tablet Top Brand & Back Bar */}
          <div className="mb-5 flex items-center justify-between border-b border-line pb-4 sm:mb-6 lg:hidden">
            <Link href="/" aria-label="GM IT Solution home">
              <Image
                src="/logo.png"
                alt="GM IT Solution"
                width={100}
                height={36}
                className="h-8 w-auto object-contain"
                priority
              />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-body hover:text-brand"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Home
            </Link>
          </div>

          {children}
        </div>
      </motion.div>
    </section>
  );
}
