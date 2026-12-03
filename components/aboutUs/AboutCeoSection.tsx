"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { memo } from "react";

import { Container } from "@/components/Container";
import { ILeadershipMessage } from "@/types";
import { getEmbedUrl } from "@/utils";

interface Props {
  leadershipData?: ILeadershipMessage;
}

const AboutCeoSectionComponent = ({ leadershipData }: Props) => {
  if (!leadershipData) return null;

  return (
    <section className="relative bg-surface py-[clamp(56px,7vw,96px)]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-8 rounded-[30px] border border-line bg-surface-card p-6 shadow-[0_16px_44px_-22px_rgba(11,25,44,0.14)] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11"
        >
          {/* Content & Video Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <span className="mb-3 inline-flex items-center text-[0.75rem] font-bold uppercase tracking-[0.14em] text-brand">
              Strategic Vision
            </span>

            <h2 className="m-0 mb-5 font-heading text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold leading-[1.16] tracking-[-0.025em] text-heading">
              CEO&apos;s{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                Vision &amp; Direction
              </span>
            </h2>

            {leadershipData.quote && (
              <blockquote className="mb-5 border-l-2 border-brand pl-5 font-serif text-[1.22rem] font-medium italic leading-[1.45] text-heading">
                &ldquo;{leadershipData.quote}&rdquo;
              </blockquote>
            )}

            <p className="mb-7 text-[1rem] leading-[1.7] text-body">
              {leadershipData.message}
            </p>

            {leadershipData.videoUrl && (
              <div className="overflow-hidden rounded-[18px] border border-line bg-surface shadow-sm">
                <iframe
                  className="aspect-video w-full"
                  src={getEmbedUrl(leadershipData.videoUrl)}
                  title="CEO Message"
                  allowFullScreen
                />
              </div>
            )}
          </div>

          {/* Portrait Column */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <div className="relative mx-auto aspect-[4/4.3] max-w-md overflow-hidden rounded-[22px] border border-line bg-card-2 shadow-[0_16px_38px_-16px_rgba(11,25,44,0.2)]">
              <Image
                src={leadershipData.image}
                alt="CEO"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top transition-transform duration-700 ease-brand hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b192c]/80 via-[#0b192c]/15 to-transparent"
              />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-3">
                <div>
                  <span className="block text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#7dd3fc]">
                    GM IT Solution
                  </span>
                  <span className="font-heading text-lg font-bold leading-tight text-white">
                    Chief Executive Officer
                  </span>
                </div>
                <span className="rounded-full border border-white/25 bg-white/12 px-3 py-1 text-[0.7rem] font-semibold text-white/90 backdrop-blur-md">
                  Vision
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default memo(AboutCeoSectionComponent);
