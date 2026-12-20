"use client";

import { ArrowUpRight, Globe, Users } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { memo, useState } from "react";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";
import { ITeamMember } from "@/types";
import { Linkedin } from "../ui/icons";
import { WhatsAppAction } from "../ui/whatsapp-action";

interface Props {
  teamMembers: ITeamMember[];
}

const EASE = [0.22, 1, 0.36, 1] as const;

const AboutTeamMembersSectionComponent = ({ teamMembers }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Chunk into rows of up to 4 on desktop so the expanding strip always fits cleanly
  const rows: ITeamMember[][] = [];
  for (let i = 0; i < (teamMembers?.length ?? 0); i += 4) {
    rows.push(teamMembers.slice(i, i + 4));
  }

  return (
    <section className="relative bg-background py-[clamp(64px,8vw,112px)]">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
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

        {!teamMembers || teamMembers.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-[28px] border border-line bg-surface-card px-6 py-16 text-center shadow-[0_12px_36px_-18px_rgba(11,25,44,0.12)]">
            <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl border border-brand/20 bg-brand/[0.08] text-brand">
              <Users className="h-7 w-7" aria-hidden="true" />
            </div>
            <h3 className="m-0 mb-2 font-heading text-2xl font-bold text-heading">
              Team Profiles Coming Soon
            </h3>
            <p className="mx-auto mb-7 max-w-md text-sm leading-relaxed text-body">
              We&apos;re updating our leadership and engineering directory.
              Reach out anytime if you&apos;d like to connect with our team.
            </p>
            <ActionButton href="/contact">Get in Touch</ActionButton>
          </div>
        ) : (
          <>
            {/* Desktop: Interactive Expanding Studio Strip */}
            <div className="hidden space-y-5 lg:block">
          {rows.map((row, rowIdx) => (
            <div key={rowIdx} className="flex h-[460px] justify-center gap-4">
              {row.map((member, idxInRow) => {
                const globalIndex = rowIdx * 4 + idxInRow;
                const isActive = activeIndex === globalIndex;
                const isCenterCrop = [
                  "MD. Siam Hossain",
                  "Kawsar Ahmed",
                ].includes(member.name);

                return (
                  <article
                    key={member._id || globalIndex}
                    onMouseEnter={() => setActiveIndex(globalIndex)}
                    onFocus={() => setActiveIndex(globalIndex)}
                    tabIndex={0}
                    className={`group relative overflow-hidden rounded-[26px] border bg-card-2 outline-none transition-[flex-grow,max-width,border-color,box-shadow] duration-500 ease-brand ${
                      isActive
                        ? "max-w-[460px] flex-[1.75] border-brand/40 shadow-[0_26px_60px_-20px_rgba(12,108,171,0.28)]"
                        : "max-w-[290px] flex-[1] border-line hover:border-line-strong"
                    }`}
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      sizes="(max-width: 1280px) 50vw, 600px"
                      className={`object-cover transition-all duration-700 ease-brand ${
                        isActive
                          ? "scale-100 saturate-100"
                          : "scale-[1.03] saturate-[0.75]"
                      } ${isCenterCrop ? "object-center" : "object-[50%_20%]"}`}
                    />

                    {/* Scrim */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                        isActive
                          ? "bg-gradient-to-t from-[#0b192c]/85 via-[#0b192c]/20 to-transparent opacity-100"
                          : "bg-gradient-to-t from-[#0b192c]/75 via-[#0b192c]/15 to-transparent opacity-85"
                      }`}
                    />

                    {/* Index Badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider transition-colors duration-300 ${
                          isActive
                            ? "border-white/30 bg-white/15 text-white backdrop-blur-md"
                            : "border-white/20 bg-[#0b192c]/45 text-white/85 backdrop-blur-sm"
                        }`}
                      >
                        {String(globalIndex + 1).padStart(2, "0")}
                      </span>
                    </div>

                    {/* Top-right LinkedIn quick icon when active */}
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name}'s LinkedIn profile`}
                        className={`absolute top-4 right-4 grid size-10 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-all duration-300 hover:border-brand hover:bg-brand ${
                          isActive
                            ? "translate-y-0 opacity-100"
                            : "-translate-y-2 pointer-events-none opacity-0"
                        }`}
                      >
                        <Linkedin />
                      </a>
                    )}

                    {/* Collapsed Vertical-feel Footer */}
                    <div
                      className={`pointer-events-none absolute right-4 bottom-5 left-4 transition-all duration-300 ${
                        isActive
                          ? "translate-y-3 opacity-0"
                          : "translate-y-0 opacity-100"
                      }`}
                    >
                      <p className="m-0 truncate font-heading text-sm font-bold text-white">
                        {member.name}
                      </p>
                      <p className="m-0 mt-0.5 truncate text-[11px] font-medium text-white/75">
                        {member.role}
                      </p>
                    </div>

                    {/* Expanded Studio Info Overlay */}
                    <div
                      className={`absolute right-6 bottom-6 left-6 flex items-end justify-between gap-4 transition-all duration-500 ease-brand ${
                        isActive
                          ? "translate-y-0 opacity-100"
                          : "pointer-events-none translate-y-4 opacity-0"
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="inline-block rounded-full bg-brand/90 px-3 py-1 text-[11px] font-semibold tracking-wide text-white">
                          {member.role}
                        </span>
                        <h3 className="m-0 mt-2.5 truncate font-heading text-2xl font-bold tracking-[-0.02em] text-white">
                          {member.name}
                        </h3>
                      </div>

                      {(member.linkedin ||
                        member.facebook ||
                        member.whatsapp) && (
                        <div className="flex shrink-0 items-center gap-2">
                          {member.facebook && (
                            <a
                              href={member.facebook}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${member.name}'s Facebook profile`}
                              className="grid size-9 place-items-center rounded-full bg-surface-card text-heading shadow-md transition-colors duration-200 hover:bg-brand hover:text-white"
                            >
                              <Globe className="h-4 w-4" />
                            </a>
                          )}
                          {member.whatsapp && (
                            <WhatsAppAction
                              number={member.whatsapp}
                              iconOnly
                              className="grid size-9 place-items-center rounded-full bg-surface-card text-emerald-600 dark:text-emerald-400 shadow-md transition-colors duration-200 hover:bg-emerald-600 hover:text-white cursor-pointer"
                            />
                          )}
                          {member.linkedin && (
                            <a
                              href={member.linkedin}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-surface-card px-4 py-2 text-xs font-semibold text-heading shadow-md transition-colors duration-200 hover:bg-brand hover:text-white"
                            >
                              <span>LinkedIn</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ))}
        </div>

        {/* Mobile / Tablet Fallback Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:hidden">
          {teamMembers?.map((member, index) => {
            const isCenterCrop = ["MD. Siam Hossain", "Kawsar Ahmed"].includes(
              member.name
            );

            return (
              <article
                key={member._id || index}
                className="flex flex-col overflow-hidden rounded-[22px] border border-line bg-surface-card p-3"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[16px] bg-card-2">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className={`object-cover ${
                      isCenterCrop ? "object-center" : "object-top"
                    }`}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pt-3.5 pb-1.5">
                  <div className="min-w-0">
                    <h3 className="m-0 truncate font-heading text-base font-bold text-heading">
                      {member.name}
                    </h3>
                    <p className="m-0 mt-0.5 truncate text-xs font-medium text-subtle">
                      {member.role}
                    </p>
                  </div>
                  {(member.linkedin || member.facebook || member.whatsapp) && (
                    <div className="flex shrink-0 items-center gap-1.5">
                      {member.facebook && (
                        <a
                          href={member.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-heading hover:border-brand hover:bg-brand hover:text-white"
                          aria-label={`${member.name}'s Facebook profile`}
                        >
                          <Globe className="h-4 w-4" />
                        </a>
                      )}
                      {member.whatsapp && (
                        <WhatsAppAction
                          number={member.whatsapp}
                          iconOnly
                          className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-emerald-600 dark:text-emerald-400 hover:border-emerald-600 hover:bg-emerald-600 hover:text-white cursor-pointer"
                        />
                      )}
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="grid size-9 shrink-0 place-items-center rounded-full border border-line bg-surface text-heading hover:border-brand hover:bg-brand hover:text-white"
                          aria-label={`${member.name}'s LinkedIn profile`}
                        >
                          <Linkedin />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
            </div>
          </>
        )}
      </Container>
    </section>
  );
};

export default memo(AboutTeamMembersSectionComponent);
