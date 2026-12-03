"use client";

import { ExternalLink, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { memo, useEffect, useMemo, useState } from "react";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";
import CTA from "@/components/home/CTA";
import PortfolioCard from "@/components/portfolio/PortfolioCard";
import PortfolioEmpty from "@/components/portfolio/PortfolioEmpty";
import PortfolioLoading from "@/components/portfolio/PortfolioLoading";
import { useFetch } from "@/hooks/swr/useFetch";
import { IPortfolioItem } from "@/types/portfolio.type";

const PortfolioPage = () => {
  const { data, isLoading } = useFetch("/portfolios");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<IPortfolioItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const portfolioList = useMemo(
    () => (data?.data || []) as IPortfolioItem[],
    [data],
  );

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(
        portfolioList
          .map((item) => item.category?.trim())
          .filter((cat): cat is string => Boolean(cat)),
      ),
    );
    return ["All", ...unique];
  }, [portfolioList]);

  const filteredPortfolios = useMemo(() => {
    if (selectedCategory === "All") return portfolioList;
    return portfolioList.filter(
      (item) => item.category?.trim() === selectedCategory,
    );
  }, [portfolioList, selectedCategory]);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface pt-36 pb-16 max-md:pt-28 max-md:pb-12">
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
              Portfolio
            </span>

            <h1 className="m-0 mb-4 font-heading text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
              Crafting digital{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                experiences that matter
              </span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-[1.08rem] leading-[1.65] text-body max-md:text-[1rem]">
              Production web platforms, mobile apps, and brand systems built to
              help ambitious teams launch faster and grow.
            </p>

            {/* Category Filter Bar */}
            {!isLoading && categories.length > 1 && (
              <div className="inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-[22px] border border-line bg-surface-card p-1.5 shadow-xs sm:rounded-full">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 sm:px-4 ${
                        isActive
                          ? "text-white"
                          : "text-heading hover:text-brand"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activePortfolioCategory"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-brand shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </motion.div>
        </Container>
      </section>

      {/* Portfolio Grid */}
      <section className="relative bg-white py-[clamp(48px,6vw,88px)]">
        <Container>
          {isLoading ? (
            <PortfolioLoading />
          ) : filteredPortfolios.length === 0 ? (
            <PortfolioEmpty />
          ) : (
            <>
              <div className="mb-6 flex items-center justify-between text-xs font-semibold text-subtle">
                <span>
                  Showing{" "}
                  <strong className="text-heading">
                    {filteredPortfolios.length}
                  </strong>{" "}
                  {filteredPortfolios.length === 1 ? "project" : "projects"}
                </span>
                {selectedCategory !== "All" && (
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("All")}
                    className="cursor-pointer font-semibold text-brand hover:underline"
                  >
                    Reset filter
                  </button>
                )}
              </div>

              <motion.div
                layout
                className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredPortfolios.map((project, index) => (
                    <PortfolioCard
                      key={project._id}
                      project={project}
                      index={index}
                      isDimmed={
                        hoveredId !== null && hoveredId !== project._id
                      }
                      onHoverChange={(hovered) =>
                        setHoveredId(hovered ? project._id : null)
                      }
                      onSelect={(proj) => {
                        setHoveredId(null);
                        setSelectedProject(proj);
                      }}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </Container>
      </section>

      {/* Shared-Element Quick-View Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-heading/60 p-3 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <motion.div
              layoutId={`portfolio-card-${selectedProject._id}`}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[22px] border border-line bg-surface-card shadow-2xl sm:max-h-[90vh] sm:rounded-[28px]"
            >
              {/* Preview Header Image with Live Scroll Peek on Hover */}
              <div className="group/preview relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-card-2 sm:aspect-[16/9]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover object-top transition-[object-position] duration-[3500ms] ease-linear group-hover/preview:object-bottom"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-heading/45 via-transparent to-transparent"
                />

                {/* Mini Live Scroll Track Indicator */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-16 right-4 bottom-4 z-10 hidden w-1 rounded-full bg-white/25 opacity-0 backdrop-blur-xs transition-opacity duration-300 group-hover/preview:opacity-100 lg:block"
                >
                  <span className="block h-1/3 w-full translate-y-0 rounded-full bg-white transition-transform duration-[3500ms] ease-linear group-hover/preview:translate-y-[200%]" />
                </div>

                <span className="pointer-events-none absolute bottom-3.5 left-4 hidden rounded-full bg-heading/65 px-3 py-1 text-[0.7rem] font-medium text-white/90 backdrop-blur-md transition-opacity duration-300 group-hover/preview:opacity-0 lg:inline-block">
                  Hover preview to scroll page
                </span>

                {selectedProject.category && (
                  <span className="absolute top-3 left-3 inline-flex max-w-[calc(100%-64px)] items-center truncate rounded-full border border-brand/20 bg-white/95 px-3 py-1 text-[11px] font-semibold text-brand shadow-md backdrop-blur-sm sm:top-4 sm:left-4 sm:px-3.5 sm:text-xs">
                    {selectedProject.category}
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close preview"
                  className="absolute top-3 right-3 grid size-9 cursor-pointer place-items-center rounded-full bg-white/95 text-heading shadow-md backdrop-blur-sm transition-colors duration-200 hover:bg-brand hover:text-white sm:top-4 sm:right-4 sm:size-10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Details */}
              <div className="overflow-y-auto p-5 sm:p-8">
                <h2
                  id="portfolio-modal-title"
                  className="m-0 mb-2.5 font-heading text-xl font-bold leading-[1.25] tracking-[-0.02em] text-heading sm:mb-3 sm:text-3xl"
                >
                  {selectedProject.title}
                </h2>

                <p className="mb-6 text-[0.94rem] leading-[1.68] text-body sm:mb-7 sm:text-[0.98rem]">
                  {selectedProject.description}
                </p>

                <div className="flex flex-col items-stretch gap-3 border-t border-line pt-5 sm:flex-row sm:flex-wrap sm:items-center sm:pt-6">
                  {selectedProject.url && (
                    <ActionButton
                      href={selectedProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      icon={<ExternalLink className="h-4 w-4" />}
                      className="w-full justify-center sm:w-auto"
                    >
                      Visit Live Site
                    </ActionButton>
                  )}
                  <ActionButton
                    href="/contact"
                    variant="outline"
                    className="w-full justify-center sm:w-auto"
                  >
                    Build Something Similar
                  </ActionButton>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTA />
    </>
  );
};

export default memo(PortfolioPage);
