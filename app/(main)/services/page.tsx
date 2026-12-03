"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import {
  AnimatePresence,
  motion,
  type MotionValue,
  useInView,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";
import CTA from "@/components/home/CTA";
import { type StaticService, servicesData } from "@/data/services";

function ServiceStackCard({
  service,
  index,
  total,
  progress,
  isDesktop,
}: {
  service: StaticService;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isDesktop: boolean;
}) {
  const isEven = index % 2 === 0;
  const num = (index + 1).toString().padStart(2, "0");
  const totalStr = total.toString().padStart(2, "0");

  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: cardProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "center center"],
  });
  const { scrollYProgress: parallaxProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"],
  });

  const start = index / total;
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const rotateX = useTransform(cardProgress, [0, 1], [8, 0]);
  const opacity = useTransform(cardProgress, [0, 0.45], [0.55, 1]);
  const imageY = useTransform(parallaxProgress, [0, 1], [-18, 18]);
  const telemetryY = useTransform(parallaxProgress, [0, 1], [8, -8]);

  return (
    <div
      ref={cardRef}
      id={service.id}
      className="scroll-mt-28 lg:sticky"
      style={{
        top: `calc(5.5rem + ${index * 14}px)`,
        zIndex: index + 1,
      }}
    >
      <motion.article
        style={
          isDesktop
            ? {
                scale,
                rotateX,
                opacity,
                transformPerspective: 1200,
              }
            : undefined
        }
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.style.setProperty(
            "--spot-x",
            `${e.clientX - rect.left}px`,
          );
          e.currentTarget.style.setProperty(
            "--spot-y",
            `${e.clientY - rect.top}px`,
          );
        }}
        className="group relative origin-top overflow-hidden rounded-[22px] border border-line bg-surface-card shadow-[0_16px_44px_-22px_rgba(11,25,44,0.16)] transition-colors duration-300 will-change-transform hover:border-brand/40 hover:shadow-[0_28px_64px_-22px_rgba(8,111,179,0.22)] sm:rounded-[30px]"
      >
        {/* Cursor spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(480px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(8,111,179,0.065), transparent 70%)",
          }}
        />

        {/* Giant watermark index */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-6 font-heading text-[8.5rem] font-extrabold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--line-strong)] opacity-60 transition-all duration-500 group-hover:[-webkit-text-stroke:1.5px_rgba(8,111,179,0.25)] max-md:hidden ${
            isEven ? "right-8" : "left-8"
          }`}
        >
          {num}
        </span>

        <div className="relative z-10 p-4 sm:p-8 lg:p-11">
          {/* Top Architectural Meta Bar */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5 max-md:mb-6 max-md:pb-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl border border-brand/20 bg-brand/[0.08] text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white group-hover:shadow-brand sm:size-11">
                <service.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand">
                  Capability {num} / {totalStr}
                </span>
                <span className="block truncate text-xs font-medium text-subtle">
                  Dedicated Senior Engineering &amp; Delivery
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-heading">
                <span className="size-1.5 rounded-full bg-success" />
                Available for new projects
              </span>
            </div>
          </div>

          {/* Main Split Grid */}
          <div className="grid min-w-0 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Content Column */}
            <div className={`min-w-0 lg:col-span-6 ${!isEven ? "lg:order-2" : ""}`}>
              <h2 className="m-0 mb-3 font-heading text-[clamp(1.5rem,2.7vw,2.3rem)] font-bold leading-[1.18] tracking-[-0.025em] text-heading transition-colors duration-200 group-hover:text-brand">
                {service.title}
              </h2>

              <p className="mb-6 text-[0.98rem] leading-[1.68] text-body sm:mb-7 sm:text-[1.02rem]">
                {service.description}
              </p>

              {/* Deliverables */}
              <div className="mb-7">
                <span className="mb-3 block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-subtle">
                  What&apos;s Included
                </span>
                <div className="grid min-w-0 gap-2.5 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex min-w-0 items-center gap-2.5 rounded-xl border border-line/70 bg-surface/80 px-3.5 py-2.5 text-[0.84rem] font-medium text-heading transition-all duration-200 group-hover:border-brand/20 sm:text-[0.86rem]"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-8">
                <span className="mb-3 block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-subtle">
                  Core Stack &amp; Tooling
                </span>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line bg-card-2 px-3 py-1 text-xs font-semibold text-heading transition-colors duration-200 group-hover:border-brand/25"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-5">
                <ActionButton
                  href="/contact"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  Start a Project
                </ActionButton>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-heading transition-colors duration-200 hover:text-brand"
                >
                  Explore live work
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Studio Browser Visual Showcase Column */}
            <div
              className={`relative min-w-0 lg:col-span-6 ${!isEven ? "lg:order-1" : ""}`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[32px] bg-[radial-gradient(circle_at_50%_50%,rgba(34,158,218,0.14),transparent_70%)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="relative overflow-hidden rounded-[22px] border border-line-strong/70 bg-surface p-2 shadow-[0_20px_48px_-18px_rgba(11,25,44,0.18)] transition-transform duration-500 ease-brand group-hover:-translate-y-1 sm:p-2.5">
                {/* Mini Studio Window Chrome */}
                <div className="mb-2.5 flex min-w-0 items-center justify-between gap-2 px-1.5 pt-0.5 sm:gap-3 sm:px-2">
                  <div
                    className="flex shrink-0 items-center gap-1.5"
                    aria-hidden="true"
                  >
                    <span className="size-2.5 rounded-full bg-danger/60" />
                    <span className="size-2.5 rounded-full bg-amber-400/75" />
                    <span className="size-2.5 rounded-full bg-success/70" />
                  </div>
                  <span className="min-w-0 flex-1 truncate rounded-full border border-line bg-surface-card px-2.5 py-0.5 text-center text-[0.68rem] font-medium text-subtle sm:flex-initial sm:px-3 sm:text-[0.7rem]">
                    gmit.dev/services/{service.id}
                  </span>
                  <span className="shrink-0 text-[0.7rem] font-bold text-brand">
                    {num}
                  </span>
                </div>

                {/* Preview Image */}
                <div className="relative aspect-[16/11] overflow-hidden rounded-[15px] border border-line bg-card-2">
                  <motion.div
                    style={{ y: imageY }}
                    className="relative -top-[6%] h-[112%] w-full will-change-transform"
                  >
                    <Image
                      src={service.image}
                      alt={`${service.title} preview`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.06]"
                    />
                  </motion.div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-heading/65 via-heading/10 to-transparent"
                  />

                  {/* Floating Glass Telemetry Overlay */}
                  <motion.div
                    style={isDesktop ? { y: telemetryY } : undefined}
                    className="absolute right-2.5 bottom-2.5 left-2.5 flex flex-wrap items-center justify-between gap-1.5 rounded-xl border border-white/25 bg-white/92 px-2.5 py-2 text-[11px] font-semibold text-heading shadow-lg backdrop-blur-md will-change-transform sm:right-3 sm:bottom-3 sm:left-3 sm:gap-2 sm:px-3.5 sm:py-2.5 sm:text-xs"
                  >
                    <span className="inline-flex items-center gap-1.5 sm:gap-2">
                      <Layers
                        className="h-3.5 w-3.5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      {service.features.length} Core Deliverables
                    </span>
                    <span className="truncate rounded-full bg-brand/10 px-2 py-0.5 text-[0.68rem] font-bold text-brand sm:px-2.5 sm:text-[0.72rem]">
                      {service.technologies.slice(0, 2).join(" · ")}
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ServicesPage() {
  const stackRef = useRef<HTMLDivElement>(null);
  const isStackInView = useInView(stackRef, { margin: "-15% 0px -15% 0px" });
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(
      servicesData.length - 1,
      Math.max(0, Math.round(latest * (servicesData.length - 1))),
    );
    setActiveIndex(nextIndex);
  });

  const scrollToService = (index: number, id: string) => {
    setActiveIndex(index);
    const el = stackRef.current;
    if (el && window.innerWidth >= 1024) {
      const stackTop = el.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
      const targetY =
        index === 0
          ? stackTop - 96
          : stackTop + (index / (servicesData.length - 1)) * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface pt-36 pb-20 max-md:pt-28 max-md:pb-14">
        <span
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_30%,#000_25%,transparent_80%)]"
          aria-hidden="true"
        />

        <Container className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-5 inline-flex items-center text-[0.78rem] font-bold uppercase tracking-[0.14em] text-brand">
              Our Services
            </span>

            <h1 className="m-0 mb-4 font-heading text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
              Solutions that{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                drive real growth
              </span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-[1.08rem] leading-[1.65] text-body max-md:text-[1rem]">
              End-to-end engineering, product design, and growth systems
              crafted around measurable business outcomes.
            </p>

            {/* Quick-jump capability pills */}
            <div className="flex flex-wrap justify-center gap-2">
              {servicesData.map((service, idx) => (
                <button
                  key={`jump-${service.id}`}
                  type="button"
                  onClick={() => scrollToService(idx, service.id)}
                  className="inline-flex max-w-full cursor-pointer items-center gap-2 rounded-full border border-line bg-surface-card px-3 py-1.5 text-[11px] font-semibold text-heading shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand sm:px-3.5 sm:text-xs"
                >
                  <span className="text-[0.7rem] font-bold text-brand">
                    {(idx + 1).toString().padStart(2, "0")}
                  </span>
                  <span className="truncate">{service.title}</span>
                </button>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Service Showcase Cards (Sticky Stacked Deck) */}
      <section className="relative bg-white py-[clamp(44px,6vw,96px)]">
        <Container>
          <div ref={stackRef} className="space-y-8 sm:space-y-10 lg:space-y-24 lg:pb-16">
            {servicesData.map((service, index) => (
              <ServiceStackCard
                key={service.id}
                service={service}
                index={index}
                total={servicesData.length}
                progress={scrollYProgress}
                isDesktop={isDesktop}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Floating Scroll-Spy Capability Rail */}
      <AnimatePresence>
        {isStackInView && (
          <motion.nav
            aria-label="Service capabilities quick navigation"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-5 left-4 z-40 flex max-w-[calc(100vw-92px)] items-center gap-1 overflow-x-auto rounded-full border border-line-strong bg-glass p-1.5 shadow-[0_16px_40px_-12px_rgba(11,25,44,0.25)] backdrop-blur-xl [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:left-1/2 md:max-w-[calc(100vw-24px)] md:-translate-x-1/2"
          >
            {servicesData.map((service, idx) => {
              const isActive = idx === activeIndex;
              const num = (idx + 1).toString().padStart(2, "0");

              return (
                <button
                  key={`rail-${service.id}`}
                  type="button"
                  onClick={() => scrollToService(idx, service.id)}
                  className={`relative inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-heading hover:text-brand"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeServiceRailPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-brand shadow-xs"
                    />
                  )}
                  <span className="relative z-10 font-bold">{num}</span>
                  <span className="relative z-10 hidden lg:inline">
                    {service.title.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* CTA */}
      <CTA />
    </>
  );
}
