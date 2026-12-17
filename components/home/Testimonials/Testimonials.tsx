"use client";

import {
  ArrowLeft,
  ArrowRight,
  MessageSquareQuote,
  Quote,
} from "lucide-react";
import { motion, type PanInfo } from "motion/react";
import { useCallback, useEffect, useState } from "react";

import { Container } from "@/components/Container";

const AUTO_ADVANCE_MS = 3000;
const MAX_VISIBLE_DOCK = 5;

const testimonials = [
  {
    id: 1,
    initials: "SJ",
    avatarBg: "bg-[#229eda]",
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    project: "Web Platform & CRO",
    impact: "+200% Leads in Q1",
    content:
      "GM IT Solution transformed our outdated website into a modern, high-converting platform. Our leads increased by 200% within the first quarter.",
  },
  {
    id: 2,
    initials: "MC",
    avatarBg: "bg-[#7c6ae6]",
    name: "Michael Chen",
    role: "Founder, HealthHub",
    project: "iOS & Android App",
    impact: "Delivered On Schedule",
    content:
      "The mobile app they built for us exceeded all expectations. Clean code, thoughtful design, and delivered right on schedule.",
  },
  {
    id: 3,
    initials: "ED",
    avatarBg: "bg-[#086fb3]",
    name: "Emily Davis",
    role: "Marketing Director, GrowthCo",
    project: "Growth & Automation",
    impact: "2x Faster Conversions",
    content:
      "Their digital marketing and automation strategy helped us reach new markets and convert prospects faster than ever.",
  },
  {
    id: 4,
    initials: "DK",
    avatarBg: "bg-[#e07b42]",
    name: "David Kumar",
    role: "CTO, FinanceFlow",
    project: "Fintech Architecture",
    impact: "Enterprise Scalability",
    content:
      "Outstanding technical depth. They engineered our fintech platform with strong security, clean architecture, and real scalability.",
  },
];

