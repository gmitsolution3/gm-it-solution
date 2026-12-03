"use client";

import { motion } from "motion/react";
import { memo } from "react";

import { LeadershipPortrait } from "@/components/aboutUs/LeadershipPortrait";
import { Container } from "@/components/Container";
import { ILeadershipMessage } from "@/types";
import { getEmbedUrl } from "@/utils";

interface Props {
  leadershipData?: ILeadershipMessage;
}

const AboutCeoSectionComponent = ({ leadershipData }: Props) => {
  if (!leadershipData) return null;

  return (
    <section className="relative bg-surface py-[clamp(44px,6vw,96px)]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid min-w-0 items-center gap-7 rounded-[22px] border border-line bg-surface-card p-4 shadow-[0_16px_44px_-22px_rgba(11,25,44,0.14)] sm:gap-8 sm:rounded-[30px] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11"
        >
          {/* Content & Video Column */}
          <div className="order-2 min-w-0 lg:order-1 lg:col-span-7">
            <span className="mb-3 inline-flex items-center text-[0.75rem] font-bold uppercase tracking-[0.14em] text-brand">
              Strategic Vision
            </span>

            <h2 className="m-0 mb-4 font-heading text-[clamp(1.6rem,2.8vw,2.45rem)] font-bold leading-[1.16] tracking-[-0.025em] text-heading sm:mb-5">
              CEO&apos;s{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                Vision &amp; Direction
              </span>
            </h2>

            {leadershipData.quote && (
              <motion.blockquote
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mb-5 border-l-2 border-brand pl-4 font-serif text-[1.08rem] font-medium italic leading-[1.45] text-heading sm:pl-5 sm:text-[1.22rem]"
              >
                &ldquo;{leadershipData.quote}&rdquo;
              </motion.blockquote>
            )}

            <p className="mb-6 text-[0.96rem] leading-[1.7] text-body sm:mb-7 sm:text-[1rem]">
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
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-5">
            <LeadershipPortrait
              src={leadershipData.image}
              alt="CEO"
              roleTitle="Chief Executive Officer"
              badge="Vision"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default memo(AboutCeoSectionComponent);
