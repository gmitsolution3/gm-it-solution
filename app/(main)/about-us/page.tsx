"use client";

import { animate, motion } from "motion/react";
import { memo, useEffect, useMemo, useState } from "react";

import AboutCeoSection from "@/components/aboutUs/AboutCeoSection";
import AboutChairmanSection from "@/components/aboutUs/AboutChairmanSection";
import AboutLoader from "@/components/aboutUs/AboutLoader";
import AboutTeamMembersSection from "@/components/aboutUs/AboutTeamMembersSection";
import { AboutValuesSection } from "@/components/aboutUs/AboutValuesSection";
import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";
import CTA from "@/components/home/CTA";
import { useFetch } from "@/hooks/swr/useFetch";

function AnimatedMetric({
  target,
  decimals = 0,
  suffix = "",
}: {
  target: number;
  decimals?: number;
  suffix?: string;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const controls = animate(0, target, {
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(latest),
    });
    return () => controls.stop();
  }, [target]);

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <>
      {formatted}
      {suffix}
    </>
  );
}

const highlights = [
  { target: 100, decimals: 0, suffix: "+", label: "Projects Delivered" },
  { target: 50, decimals: 0, suffix: "+", label: "Global Clients" },
  { target: 4.9, decimals: 1, suffix: "/5", label: "Average Rating" },
];

const AboutPageComponent = () => {
  const {
    data: teamMembersData,
    isLoading: isLoadingTeamMembers,
    isError: teamMembersError,
  } = useFetch("/team-members");

  const {
    data: leadershipMessageData,
    isLoading: isLoadingLeadership,
    isError: leadershipError,
  } = useFetch("/leadership-message");

  const isLoading = isLoadingTeamMembers || isLoadingLeadership;
  const hasError = teamMembersError || leadershipError;

  const leadershipMessages = leadershipMessageData?.data || [];

  const chairmanLeadershipMessage = useMemo(
    () =>
      leadershipMessages.find(
        (leader: any) => leader.role === "chairman",
      ),
    [leadershipMessages],
  );

  const ceoLeadershipMessage = useMemo(
    () =>
      leadershipMessages.find(
        (leader: any) => leader.role === "ceo",
      ),
    [leadershipMessages],
  );

  if (hasError) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-surface px-4 py-28">
        <Container>
          <div className="mx-auto max-w-md rounded-[28px] border border-line bg-surface-card p-8 text-center shadow-[0_12px_36px_-18px_rgba(11,25,44,0.14)]">
            <h2 className="m-0 mb-3 font-heading text-2xl font-bold text-danger">
              Error Loading Content
            </h2>
            <p className="mb-6 text-sm text-body">
              {teamMembersError?.message ||
                leadershipError?.message ||
                "Failed to load data. Please try again later."}
            </p>
            <ActionButton onClick={() => window.location.reload()}>
              Retry
            </ActionButton>
          </div>
        </Container>
      </section>
    );
  }

  if (isLoading) {
    return <AboutLoader />;
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-surface pt-36 pb-20 max-md:pt-28 max-md:pb-14">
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
              Who We Are
            </span>

            <h1 className="m-0 mb-4 font-heading text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
              Driving digital transformation at{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                global scale
              </span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-[1.08rem] leading-[1.65] text-body max-md:text-[1rem]">
              GM IT Solution is a leadership-driven technology firm delivering
              scalable, secure, and future-ready digital ecosystems for modern
              enterprises worldwide.
            </p>

            {/* Studio Proof Pills */}
            <div className="flex flex-wrap justify-center gap-3">
              {highlights.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: 0.15 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -2, scale: 1.03 }}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-4 py-1.5 text-xs font-semibold text-body shadow-xs"
                >
                  <strong className="font-heading text-sm font-extrabold tabular-nums text-brand">
                    <AnimatedMetric
                      target={item.target}
                      decimals={item.decimals}
                      suffix={item.suffix}
                    />
                  </strong>
                  <span>{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Chairman */}
      <AboutChairmanSection leadershipData={chairmanLeadershipMessage} />

      {/* CEO */}
      <AboutCeoSection leadershipData={ceoLeadershipMessage} />

      {/* Team Members */}
      <AboutTeamMembersSection teamMembers={teamMembersData?.data || []} />

      {/* Interactive Studio Values Manifesto */}
      <AboutValuesSection />

      {/* CTA */}
      <CTA />
    </>
  );
};

export default memo(AboutPageComponent);
