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

const AboutChairmanSectionComponent = ({ leadershipData }: Props) => {
  if (!leadershipData) return null;

  return (
    <section className="relative bg-white py-[clamp(56px,7vw,96px)]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="grid items-center gap-8 rounded-[30px] border border-line bg-surface-card p-6 shadow-[0_16px_44px_-22px_rgba(11,25,44,0.14)] sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-11"
        >
          {/* Portrait Column */}
          <div className="lg:col-span-5">
            <LeadershipPortrait
              src={leadershipData.image}
              alt="Chairman"
              roleTitle="Chairman"
              badge="Leadership"
            />
          </div>

          {/* Content & Video Column */}
          <div className="lg:col-span-7">
            <span className="mb-3 inline-flex items-center text-[0.75rem] font-bold uppercase tracking-[0.14em] text-brand">
              Leadership Message
            </span>

            <h2 className="m-0 mb-5 font-heading text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold leading-[1.16] tracking-[-0.025em] text-heading">
              Message from the{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                Chairman
              </span>
            </h2>

            {leadershipData.quote && (
              <motion.blockquote
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="mb-5 border-l-2 border-brand pl-5 font-serif text-[1.22rem] font-medium italic leading-[1.45] text-heading"
              >
                &ldquo;{leadershipData.quote}&rdquo;
              </motion.blockquote>
            )}

            <p className="mb-7 text-[1rem] leading-[1.7] text-body">
              {leadershipData.message}
            </p>

            {leadershipData.videoUrl && (
              <div className="overflow-hidden rounded-[18px] border border-line bg-surface shadow-sm">
                <iframe
                  className="aspect-video w-full"
                  src={getEmbedUrl(leadershipData.videoUrl)}
                  title="Chairman Message"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default memo(AboutChairmanSectionComponent);
