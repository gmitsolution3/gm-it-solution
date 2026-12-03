"use client";

import {
  ArrowRight,
  CheckCircle2,
  Layers,
  MessageSquare,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";

const principles = [
  {
    num: "01",
    icon: Zap,
    title: "Senior-Only Execution",
    tagline: "Seasoned architects & designers from day one",
    summary:
      "Your product is engineered directly by experienced leads—never handed off to junior teams after kickoff.",
    metric: "100%",
    metricLabel: "Senior-led project delivery",
    commitments: [
      "Direct senior engineer architecture & code reviews",
      "Zero handoffs to outsourced or junior pools",
      "Consistent technical leadership through launch",
    ],
  },
  {
    num: "02",
    icon: Layers,
    title: "Transparent Weekly Demos",
    tagline: "Real staging builds every single Friday",
    summary:
      "Every week you test working software in a live staging environment with clear milestone progress and zero guesswork.",
    metric: "Weekly",
    metricLabel: "Live staging walkthroughs",
    commitments: [
      "Live clickable staging URLs from week one",
      "Clear sprint scope & milestone checkpoints",
      "Async Loom walkthroughs for every release",
    ],
  },
  {
    num: "03",
    icon: ShieldCheck,
    title: "Built for Long-Term Scale",
    tagline: "Maintainable codebases & modular systems",
    summary:
      "Clean TypeScript architecture, reusable design tokens, and automated QA ensure your team can scale what we ship for years.",
    metric: "99.9%",
    metricLabel: "Production reliability target",
    commitments: [
      "Strict TypeScript & clean component architecture",
      "Performance, SEO & accessibility baked in",
      "Full documentation & seamless team handoff",
    ],
  },
  {
    num: "04",
    icon: MessageSquare,
    title: "Direct Partner Communication",
    tagline: "Straight access to the builders",
    summary:
      "No account-manager telephone games. You collaborate directly with the engineers and designers shipping your product.",
    metric: "< 2h",
    metricLabel: "Average partner response time",
    commitments: [
      "Shared Slack / WhatsApp channel with your leads",
      "Honest technical trade-offs & timeline estimates",
      "Proactive post-launch monitoring & support",
    ],
  },
];

export function AboutValuesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = principles[activeIndex];

  return (
    <section className="relative bg-surface py-[clamp(64px,8vw,104px)]">
      <Container>
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mb-3 inline-flex items-center text-[0.75rem] font-bold uppercase tracking-[0.14em] text-brand">
              How We Work
            </span>
            <h2 className="m-0 font-heading text-[clamp(1.9rem,3.4vw,2.9rem)] font-bold leading-[1.14] tracking-[-0.025em] text-heading">
              Principles behind every{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                launch
              </span>
            </h2>
          </div>

          <p className="m-0 max-w-md text-sm leading-relaxed text-body">
            Select any principle to inspect how our studio delivers consistent
            quality on every engagement.
          </p>
        </div>

        <div className="grid min-w-0 items-stretch gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Interactive Selector List (fixed-height rows, zero jump) */}
          <div className="flex min-w-0 flex-col justify-between gap-3 lg:col-span-5">
            {principles.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`group relative flex flex-1 cursor-pointer items-center justify-between gap-3 overflow-hidden rounded-[18px] border p-4 text-left transition-all duration-200 sm:gap-4 sm:rounded-[20px] sm:p-5 ${
                    isActive
                      ? "border-brand/35 bg-surface-card shadow-[0_14px_34px_-18px_rgba(8,111,179,0.22)]"
                      : "border-line bg-surface-card/65 hover:border-brand/20 hover:bg-surface-card"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activePrincipleBar"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 30,
                      }}
                      className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-brand"
                    />
                  )}

                  <div className="flex min-w-0 items-center gap-3.5 pl-1">
                    <span
                      className={`font-heading text-xs font-extrabold tracking-wider ${
                        isActive ? "text-brand" : "text-subtle"
                      }`}
                    >
                      {item.num}
                    </span>
                    <div className="min-w-0">
                      <h3 className="m-0 truncate font-heading text-base font-bold text-heading sm:text-[1.05rem]">
                        {item.title}
                      </h3>
                      <p className="m-0 mt-0.5 truncate text-xs text-subtle">
                        {item.tagline}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-200 ${
                      isActive
                        ? "bg-brand text-white shadow-xs"
                        : "bg-surface text-subtle group-hover:text-brand"
                    }`}
                  >
                    <item.icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Active Principle Detail Spotlight */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-[22px] border border-line bg-surface-card p-5 shadow-[0_18px_48px_-22px_rgba(11,25,44,0.14)] sm:rounded-[28px] sm:p-8 lg:p-10">
              <motion.div
                key={active.num}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-brand/20 bg-brand/[0.08] text-brand sm:size-11">
                      <active.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand">
                        Principle {active.num} / 04
                      </span>
                      <h3 className="m-0 font-heading text-lg font-bold text-heading sm:text-xl">
                        {active.title}
                      </h3>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="block font-heading text-2xl font-extrabold leading-none text-brand sm:text-3xl">
                      {active.metric}
                    </span>
                    <span className="mt-1 block text-[0.72rem] font-semibold text-subtle">
                      {active.metricLabel}
                    </span>
                  </div>
                </div>

                <p className="mb-6 text-[1.02rem] leading-[1.7] text-body">
                  {active.summary}
                </p>

                <div className="space-y-2.5">
                  {active.commitments.map((commitment) => (
                    <div
                      key={commitment}
                      className="flex items-center gap-3 rounded-xl border border-line/70 bg-surface/75 px-4 py-3 text-sm font-medium text-heading"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span>{commitment}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="mt-8 border-t border-line pt-6">
                <ActionButton
                  href="/contact"
                  icon={<ArrowRight className="h-4 w-4" />}
                  className="w-full justify-center sm:w-auto"
                >
                  Work With Us
                </ActionButton>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
