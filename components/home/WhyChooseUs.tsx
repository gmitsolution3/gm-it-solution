"use client";

import {
  ArrowRight,
  Clock,
  Code2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

import { Container } from "@/components/Container";

const bottleneckPositions = [
  "left-[6.25%]",
  "left-[31.9%]",
  "left-[80.6%]",
  "left-[92%]",
];

const comparisonCards = [
  {
    icon: Clock,
    label: "Response time",
    before: "2–5 days",
    after: "<2 hrs",
    description:
      "Direct Slack & WhatsApp access to the engineers building your product.",
    dark: false,
  },
  {
    icon: Zap,
    label: "MVP launch",
    before: "6 mos",
    after: "4–6 wks",
    description:
      "Focused weekly sprints that put real software in users' hands fast.",
    dark: false,
  },
  {
    icon: Code2,
    label: "Codebase",
    before: "Templates",
    after: "Custom",
    description:
      "Clean TypeScript, Next.js, and scalable APIs you fully own.",
    dark: false,
  },
  {
    icon: ShieldCheck,
    label: "Missed deadlines",
    before: "Often",
    after: "0",
    description:
      "100+ projects delivered across 50+ businesses with 99.9% reliability.",
    dark: true,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="relative py-[clamp(72px,8vw,112px)]"
      id="compare"
    >
      <Container>
        <div className="mb-12 grid grid-cols-[1.2fr_1fr] items-end gap-8 max-[991.98px]:grid-cols-1 max-[991.98px]:gap-4">
          <div>
            <span className="mb-[22px] inline-flex items-center text-[0.78rem] font-bold uppercase tracking-[0.14em] text-[var(--primary)]">
              Typical Agencies vs. GM IT Solution
            </span>
            <h2 className="m-0 font-[family-name:var(--heading-font)] text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--heading)]">
              Why teams switch to{" "}
              <span className="text-[var(--hl-text)]">
                GM IT Solution
              </span>
            </h2>
          </div>
          <p className="m-0 ml-auto max-w-[440px] text-[1.08rem] max-[991.98px]:ml-0">
            Skip the agency guesswork, junior handoffs, and missed
            deadlines. Work with senior engineers who ship on
            schedule.
          </p>
        </div>

        {/* Cadence comparison card */}
        <div className="rounded-[28px] border border-[var(--line)] bg-[var(--surface)] p-[clamp(24px,3vw,40px)]">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h3 className="m-0 font-[family-name:var(--heading-font)] text-[1.25rem] font-bold leading-[1.3] tracking-[-0.02em] text-[var(--heading)]">
              Project delivery cadence, week by week
            </h3>
            <div
              className="flex gap-[18px] text-[0.8rem] font-semibold text-[var(--text)]"
              aria-hidden="true"
            >
              <span className="inline-flex items-center gap-2">
                <i className="h-2 w-4 rounded-[4px] bg-[var(--primary)]" />
                Active shipping
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="size-2.5 rounded-full bg-[var(--danger)]" />
                Agency bottleneck
              </span>
            </div>
          </div>

          {/* Typical agency row */}
          <div className="grid grid-cols-[200px_1fr_70px] items-center gap-5 py-3.5 max-[991.98px]:grid-cols-[1fr_auto] max-[991.98px]:gap-3">
            <span className="flex items-center gap-2.5 font-bold text-[var(--heading)]">
              <span
                className="grid size-10 shrink-0 place-items-center rounded-full bg-[#fed7aa] text-[0.75rem] font-bold text-[#9a3412]"
                aria-hidden="true"
              >
                TA
              </span>
              Typical agency
            </span>
            <div className="relative h-[46px] overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--card)] bg-[repeating-linear-gradient(90deg,transparent_0_calc(100%/24-1px),var(--line)_calc(100%/24-1px)_calc(100%/24))] max-[991.98px]:col-span-full max-[991.98px]:row-start-2">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.9,
                  delay: 0.15,
                  ease: [0.22, 0.61, 0.36, 1],
                }}
                className="absolute inset-y-1.5 left-[37.5%] w-[16.67%] origin-left rounded-[8px] bg-[var(--primary)] opacity-45"
              />
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 0.9,
                  delay: 0.35,
                  ease: [0.22, 0.61, 0.36, 1],
                }}
                className="absolute inset-y-1.5 left-[58.33%] w-[12.5%] origin-left rounded-[8px] bg-[var(--primary)] opacity-45"
              />
              {bottleneckPositions.map((pos, idx) => (
                <motion.span
                  key={pos}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.2 + idx * 0.12,
                  }}
                  className={`absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-[var(--card)] bg-[var(--danger)] shadow-[0_0_0_1px_var(--danger)] ${pos}`}
                />
              ))}
            </div>
            <b className="text-right text-[1.4rem] font-extrabold tracking-[-0.03em] text-[var(--heading)]">
              Delayed
            </b>
          </div>

          {/* GM IT Solution row */}
          <div className="grid grid-cols-[200px_1fr_70px] items-center gap-5 border-t border-dashed border-[var(--line-strong)] py-3.5 max-[991.98px]:grid-cols-[1fr_auto] max-[991.98px]:gap-3">
            <span className="flex items-center">
              <Image
                src="/logo.png"
                alt="GM IT Solution"
                width={116}
                height={34}
                className="h-8 w-auto object-contain"
              />
            </span>
            <div className="relative h-[46px] overflow-hidden rounded-[12px] border border-[var(--line)] bg-[var(--card)] bg-[repeating-linear-gradient(90deg,transparent_0_calc(100%/24-1px),var(--line)_calc(100%/24-1px)_calc(100%/24))] max-[991.98px]:col-span-full max-[991.98px]:row-start-2">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: false, amount: 0.3 }}
                transition={{
                  duration: 1.15,
                  delay: 0.15,
                  ease: [0.22, 0.61, 0.36, 1],
                }}
                className="absolute inset-y-1.5 right-1.5 left-1.5 flex origin-left items-center justify-center overflow-hidden rounded-[8px] bg-[linear-gradient(135deg,rgba(8,111,179,0.72),rgba(34,158,218,0.72))] text-[0.8rem] font-bold text-white"
              >
                <span className="whitespace-nowrap px-2">
                  Weekly Sprints · On-Time Delivery
                </span>
              </motion.span>
            </div>
            <b className="text-right text-[1.4rem] font-extrabold tracking-[-0.03em] text-[var(--hl-text)]">
              On time
            </b>
          </div>

          <div
            className="mt-1 mr-[90px] ml-[220px] flex justify-between text-[0.72rem] font-semibold text-[var(--muted)] max-[991.98px]:mx-0"
            aria-hidden="true"
          >
            <span>Week 1</span>
            <span>Week 2</span>
            <span>Week 4</span>
            <span>Week 6</span>
            <span>Launch</span>
          </div>
        </div>

        {/* Comparison metric cards */}
        <div className="mt-4 grid grid-cols-4 gap-4 max-[1199.98px]:grid-cols-2 max-md:grid-cols-1">
          {comparisonCards.map((card) => (
            <article
              key={card.label}
              className={`group rounded-[var(--radius-lg)] border p-6 transition-all duration-300 ease-[var(--ease)] hover:-translate-y-1.5 ${
                card.dark
                  ? "border-transparent bg-[var(--primary)] text-white/75 hover:brightness-105 hover:shadow-[0_18px_40px_-16px_rgba(8,111,179,0.5)]"
                  : "border-[var(--line)] bg-[var(--card)] hover:border-[var(--primary)]/40 hover:shadow-[0_18px_40px_-16px_rgba(8,111,179,0.22)]"
              }`}
            >
              <span
                className={`inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.08em] ${
                  card.dark ? "text-white/60" : "text-[var(--muted)]"
                }`}
              >
                <card.icon
                  className={`h-4 w-4 transition-transform duration-300 ease-[var(--ease)] group-hover:scale-110 ${
                    card.dark
                      ? "text-[var(--hl)]"
                      : "text-[var(--hl-text)]"
                  }`}
                  aria-hidden="true"
                />
                {card.label}
              </span>
              <div className="mt-[18px] mb-2.5 flex flex-wrap items-center gap-2.5">
                <s
                  className={`font-semibold decoration-[var(--danger)] ${
                    card.dark
                      ? "text-white/55"
                      : "text-[var(--muted)]"
                  }`}
                >
                  {card.before}
                </s>
                <ArrowRight
                  className={`h-4 w-4 transition-transform duration-300 ease-[var(--ease)] group-hover:translate-x-1 ${
                    card.dark
                      ? "text-white/55"
                      : "text-[var(--muted)]"
                  }`}
                  aria-hidden="true"
                />
                <b
                  className={`text-[2.4rem] font-extrabold leading-none tracking-[-0.05em] ${
                    card.dark ? "text-white" : "text-[var(--heading)]"
                  }`}
                >
                  {card.after}
                </b>
              </div>
              <p className="m-0 text-[0.9rem]">{card.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
