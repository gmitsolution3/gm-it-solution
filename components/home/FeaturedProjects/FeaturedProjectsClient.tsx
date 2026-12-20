"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FolderOpen } from "lucide-react";
import { motion } from "motion/react";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";
import { IPortfolioItem } from "@/types";

interface FeaturedProjectsClientProps {
  portfolios: IPortfolioItem[];
}

const FeaturedProjectsClient = ({
  portfolios,
}: FeaturedProjectsClientProps) => {
  const visibleProjects = portfolios.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="relative py-[clamp(72px,8vw,112px)]" id="case-studies">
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
              Case Studies
            </span>
            <h2 className="m-0 mb-[18px] font-heading text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
              Real results from{" "}
              <span className="relative inline-block whitespace-nowrap font-serif text-[1.08em] font-semibold italic tracking-[-0.02em] text-hl-text">
                real clients
                <svg
                  viewBox="0 0 200 70"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[22%] -left-[8%] h-[144%] w-[116%] overflow-visible"
                >
                  <motion.path
                    vectorEffect="non-scaling-stroke"
                    d="M14 42 C 8 14, 186 4, 192 34 C 198 62, 36 72, 12 46 C 2 34, 44 12, 124 10"
                    fill="none"
                    className="stroke-hl-text"
                    strokeWidth={3}
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 1.2,
                      delay: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
              </span>
            </h2>
          </div>
          <div className="ml-auto max-[991.98px]:ml-0">
            <ActionButton
              href="/portfolio"
              variant="outline"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              All Projects
            </ActionButton>
          </div>
        </motion.div>

        {!visibleProjects.length ? (
          <div className="relative overflow-hidden rounded-[28px] border border-line bg-surface-card px-6 py-14 text-center shadow-brand sm:px-12 sm:py-16">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[length:48px_48px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_40%,#000_25%,transparent_85%)]"
            />
            <div className="relative z-10 mx-auto max-w-lg">
              <span className="mb-4 inline-flex items-center gap-2 text-[0.74rem] font-bold uppercase tracking-[0.14em] text-brand">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                Featured Portfolio
              </span>
              <h3 className="m-0 mb-3 font-heading text-[clamp(1.65rem,3vw,2.25rem)] font-bold leading-[1.15] tracking-[-0.025em] text-heading">
                Featured builds{" "}
                <span className="font-serif font-semibold italic text-hl-text">
                  coming soon
                </span>
              </h3>
              <p className="mx-auto mb-7 max-w-md text-[0.96rem] leading-[1.65] text-body">
                We&apos;re selecting our standout client launches for this
                showcase. Browse our full portfolio or reach out to discuss your
                next build.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <ActionButton
                  href="/portfolio"
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  Explore All Projects
                </ActionButton>
                <ActionButton href="/contact" variant="outline">
                  Start Your Project
                </ActionButton>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-4 max-[991.98px]:grid-cols-2 max-md:grid-cols-1">
            {visibleProjects.map((project, index) => {
              const isLastFullOnTablet =
                index === visibleProjects.length - 1 &&
                visibleProjects.length === 3;

              return (
                <motion.article
                  key={project._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`min-w-0 ${
                    isLastFullOnTablet ? "max-[991.98px]:col-span-full" : ""
                  }`}
                >
                  <Link
                    href={project.url || "/portfolio"}
                    target={project.url ? "_blank" : undefined}
                    rel={project.url ? "noopener noreferrer" : undefined}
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
                    className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface-card transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/40 hover:shadow-[0_24px_48px_-14px_rgba(12,108,171,0.2)]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-10 rounded-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{
                        background:
                          "radial-gradient(300px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(12,108,171,0.08), transparent 70%)",
                      }}
                    />

                    <div
                      className={`relative aspect-[16/11] overflow-hidden bg-card-2 ${
                        isLastFullOnTablet
                          ? "max-[991.98px]:aspect-[21/8] max-md:aspect-[16/11]"
                          : ""
                      }`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        priority={index === 0}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-700 ease-brand group-hover:scale-[1.07]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-heading/45 via-heading/5 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      {project.category && (
                        <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-surface-card/95 px-3.5 py-1 text-[0.76rem] font-semibold text-hl-text shadow-[0_6px_18px_rgba(12,24,42,0.14)] backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5">
                          {project.category}
                        </span>
                      )}
                      <span className="absolute right-4 bottom-4 rounded-full bg-surface-card/95 px-3 py-1.5 text-[0.78rem] font-extrabold text-heading shadow-[0_6px_20px_rgba(12,24,42,0.12)] backdrop-blur-sm transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-brand group-hover:text-white">
                        {(index + 1).toString().padStart(2, "0")}
                      </span>
                      <span className="pointer-events-none absolute bottom-4 left-4 inline-flex translate-y-2 items-center gap-1.5 rounded-full bg-surface-card/95 px-3 py-1.5 text-[0.75rem] font-bold text-heading opacity-0 shadow-md backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        Preview
                        <ArrowUpRight className="h-3.5 w-3.5 text-brand" />
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-1 flex-col p-7 max-md:p-5">
                      <span className="block origin-left font-heading text-[3.6rem] font-semibold leading-none tracking-[-0.05em] text-brand transition-transform duration-300 group-hover:scale-[1.03] max-md:text-[2.8rem]">
                        Live
                      </span>
                      <h3 className="mt-3 mb-3 font-heading text-[1.08rem] font-semibold leading-[1.45] text-heading transition-colors duration-200 group-hover:text-brand">
                        {project.title}
                      </h3>
                      <p className="mb-5 line-clamp-2 text-sm text-body">
                        {project.description}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-2 font-heading text-sm font-semibold text-heading transition-colors duration-200 group-hover:text-brand">
                        <span className="relative after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 group-hover:after:scale-x-100">
                          View Project
                        </span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 ease-brand group-hover:translate-x-1.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        )}
      </Container>
    </section>
  );
};

export default FeaturedProjectsClient;
