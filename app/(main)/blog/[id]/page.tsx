"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Share2,
  User,
} from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";
import CTA from "@/components/home/CTA";
import { useFetch } from "@/hooks/swr/useFetch";
import { IBlog } from "@/types";
import { formatDate } from "@/utils";

export default function BlogDetailPage() {
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  const [copied, setCopied] = useState(false);

  const {
    data: postResponse,
    isLoading,
    isError,
  } = useFetch(id ? `/blogs/${id}` : null);
  const { data: allBlogsResponse } = useFetch("/blogs");

  const post = postResponse?.data as IBlog | undefined;

  const relatedPosts = useMemo(() => {
    const all = (allBlogsResponse?.data || []) as IBlog[];
    if (!post) return [];
    const others = all.filter((item) => item._id !== post._id);
    const sameCategory = others.filter(
      (item) => item.category === post.category,
    );
    return (sameCategory.length > 0 ? sameCategory : others).slice(0, 2);
  }, [allBlogsResponse, post]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted environments
    }
  };

  if (isLoading) {
    return (
      <section className="bg-surface pt-36 pb-24 max-md:pt-28">
        <Container>
          <div className="animate-pulse space-y-8">
            <div className="space-y-4">
              <div className="h-4 w-32 rounded-full bg-card-2" />
              <div className="h-12 w-3/4 rounded-xl bg-card-2" />
              <div className="h-6 w-1/2 rounded-lg bg-surface-card" />
            </div>
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="h-64 rounded-[24px] bg-surface-card lg:col-span-4" />
              <div className="space-y-4 lg:col-span-8">
                <div className="aspect-[16/9] rounded-[26px] bg-card-2" />
                <div className="h-4 w-full rounded bg-card-2" />
                <div className="h-4 w-5/6 rounded bg-card-2" />
              </div>
            </div>
          </div>
        </Container>
      </section>
    );
  }

  if (isError || !post) {
    return (
      <section className="flex min-h-[75vh] items-center justify-center bg-surface px-4 py-28">
        <Container>
          <div className="mx-auto max-w-md rounded-[28px] border border-line bg-surface-card p-8 text-center shadow-[0_14px_40px_-20px_rgba(11,25,44,0.14)]">
            <div className="mx-auto mb-4 grid size-14 place-items-center rounded-2xl border border-brand/20 bg-brand/[0.08] text-brand">
              <BookOpen className="h-6 w-6" aria-hidden="true" />
            </div>
            <h1 className="m-0 mb-2 font-heading text-2xl font-bold text-heading">
              Article Not Found
            </h1>
            <p className="mb-6 text-sm leading-relaxed text-body">
              This blog post may have been moved or removed. Explore our other
              articles instead.
            </p>
            <ActionButton href="/blog" icon={<ArrowLeft className="h-4 w-4" />}>
              Back to Blog
            </ActionButton>
          </div>
        </Container>
      </section>
    );
  }

  const isHtmlContent = /<[a-z][\s\S]*>/i.test(post.content || "");

  return (
    <>
      {/* Top Reading Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: readingProgress }}
        className="fixed top-0 right-0 left-0 z-50 h-[3px] origin-left bg-brand"
      />

      <article className="overflow-x-clip">
        {/* Editorial Hero Header */}
        <section className="relative overflow-hidden bg-surface pt-36 pb-14 max-md:pt-28 max-md:pb-10">
          <span
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[length:64px_64px] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_30%,#000_25%,transparent_80%)]"
            aria-hidden="true"
          />

          <Container className="relative z-10">
            <div className="max-w-4xl">
              <Link
                href="/blog"
                className="mb-7 inline-flex items-center gap-2 text-xs font-semibold text-heading transition-colors hover:text-brand"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to all articles
              </Link>

              <div className="mb-5 flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-brand/20 bg-surface-card px-3.5 py-1 text-xs font-semibold text-brand">
                  {post.category}
                </span>
                {post.featured && (
                  <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-white">
                    Featured Story
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-subtle">
                  <Clock className="h-3.5 w-3.5" />
                  {post.readTime}
                </span>
              </div>

              <h1 className="m-0 mb-5 break-words font-heading text-[clamp(2rem,4.2vw,3.35rem)] font-bold leading-[1.13] tracking-[-0.025em] text-heading [overflow-wrap:anywhere]">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="m-0 max-w-3xl break-words border-l-2 border-brand pl-4 font-serif text-[1.08rem] italic leading-[1.55] text-body [overflow-wrap:anywhere] sm:pl-5 sm:text-[1.22rem]">
                  {post.excerpt}
                </p>
              )}
            </div>
          </Container>
        </section>

        {/* Two-Column Editorial Reading Layout */}
        <section className="bg-white py-[clamp(36px,5vw,80px)]">
          <Container>
            <div className="grid min-w-0 items-start gap-8 lg:grid-cols-12 lg:gap-12">
              {/* Left Sticky Author & Article Meta Sidebar (appears below article on mobile/tablet) */}
              <aside className="order-2 min-w-0 lg:sticky lg:top-28 lg:order-1 lg:col-span-4">
                <div className="rounded-[22px] border border-line bg-surface-card p-5 shadow-[0_14px_38px_-20px_rgba(11,25,44,0.12)] sm:rounded-[24px] sm:p-6">
                  <div className="mb-5 flex items-center gap-3.5 border-b border-line pb-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand/10 font-heading text-base font-bold text-brand">
                      {post.author?.charAt(0)?.toUpperCase() || (
                        <User className="h-5 w-5" />
                      )}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate font-heading text-base font-bold text-heading">
                        {post.author}
                      </span>
                      <span className="block text-xs font-medium text-subtle">
                        GM IT Editorial Team
                      </span>
                    </div>
                  </div>

                  <dl className="m-0 mb-6 space-y-3 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-subtle">
                        <Calendar className="h-3.5 w-3.5" />
                        Published
                      </dt>
                      <dd className="m-0 font-semibold text-heading">
                        {formatDate(post.date)}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="inline-flex items-center gap-1.5 text-subtle">
                        <Clock className="h-3.5 w-3.5" />
                        Reading time
                      </dt>
                      <dd className="m-0 font-semibold text-heading">
                        {post.readTime}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <dt className="text-subtle">Topic</dt>
                      <dd className="m-0 font-semibold text-brand">
                        {post.category}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-col gap-2.5 border-t border-line pt-5">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-heading transition-colors hover:border-brand/40 hover:text-brand"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-success" />
                          Link Copied
                        </>
                      ) : (
                        <>
                          <Share2 className="h-3.5 w-3.5" />
                          Share Article
                        </>
                      )}
                    </button>
                    <Link
                      href="/blog"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold text-subtle transition-colors hover:text-heading"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      All Articles
                    </Link>
                  </div>
                </div>
              </aside>

              {/* Right Cover & Article Body */}
              <div className="order-1 min-w-0 lg:order-2 lg:col-span-8">
                {post.image && (
                  <div className="mb-8 overflow-hidden rounded-[20px] border border-line bg-surface-card p-2 shadow-[0_18px_48px_-22px_rgba(11,25,44,0.16)] sm:mb-10 sm:rounded-[26px] sm:p-2.5">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-[14px] bg-card-2 sm:rounded-[18px]">
                      <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 66vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                )}

                {isHtmlContent ? (
                  <div
                    className="break-words text-[0.98rem] leading-[1.82] text-body [overflow-wrap:anywhere] sm:text-[1.05rem] sm:leading-[1.85] [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-brand [&_blockquote]:pl-4 [&_blockquote]:font-serif [&_blockquote]:text-lg [&_blockquote]:italic [&_blockquote]:text-heading sm:[&_blockquote]:pl-5 sm:[&_blockquote]:text-xl [&_h2]:mt-8 [&_h2]:mb-3.5 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-heading sm:[&_h2]:mt-10 sm:[&_h2]:mb-4 sm:[&_h2]:text-2xl [&_h3]:mt-7 [&_h3]:mb-3 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-heading sm:[&_h3]:mt-8 sm:[&_h3]:text-xl [&_img]:h-auto [&_img]:max-w-full [&_img]:rounded-xl [&_li]:mb-2 [&_ol]:mb-6 [&_ol]:list-decimal [&_ol]:pl-5 sm:[&_ol]:pl-6 [&_p]:mb-5 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-surface [&_pre]:p-4 [&_strong]:font-semibold [&_strong]:text-heading [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_ul]:mb-6 [&_ul]:list-disc [&_ul]:pl-5 sm:[&_ul]:pl-6"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                  />
                ) : (
                  <div className="space-y-5 break-words text-[0.98rem] leading-[1.82] text-body [overflow-wrap:anywhere] sm:text-[1.05rem] sm:leading-[1.85]">
                    {(post.content || "")
                      .split(/\n{2,}/)
                      .filter(Boolean)
                      .map((paragraph, idx) => (
                        <p key={idx} className="m-0 whitespace-pre-line">
                          {paragraph}
                        </p>
                      ))}
                  </div>
                )}

                {/* Inline Project Callout */}
                <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-[20px] border border-line bg-surface p-5 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:rounded-[22px] sm:p-6">
                  <div>
                    <span className="block text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand">
                      Need engineering support?
                    </span>
                    <p className="m-0 mt-1 font-heading text-base font-bold text-heading sm:text-lg">
                      Let&apos;s turn these ideas into your next product launch.
                    </p>
                  </div>
                  <ActionButton
                    href="/contact"
                    icon={<ArrowRight className="h-4 w-4" />}
                    className="w-full justify-center sm:w-auto"
                  >
                    Start a Project
                  </ActionButton>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            {relatedPosts.length > 0 && (
              <div className="mt-14 border-t border-line pt-10 sm:mt-16 sm:pt-12">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="m-0 font-heading text-xl font-bold text-heading sm:text-2xl">
                    Continue Reading
                  </h2>
                  <Link
                    href="/blog"
                    className="text-xs font-semibold text-brand hover:underline"
                  >
                    View all articles
                  </Link>
                </div>

                <div className="grid min-w-0 gap-5 sm:gap-6 md:grid-cols-2">
                  {relatedPosts.map((item) => (
                    <Link
                      key={item._id}
                      href={`/blog/${item._id}`}
                      className="group grid min-w-0 overflow-hidden rounded-[20px] border border-line bg-surface-card p-3 transition-colors hover:border-brand/40 sm:grid-cols-12 sm:gap-4 sm:rounded-[22px]"
                    >
                      <div className="relative aspect-[16/10] min-w-0 overflow-hidden rounded-[14px] bg-card-2 sm:col-span-5 sm:aspect-auto sm:min-h-[150px]">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="object-cover transition-transform duration-500 ease-brand group-hover:scale-[1.05]"
                        />
                      </div>
                      <div className="flex min-w-0 flex-col justify-between p-2.5 sm:col-span-7 sm:p-3">
                        <div>
                          <span className="mb-1.5 inline-block text-xs font-semibold text-brand">
                            {item.category} · {item.readTime}
                          </span>
                          <h3 className="m-0 mb-1.5 line-clamp-2 font-heading text-base font-bold leading-snug text-heading transition-colors group-hover:text-brand sm:text-lg">
                            {item.title}
                          </h3>
                          <p className="m-0 line-clamp-2 text-xs leading-relaxed text-body">
                            {item.excerpt}
                          </p>
                        </div>

                        <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-heading group-hover:text-brand">
                          Read Article
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </Container>
        </section>
      </article>

      <CTA />
    </>
  );
}