function getRelativeOffset(index: number, activeIndex: number, total: number) {
  let diff = index - activeIndex;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isCompact, setIsCompact] = useState(false);

  const total = testimonials.length;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsCompact(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(handleNext, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isPaused, handleNext, activeIndex]);

  const handleDragEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  return (
    <section
      className="relative overflow-hidden bg-surface py-[clamp(64px,8vw,112px)]"
      id="testimonials"
    >
      <Container>
        {/* Centered Editorial Header */}
        <div className="mx-auto mb-[clamp(36px,4.5vw,56px)] max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center justify-center gap-2 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-brand">
            <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
            Client Stories
          </span>
          <h2 className="m-0 mb-3 font-heading text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
            What our{" "}
            <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
              clients say
            </span>
          </h2>
          <p className="m-0 text-sm text-body sm:text-base">
            Drag, click a peeking card, or browse the deck to hear from teams
            we&apos;ve partnered with.
          </p>
        </div>

        {/* 3D Fanned Interactive Card Deck */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative mx-auto max-w-4xl"
        >
          <div className="relative h-[400px] sm:h-[370px] md:h-[360px]">
            {testimonials.map((item, idx) => {
              const offset = getRelativeOffset(idx, activeIndex, total);
              const isFront = offset === 0;
              const isRightPeek = offset === 1;
              const isLeftPeek = offset === -1;

              // Position each card cleanly in 3D fan space
              const xShift = isFront
                ? 0
                : isRightPeek
                  ? isCompact
                    ? 18
                    : 78
                  : isLeftPeek
                    ? isCompact
                      ? -18
                      : -78
                    : 0;

              const rotateDeg = isFront
                ? 0
                : isRightPeek
                  ? isCompact
                    ? 2.5
                    : 4.5
                  : isLeftPeek
                    ? isCompact
                      ? -2.5
                      : -4.5
                    : 0;

              const scaleVal = isFront
                ? 1
                : isRightPeek || isLeftPeek
                  ? 0.92
                  : 0.84;

              const opacityVal = isFront
                ? 1
                : isRightPeek || isLeftPeek
                  ? isCompact
                    ? 0.5
                    : 0.72
                  : 0;

              const zIdx = isFront
                ? 30
                : isRightPeek || isLeftPeek
                  ? 20
                  : 10;

              return (
                <motion.figure
                  key={item.id}
                  style={{ zIndex: zIdx }}
                  initial={false}
                  animate={{
                    x: xShift,
                    y: isFront ? 0 : 14,
                    scale: scaleVal,
                    rotate: rotateDeg,
                    opacity: opacityVal,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 26,
                    mass: 0.85,
                  }}
                  drag={isFront ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.35}
                  onDragEnd={isFront ? handleDragEnd : undefined}
                  whileDrag={{ scale: 0.98, cursor: "grabbing" }}
                  onClick={() => {
                    if (!isFront) setActiveIndex(idx);
                  }}
                  className={`m-0 absolute inset-x-0 top-0 mx-auto flex h-full w-full max-w-[680px] flex-col justify-between overflow-hidden rounded-[24px] border p-6 select-none sm:rounded-[30px] sm:p-9 ${
                    isFront
                      ? "cursor-grab border-brand/25 bg-surface-card shadow-[0_32px_72px_-26px_rgba(11,25,44,0.22)]"
                      : "cursor-pointer border-line bg-surface-card shadow-[0_14px_34px_-18px_rgba(11,25,44,0.14)]"
                  }`}
                >
                  {/* Decorative Quote Icon */}
                  <Quote
                    aria-hidden="true"
                    className="pointer-events-none absolute top-6 right-6 h-14 w-14 text-brand/[0.06] sm:top-8 sm:right-8 sm:h-20 sm:w-20"
                  />

                  {/* Top Badges */}
                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-brand/20 bg-brand/[0.08] px-3 py-1 text-xs font-bold text-brand">
                        {item.impact}
                      </span>
                      <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-subtle">
                        {item.project}
                      </span>
                    </div>

                    <span
                      className="text-lg tracking-[2.5px] text-[#ffc53d] sm:text-xl"
                      role="img"
                      aria-label="5 out of 5 stars"
                    >
                      ★★★★★
                    </span>
                  </div>

                  {/* Quote Text */}
                  <blockquote className="relative z-10 m-0 my-auto py-3 font-serif text-[clamp(1.15rem,2.1vw,1.62rem)] font-medium italic leading-[1.45] tracking-[-0.015em] text-heading">
                    &ldquo;{item.content}&rdquo;
                  </blockquote>

                  {/* Author Footer */}
                  <figcaption className="relative z-10 flex items-center justify-between gap-4 border-t border-line pt-5">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={`grid size-11 shrink-0 place-items-center rounded-full font-heading text-xs font-bold text-white shadow-xs sm:size-12 sm:text-sm ${item.avatarBg}`}
                        aria-hidden="true"
                      >
                        {item.initials}
                      </span>
                      <div className="min-w-0">
                        <span className="block truncate font-heading text-sm font-bold text-heading/80 sm:text-base">
                          {item.name}
                        </span>
                        <span className="block truncate text-xs font-medium text-subtle sm:text-sm">
                          {item.role}
                        </span>
                      </div>
                    </div>
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>

          {/* Bottom Controls: Prev + Expanding Avatar Dock + Next */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface-card text-heading shadow-xs transition-all duration-200 hover:border-brand hover:bg-brand hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            {/* Smart Windowed Client Avatar Capsule (scales cleanly for 10+ items) */}
            <div className="flex items-center gap-1.5 rounded-full border border-line bg-surface-card p-1.5 shadow-xs">
              {(total <= MAX_VISIBLE_DOCK
                ? testimonials.map((t, idx) => ({ t, idx }))
                : [-2, -1, 0, 1, 2].map((rel) => {
                    const idx = (activeIndex + rel + total) % total;
                    return { t: testimonials[idx], idx };
                  })
              ).map(({ t, idx }) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={`dock-${t.id}`}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Show testimonial from ${t.name}`}
                    className={`relative flex cursor-pointer items-center gap-2 rounded-full p-1 pr-1 transition-all duration-300 ${
                      isSelected
                        ? "bg-surface pr-3.5 shadow-xs"
                        : "hover:bg-surface/60"
                    }`}
                  >
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full font-heading text-[11px] font-bold text-white transition-transform duration-300 ${
                        isSelected
                          ? "scale-105 ring-2 ring-brand ring-offset-1"
                          : "opacity-80 hover:opacity-100"
                      } ${t.avatarBg}`}
                    >
                      {t.initials}
                    </span>

                    {isSelected && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        transition={{ duration: 0.25 }}
                        className="hidden overflow-hidden whitespace-nowrap font-heading text-xs font-bold text-heading/80 sm:inline-block"
                      >
                        {t.name}
                      </motion.span>
                    )}
                  </button>
                );
              })}

              {total > MAX_VISIBLE_DOCK && (
                <span className="px-2 font-mono text-[11px] font-semibold text-subtle">
                  +{total - MAX_VISIBLE_DOCK}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface-card text-heading shadow-xs transition-all duration-200 hover:border-brand hover:bg-brand hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
