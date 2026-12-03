"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Compass,
  FileText,
  PenTool,
  Rocket,
  Search,
  Settings,
} from "lucide-react";
import { motion, useInView } from "motion/react";

import { Container } from "@/components/Container";

const phases = [
  {
    num: "01",
    week: "Week 1–2",
    icon: Search,
    title: "Assess",
    description:
      "Understand your business goals, users, and technical needs.",
    deliverables: ["Scope & audit", "Tech spec"],
    last: false,
  },
  {
    num: "02",
    week: "Week 2–3",
    icon: PenTool,
    title: "Design",
    description: "Craft clean UI/UX prototypes and system architecture.",
    deliverables: ["Figma prototype", "Design system"],
    last: false,
  },
  {
    num: "03",
    week: "Week 4–8",
    icon: Settings,
    title: "Build",
    description: "Ship clean production code in transparent weekly sprints.",
    deliverables: ["Weekly demos", "Automated QA"],
    last: false,
  },
  {
    num: "04",
    week: "Ongoing",
    icon: Rocket,
    title: "Scale",
    description: "Launch smoothly, monitor performance, and iterate fast.",
    deliverables: [],
    last: true,
  },
];

export default function ProcessSection() {
  const listRef = useRef<HTMLOListElement>(null);
  const isInView = useInView(listRef, { once: true, amount: 0.15 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isWideDeck, setIsWideDeck] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1200px)");
    const update = () => setIsWideDeck(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <section
      className="relative bg-surface py-[clamp(72px,8vw,112px)]"
      id="approach"
    >
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-[clamp(40px,4.5vw,60px)] grid grid-cols-[1.4fr_1fr] items-end gap-10 max-[991.98px]:grid-cols-1 max-[991.98px]:gap-4"
        >
          <div>
            <span className="mb-[22px] inline-flex items-center gap-2 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-brand">
              <Compass className="hidden h-3.5 w-3.5" aria-hidden="true" />
              Our Approach
            </span>
            <h2 className="m-0 mb-[18px] font-heading text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
              A proven path from{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                idea to impact
              </span>
            </h2>
          </div>
          <p className="m-0 ml-auto max-w-[440px] text-[1.08rem] text-body max-[991.98px]:ml-0">
            Four focused phases, each with clear deliverables and milestone
            checkpoints.
          </p>
        </motion.div>

        <ol
          ref={listRef}
          className="relative m-0 grid list-none grid-cols-4 max-[1199.98px]:grid-cols-2 max-[1199.98px]:gap-4 max-md:grid-cols-1 max-md:gap-3.5"
        >
          {phases.map((phase, index) => {
            const isHovered = hoveredIndex === index;
            const xOffset =
              !isWideDeck || hoveredIndex === null
                ? 0
                : index < hoveredIndex
                  ? -6
                  : index > hoveredIndex
                    ? 6
                    : 0;

            return (
              <motion.li
                key={phase.num}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                initial={{ opacity: 0, x: -16 }}
                animate={
                  isInView
                    ? {
                        opacity: 1,
                        x: xOffset,
                        y: isHovered ? -8 : 0,
                        scale: isHovered ? 1.02 : 1,
                      }
                    : { opacity: 0, x: -16 }
                }
                transition={
                  hoveredIndex !== null
                    ? { type: "spring", stiffness: 340, damping: 26 }
                    : {
                        duration: 0.45,
                        delay: index * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }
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
                style={{ zIndex: isHovered ? 20 : index + 1 }}
                className={`group relative min-w-0 overflow-hidden rounded-[20px] px-[22px] pt-6 pb-6 transition-shadow duration-300 min-[1200px]:not-first:-ml-6 max-[1199.98px]:py-6 ${
                  phase.last
                    ? `bg-brand text-white ${
                        isHovered
                          ? "shadow-[0_24px_48px_-12px_rgba(12,108,171,0.55)]"
                          : "shadow-[-14px_0_28px_-12px_rgba(12,108,171,0.38)]"
                      }`
                    : `border border-line/80 bg-surface-card ${
                        isHovered
                          ? "border-brand/35 shadow-[0_20px_42px_-12px_rgba(12,108,171,0.2)]"
                          : index > 0
                            ? "shadow-[-10px_0_24px_-12px_rgba(15,23,42,0.14)]"
                            : "shadow-[0_2px_10px_-6px_rgba(15,23,42,0.06)]"
                      }`
                }`}
              >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 rounded-[20px] transition-opacity duration-300 ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
                style={{
                  background: phase.last
                    ? "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.16), transparent 70%)"
                    : "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(12,108,171,0.1), transparent 70%)",
                }}
              />
              <div className="relative mb-6 flex items-center gap-2.5 max-[1199.98px]:mb-4">
                <div className="relative flex shrink-0 items-center justify-center max-[1199.98px]:hidden">
                  {phase.last && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [1, 1.75, 1], opacity: [0.65, 0, 0.65] }}
                      transition={{
                        duration: 2.4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="pointer-events-none absolute size-5 rounded-full bg-white/60"
                    />
                  )}
                  <span
                    className={`relative size-5 rounded-full border-4 ${
                      phase.last
                        ? "border-brand bg-white shadow-[0_0_0_2px_rgba(255,255,255,0.9)]"
                        : "border-surface-card bg-brand shadow-[0_0_0_1.5px_var(--primary)]"
                    }`}
                    aria-hidden="true"
                  />
                </div>

                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[0.72rem] font-bold ${
                    phase.last
                      ? "border-white/40 bg-white/15 text-white backdrop-blur-sm"
                      : "border-line-strong bg-surface-card text-heading"
                  }`}
                >
                  {phase.week}
                </span>

                {!phase.last && (
                  <div
                    aria-hidden="true"
                    className="h-[3px] flex-1 overflow-hidden rounded-full bg-card-2 min-[1200px]:-mr-[22px] max-[1199.98px]:hidden"
                  >
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{
                        duration: 0.55,
                        delay: index * 0.14 + 0.15,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full w-full origin-left rounded-full bg-brand"
                    />
                  </div>
                )}
              </div>

              <span
                className={`block text-[3.2rem] font-extrabold leading-none tracking-[-0.05em] transition-all duration-300 max-md:text-[2.6rem] ${
                  phase.last
                    ? isHovered
                      ? "text-white/25 [-webkit-text-stroke:1.5px_#ffffff]"
                      : "text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.75)]"
                    : isHovered
                      ? "text-brand/15 [-webkit-text-stroke:1.5px_var(--primary)]"
                      : "text-transparent [-webkit-text-stroke:1.5px_var(--muted)]"
                }`}
                aria-hidden="true"
              >
                {phase.num}
              </span>
              <h3
                className={`mt-3 mb-2 flex items-center gap-2 font-heading text-[1.25rem] font-bold leading-[1.3] tracking-[-0.02em] ${
                  phase.last ? "text-white" : "text-heading"
                }`}
              >
                <motion.span
                  className={`inline-flex shrink-0 ${
                    phase.last ? "text-white" : "text-brand"
                  }`}
                  animate={
                    isHovered
                      ? phase.num === "01"
                        ? { scale: 1.18, rotate: -12 }
                        : phase.num === "02"
                          ? { rotate: -18, y: -2 }
                          : phase.num === "03"
                            ? { rotate: 90 }
                            : { x: 3, y: -3, scale: 1.18 }
                      : { x: 0, y: 0, scale: 1, rotate: 0 }
                  }
                  transition={{ type: "spring", stiffness: 360, damping: 20 }}
                  aria-hidden="true"
                >
                  <phase.icon className="h-4 w-4" />
                </motion.span>
                {phase.title}
              </h3>
              <p
                className={`m-0 mb-4 text-[0.93rem] ${
                  phase.last ? "text-white/90" : "text-body"
                }`}
              >
                {phase.description}
              </p>

              {phase.last ? (
                <motion.div
                  animate={{
                    scale: isHovered ? 1.02 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className={`rounded-[14px] border p-4 text-[0.82rem] text-white/95 transition-colors duration-300 ${
                    isHovered
                      ? "border-white/40 bg-white/20"
                      : "border-white/25 bg-white/15"
                  }`}
                >
                  <b className="block text-[2.2rem] font-extrabold leading-[1.1] tracking-[-0.04em] text-white">
                    100+
                  </b>
                  <span>projects launched &amp; actively supported</span>
                </motion.div>
              ) : (
                <>
                  <ul className="m-0 mb-4 list-none border-t border-dashed border-line-strong pt-[14px]">
                    {phase.deliverables.map((item, idx) => (
                      <motion.li
                        key={item}
                        animate={{ x: isHovered ? 5 : 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 24,
                          delay: isHovered ? idx * 0.05 : 0,
                        }}
                        className={`flex items-center gap-2 text-[0.82rem] font-medium transition-colors duration-200 ${
                          isHovered ? "text-heading" : "text-body"
                        } ${idx > 0 ? "mt-2" : ""}`}
                      >
                        <FileText
                          className={`h-3.5 w-3.5 transition-colors duration-200 ${
                            isHovered ? "text-brand" : "text-subtle"
                          }`}
                          aria-hidden="true"
                        />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                  <motion.span
                    animate={{ scale: isHovered ? 1.03 : 1 }}
                    transition={{ type: "spring", stiffness: 360, damping: 22 }}
                    className="relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-hl px-2.5 py-1 text-[0.72rem] font-bold text-hl-ink"
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={{ x: "-130%" }}
                      animate={isHovered ? { x: "140%" } : { x: "-130%" }}
                      transition={{ duration: 0.65, ease: "easeInOut" }}
                      className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                    <CheckCircle2 className="relative h-3.5 w-3.5" aria-hidden="true" />
                    <span className="relative">Milestone checkpoint</span>
                  </motion.span>
                </>
              )}
            </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
