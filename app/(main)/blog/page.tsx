"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Search,
  User,
} from "lucide-react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { memo, useMemo, useState } from "react";

import { ActionButton } from "@/components/ActionButton";
import BlogLoader from "@/components/blog/BlogLoader";
import { Container } from "@/components/Container";
import CTA from "@/components/home/CTA";
import { useFetch } from "@/hooks/swr/useFetch";
import { IBlog } from "@/types";
import { formatDate } from "@/utils";

const BlogPageComponent = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visiblePosts, setVisiblePosts] = useState(8);
  const [activePostId, setActivePostId] = useState<string | null>(null);
  const [hoveredPost, setHoveredPost] = useState<IBlog | null>(null);

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const previewX = useSpring(cursorX, { stiffness: 340, damping: 28, mass: 0.55 });
  const previewY = useSpring(cursorY, { stiffness: 340, damping: 28, mass: 0.55 });

  const { data: blogData, isLoading, isError } = useFetch("/blogs");

  const allPosts: IBlog[] = blogData?.data || [];

  const categories = useMemo(
    () => ["All", ...new Set(allPosts.map((post) => post.category))],
    [allPosts],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesFilter = (post: IBlog) => {
    const matchesCat =
      activeCategory === "All" || post.category === activeCategory;
    if (!matchesCat) return false;
    if (!normalizedQuery) return true;
    return (
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.author.toLowerCase().includes(normalizedQuery) ||
      post.category.toLowerCase().includes(normalizedQuery)
    );
  };

  const matchingPosts = useMemo(() => {
    const filtered = allPosts.filter(matchesFilter);
    return [
      ...filtered.filter((p) => p.featured),
      ...filtered.filter((p) => !p.featured),
    ];
  }, [allPosts, activeCategory, normalizedQuery]);

  const visiblePostsData = useMemo(
    () => matchingPosts.slice(0, visiblePosts),
    [matchingPosts, visiblePosts],
  );

  const hasMorePosts = visiblePosts < matchingPosts.length;

  const previewPost = useMemo(
    () =>
      visiblePostsData.find((p) => p._id === activePostId) ||
      visiblePostsData[0] ||
      null,
    [visiblePostsData, activePostId],
  );

  const getCategoryCount = (category: string) => {
    if (category === "All") return allPosts.length;
    return allPosts.filter((post) => post.category === category).length;
  };

  if (isLoading) {
    return <BlogLoader />;
  }

  if (isError) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-surface px-4 py-28">
        <Container>
          <div className="mx-auto max-w-md rounded-[28px] border border-line bg-surface-card p-8 text-center shadow-[0_12px_36px_-18px_rgba(11,25,44,0.14)]">
            <h2 className="m-0 mb-3 font-heading text-2xl font-bold text-danger">
              Error Loading Blog Posts
            </h2>
            <p className="mb-6 text-sm text-body">
              Failed to load blog posts. Please try again later.
            </p>
            <ActionButton onClick={() => window.location.reload()}>
              Retry
            </ActionButton>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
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
              Blog &amp; Insights
            </span>

            <h1 className="m-0 mb-4 font-heading text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
              Latest{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                articles &amp; notes
              </span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-[1.08rem] leading-[1.65] text-body max-md:text-[1rem]">
              Engineering deep-dives, product design patterns, and practical
              insights from our team.
            </p>

            {/* Search + Category Filter Bar */}
            <div className="mx-auto flex max-w-2xl flex-col items-center gap-4">
              <div className="relative w-full max-w-md">
                <Search
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-subtle"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setVisiblePosts(6);
                  }}
                  placeholder="Search articles, topics, or authors..."
                  aria-label="Search blog articles"
                  className="w-full rounded-full border border-line bg-surface-card py-2.5 pr-4 pl-10 text-sm text-heading placeholder:text-subtle shadow-xs transition-colors focus:border-brand focus:outline-none"
                />
              </div>

              {categories.length > 1 && (
                <div className="inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-[22px] border border-line bg-surface-card p-1.5 shadow-xs sm:rounded-full">
                  {categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => {
                          setActiveCategory(category);
                          setVisiblePosts(6);
                        }}
                        className={`relative cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold transition-colors duration-200 sm:px-4 sm:text-xs ${
                          isActive
                            ? "text-white"
                            : "text-heading hover:text-brand"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeBlogCategory"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 rounded-full bg-brand shadow-xs"
                          />
                        )}
                        <span className="relative z-10">
                          {category} ({getCategoryCount(category)})
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Split Sticky Reader + Editorial Index with Floating Preview */}
      <section className="relative bg-white py-[clamp(48px,6vw,88px)]">
        <Container>
          {allPosts.length > 0 ? (
            visiblePostsData.length > 0 && previewPost ? (
              <div className="grid min-w-0 items-start gap-8 lg:grid-cols-12 lg:gap-10">
                {/* Left Sticky Reader Spotlight (from #2) */}
                <div className="hidden lg:sticky lg:top-28 lg:col-span-5 lg:block">
                  <div className="overflow-hidden rounded-[28px] border border-line bg-surface-card p-4 shadow-[0_18px_48px_-22px_rgba(11,25,44,0.14)]">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-card-2">
                      <AnimatePresence mode="sync" initial={false}>
                        <motion.div
                          key={previewPost._id}
                          initial={{
                            clipPath: "inset(100% 0% 0% 0%)",
                            scale: 1.06,
                          }}
                          animate={{
                            clipPath: "inset(0% 0% 0% 0%)",
                            scale: 1,
                          }}
                          exit={{ opacity: 0.9 }}
                          transition={{
                            duration: 0.42,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="absolute inset-0 will-change-transform"
                        >
                          <Image
                            src={previewPost.image}
                            alt={previewPost.title}
                            fill
                            sizes="42vw"
                            className="object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>
                      <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2">
                        <span className="rounded-full border border-brand/20 bg-white/95 px-3 py-1 text-xs font-semibold text-brand shadow-sm backdrop-blur-sm">
                          {previewPost.category}
                        </span>
                        {previewPost.featured && (
                          <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-white shadow-sm">
                            Featured
                          </span>
                        )}
                      </div>
                    </div>

                    <motion.div
                      key={previewPost._id}
                      initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="px-2 pt-5 pb-2"
                    >
                      <h2 className="m-0 mb-3 min-h-[3.75rem] line-clamp-2 font-heading text-2xl font-bold leading-[1.25] tracking-[-0.02em] text-heading">
                        {previewPost.title}
                      </h2>

                      <p className="mb-5 min-h-[4.25rem] line-clamp-3 text-sm leading-[1.7] text-body">
                        {previewPost.excerpt}
                      </p>

                      <div className="mb-6 flex flex-wrap items-center gap-4 border-t border-line pt-4 text-xs font-medium text-subtle">
                        <span className="inline-flex items-center gap-1.5 text-heading">
                          <User className="h-3.5 w-3.5 text-brand" />
                          {previewPost.author}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(previewPost.date)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {previewPost.readTime}
                        </span>
                      </div>

                      <ActionButton
                        href={`/blog/${previewPost._id}`}
                        icon={<ArrowRight className="h-4 w-4" />}
                      >
                        Read Article
                      </ActionButton>
                    </motion.div>
                  </div>
                </div>

                {/* Right Editorial Publication Index + Floating Preview (from #1) */}
                <div
                  onMouseMove={(e) => {
                    cursorX.set(e.clientX + 24);
                    cursorY.set(e.clientY - 88);
                  }}
                  onMouseLeave={() => setHoveredPost(null)}
                  className="relative min-w-0 lg:col-span-7"
                >
                  <div className="divide-y divide-line border-y border-line">
                    <AnimatePresence mode="popLayout">
                      {visiblePostsData.map((post, index) => {
                        const num = (index + 1).toString().padStart(2, "0");
                        const isSelected = previewPost._id === post._id;

                        return (
                          <motion.article
                            key={post._id}
                            layout
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{
                              duration: 0.25,
                              delay: Math.min(index * 0.04, 0.2),
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            <Link
                              href={`/blog/${post._id}`}
                              onMouseEnter={(e) => {
                                cursorX.set(e.clientX + 24);
                                cursorY.set(e.clientY - 88);
                                setActivePostId(post._id);
                                setHoveredPost(post);
                              }}
                              onFocus={() => setActivePostId(post._id)}
                              className={`group relative flex items-center gap-3 py-4 transition-colors duration-200 sm:gap-5 sm:px-4 sm:py-6 ${
                                isSelected
                                  ? "lg:bg-surface/75"
                                  : "hover:bg-surface/50"
                              }`}
                            >
                              {isSelected && (
                                <motion.span
                                  layoutId="activeBlogReaderBar"
                                  transition={{
                                    type: "spring",
                                    stiffness: 360,
                                    damping: 30,
                                  }}
                                  className="absolute inset-y-3 left-0 hidden w-1 rounded-r-full bg-brand lg:block"
                                />
                              )}

                              {/* Mobile/Tablet Thumbnail */}
                              <div className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-card-2 sm:size-20 lg:hidden">
                                <Image
                                  src={post.image}
                                  alt={post.title}
                                  fill
                                  sizes="80px"
                                  className="object-cover"
                                />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="mb-1.5 flex flex-wrap items-center gap-2 text-xs font-semibold">
                                  <span className="font-heading font-extrabold text-brand">
                                    {num}
                                  </span>
                                  <span className="text-subtle">·</span>
                                  <span className="text-heading">
                                    {post.category}
                                  </span>
                                  {post.featured && (
                                    <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[0.68rem] font-bold text-brand">
                                      Featured
                                    </span>
                                  )}
                                  <span className="text-subtle">·</span>
                                  <span className="font-normal text-subtle">
                                    {post.readTime}
                                  </span>
                                </div>

                                <h3
                                  className={`m-0 mb-1 font-heading text-base font-bold leading-snug tracking-[-0.02em] transition-all duration-300 ease-brand sm:text-xl lg:group-hover:translate-x-1.5 ${
                                    isSelected
                                      ? "lg:text-brand text-heading"
                                      : "text-heading group-hover:text-brand"
                                  }`}
                                >
                                  {post.title}
                                </h3>

                                <p className="m-0 line-clamp-1 text-xs text-body transition-transform duration-300 ease-brand sm:text-sm lg:group-hover:translate-x-1.5">
                                  {post.excerpt}
                                </p>
                              </div>

                              <span
                                className={`grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300 group-hover:scale-110 group-hover:rotate-12 sm:size-9 ${
                                  isSelected
                                    ? "lg:border-brand lg:bg-brand lg:text-white border-line bg-surface-card text-heading"
                                    : "border-line bg-surface-card text-heading group-hover:border-brand group-hover:bg-brand group-hover:text-white"
                                }`}
                              >
                                <ArrowUpRight className="h-4 w-4" />
                              </span>
                            </Link>
                          </motion.article>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Floating Cursor Mini Preview Card (Desktop, stays mounted to avoid flash) */}
                  <motion.div
                    aria-hidden="true"
                    style={{ x: previewX, y: previewY }}
                    initial={false}
                    animate={{
                      opacity: hoveredPost ? 1 : 0,
                      scale: hoveredPost ? 1 : 0.9,
                    }}
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none fixed top-0 left-0 z-40 hidden w-[210px] overflow-hidden rounded-2xl border border-line-strong bg-surface-card p-1.5 shadow-[0_24px_54px_-12px_rgba(11,25,44,0.32)] lg:block"
                  >
                    {hoveredPost && (
                      <>
                        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-card-2">
                          <Image
                            src={hoveredPost.image}
                            alt=""
                            fill
                            sizes="210px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex items-center justify-between px-2 py-1.5 text-[0.68rem] font-semibold text-heading">
                          <span className="truncate text-brand">
                            {hoveredPost.category}
                          </span>
                          <span className="shrink-0 text-subtle">
                            {hoveredPost.readTime}
                          </span>
                        </div>
                      </>
                    )}
                  </motion.div>

                  {hasMorePosts && (
                    <div className="mt-8 flex justify-center lg:justify-start">
                      <ActionButton
                        variant="outline"
                        onClick={() => setVisiblePosts((prev) => prev + 8)}
                        icon={<ArrowRight className="h-4 w-4" />}
                      >
                        Load More Articles
                      </ActionButton>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-md rounded-[24px] border border-line bg-surface-card p-10 text-center">
                <BookOpen className="mx-auto mb-3 h-8 w-8 text-brand" />
                <p className="m-0 mb-4 text-base font-medium text-heading">
                  No matching articles found.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("All");
                    setSearchQuery("");
                  }}
                  className="cursor-pointer text-sm font-semibold text-brand hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )
          ) : (
            <div className="mx-auto max-w-md rounded-[28px] border border-line bg-surface-card px-6 py-16 text-center">
              <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl border border-brand/20 bg-brand/[0.08] text-brand">
                <BookOpen className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="m-0 mb-2 font-heading text-xl font-bold text-heading">
                No Articles Yet
              </h3>
              <p className="m-0 text-sm text-body">
                No blog posts available at the moment. Check back soon!
              </p>
            </div>
          )}
        </Container>
      </section>

      <CTA />
    </>
  );
};

export default memo(BlogPageComponent);
