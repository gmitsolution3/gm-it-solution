"use client";

import { ArrowUp } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { useState } from "react";

export function ScrollToTop() {
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  const [isVisible, setIsVisible] = useState(false);
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsVisible(latest > 220);
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercent(Math.round(latest * 100));
  });

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          type="button"
          onClick={handleScrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 14 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          aria-label={`Scroll to top (${percent}% scrolled)`}
          title={`Back to top (${percent}%)`}
          className="group fixed right-5 bottom-5 z-40 grid size-12 cursor-pointer place-items-center rounded-full bg-glass text-heading shadow-[0_12px_32px_-8px_rgba(11,25,44,0.28)] backdrop-blur-xl transition-transform duration-200 hover:-translate-y-0.5 hover:text-brand active:scale-95 sm:right-6 sm:bottom-6"
        >
          <svg
            viewBox="0 0 48 48"
            className="pointer-events-none absolute inset-0 size-full -rotate-90"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              className="stroke-line-strong"
              strokeWidth="2.75"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="21"
              fill="none"
              className="stroke-brand"
              strokeWidth="2.75"
              strokeLinecap="round"
              style={{ pathLength: smoothProgress }}
            />
          </svg>

          <ArrowUp
            className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
