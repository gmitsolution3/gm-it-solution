"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { memo } from "react";

import { Container } from "@/components/Container";
import { ITeamMember } from "@/types";
import { Linkedin } from "../ui/icons";

interface Props {
  teamMembers: ITeamMember[];
}

const AboutTeamMembersSectionComponent = ({ teamMembers }: Props) => {
  return (
    <section className="relative bg-white py-[clamp(64px,8vw,112px)]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-[clamp(40px,4.5vw,56px)] max-w-3xl text-center"
        >
          <span className="mb-4 inline-flex items-center text-[0.78rem] font-bold uppercase tracking-[0.14em] text-brand">
            Our Leadership
          </span>

          <h2 className="m-0 mb-4 font-heading text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
            The people behind{" "}
            <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
              the vision
            </span>
          </h2>

          <p className="mx-auto max-w-2xl text-[1.05rem] leading-[1.65] text-body">
            Meet the engineers, designers, and strategists driving quality and
            delivery at GM IT Solution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {teamMembers?.map((member, index) => (
            <motion.article
              key={member._id || index}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.08, 0.32),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group flex flex-col overflow-hidden rounded-[24px] border border-line bg-surface-card p-3 transition-shadow duration-300 hover:border-brand/35 hover:shadow-[0_24px_48px_-14px_rgba(12,108,171,0.18)]"
            >
              <div className="relative aspect-square overflow-hidden rounded-[18px] bg-card-2">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  className={`object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.07] ${
                    ["MD. Siam Hossain", "Kawsar Ahmed"].includes(member.name)
                      ? "object-center"
                      : "object-top"
                  }`}
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b192c]/65 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute right-3 bottom-3 left-3 flex translate-y-3 items-center justify-between rounded-xl border border-white/25 bg-white/92 px-3.5 py-2 text-xs font-semibold text-heading opacity-0 shadow-md backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 hover:text-brand"
                  >
                    <span>Connect on LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-brand" />
                  </a>
                )}
              </div>

              <div className="flex flex-1 items-center justify-between gap-3 px-2.5 pt-4 pb-2">
                <div className="min-w-0">
                  <h3 className="m-0 truncate font-heading text-[1.05rem] font-bold leading-snug text-heading transition-colors duration-200 group-hover:text-brand">
                    {member.name}
                  </h3>
                  <p className="m-0 mt-0.5 truncate text-xs font-medium text-subtle">
                    {member.role}
                  </p>
                </div>

                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-heading transition-all duration-300 group-hover:scale-105 hover:border-brand hover:bg-brand hover:text-white"
                    aria-label={`${member.name}'s LinkedIn profile`}
                  >
                    <Linkedin />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default memo(AboutTeamMembersSectionComponent);
