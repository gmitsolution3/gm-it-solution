"use client";

import { AnimatePresence, motion } from "motion/react";
import { memo, useMemo, useState } from "react";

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
              <div className="inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-full border border-line bg-surface-card p-1.5 shadow-xs">
                {categories.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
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
                className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {filteredPortfolios.map((project, index) => (
                    <PortfolioCard
                      key={project._id}
                      project={project}
                      index={index}
                    />
                  ))}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </Container>
      </section>

      <CTA />
    </>
  );
};

export default memo(PortfolioPage);
