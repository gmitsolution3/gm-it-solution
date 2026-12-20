"use client";

import { ArrowRight, Eye, Star } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

import { IPortfolioItem } from "@/types";

export default function PortfolioCard({
  project,
  index,
  isDimmed = false,
  onHoverChange,
  onSelect,
}: {
  project: IPortfolioItem;
  index: number;
  isDimmed?: boolean;
  onHoverChange?: (hovered: boolean) => void;
  onSelect: (project: IPortfolioItem) => void;
}) {
  const num = (index + 1).toString().padStart(2, "0");

  return (
    <motion.article
      layout
      layoutId={`portfolio-card-${project._id}`}
      initial={{ opacity: 0, y: 20, filter: "blur(0px)" }}
      animate={{
        opacity: isDimmed ? 0.72 : 1,
        y: 0,
        scale: isDimmed ? 0.985 : 1,
        filter: isDimmed ? "blur(2.5px)" : "blur(0px)",
      }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.28,
        delay: isDimmed ? 0 : Math.min(index * 0.04, 0.2),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="h-full min-w-0"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        onMouseEnter={() => onHoverChange?.(true)}
        onMouseLeave={() => onHoverChange?.(false)}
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
        className="group relative flex h-full w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-[20px] border border-line bg-surface-card text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_48px_-14px_rgba(12,108,171,0.2)] sm:rounded-[24px]"
      >
        {/* Bluish cursor-tracked spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[24px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255,255,255,0.42), rgba(34,158,218,0.16) 42%, transparent 72%)",
          }}
        />

        {/* Preview Image */}
        <div className="relative aspect-[16/11] w-full overflow-hidden bg-card-2">
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-transform duration-700 ease-brand group-hover:scale-[1.07]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-heading/45 via-heading/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {project.category && (
            <span className="absolute top-3 left-3 inline-flex max-w-[calc(100%-24px)] items-center truncate rounded-full border border-brand/20 bg-surface-card/95 px-3 py-1 text-[0.72rem] font-semibold text-hl-text shadow-[0_6px_18px_rgba(12,24,42,0.14)] backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5 sm:top-4 sm:left-4 sm:px-3.5 sm:text-[0.75rem]">
              {project.category}
            </span>
          )}

          {project.featured && (
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-surface-card/95 px-2.5 py-1 text-[0.7rem] font-semibold text-amber-600 dark:text-amber-400 shadow-[0_6px_18px_rgba(12,24,42,0.14)] backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5 sm:top-4 sm:right-4">
              <Star className="h-3 w-3 fill-current" />
              Featured
            </span>
          )}

          <span className="absolute right-3 bottom-3 rounded-full bg-surface-card/95 px-2.5 py-1 text-[0.72rem] font-extrabold text-heading shadow-[0_6px_20px_rgba(12,24,42,0.12)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand group-hover:text-white sm:right-4 sm:bottom-4 sm:px-3 sm:py-1.5 sm:text-[0.75rem]">
            {num}
          </span>

          <span className="pointer-events-none absolute bottom-4 left-4 hidden translate-y-2 items-center gap-1.5 rounded-full bg-surface-card/95 px-3 py-1.5 text-[0.75rem] font-bold text-heading opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 lg:inline-flex">
            <Eye className="h-3.5 w-3.5 text-brand" />
            Quick View
          </span>
        </div>

        {/* Body */}
        <div className="relative z-10 flex w-full flex-1 flex-col p-5 sm:p-6 lg:p-7">
          <h3 className="m-0 mb-2.5 font-heading text-[1.15rem] font-bold leading-[1.35] tracking-[-0.02em] text-heading transition-colors duration-200 group-hover:text-brand">
            {project.title}
          </h3>

          <p className="mb-5 line-clamp-2 text-sm leading-relaxed text-body">
            {project.description}
          </p>

          <span className="mt-auto inline-flex items-center gap-2 border-t border-line pt-4 font-heading text-sm font-semibold text-heading transition-colors duration-200 group-hover:text-brand">
            <span className="relative after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 group-hover:after:scale-x-100">
              Preview Project
            </span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </button>
    </motion.article>
  );
}
