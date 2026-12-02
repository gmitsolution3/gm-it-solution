"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";
import CTA from "@/components/home/CTA";
import { servicesData } from "@/data/services";

export default function ServicesPage() {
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
              Our Services
            </span>

            <h1 className="m-0 mb-4 font-heading text-[clamp(2.2rem,4.6vw,3.8rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
              Solutions that{" "}
              <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
                drive real growth
              </span>
            </h1>

            <p className="mx-auto mb-8 max-w-2xl text-[1.08rem] leading-[1.65] text-body max-md:text-[1rem]">
              End-to-end engineering, product design, and growth systems
              crafted around measurable business outcomes.
            </p>

            {/* Quick-jump capability pills */}
            <div className="flex flex-wrap justify-center gap-2">
              {servicesData.map((service, idx) => (
                <a
                  key={`jump-${service.id}`}
                  href={`#${service.id}`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-3.5 py-1.5 text-xs font-semibold text-heading shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand"
                >
                  <span className="text-[0.7rem] font-bold text-brand">
                    {(idx + 1).toString().padStart(2, "0")}
                  </span>
                  {service.title}
                </a>
              ))}
            </div>
          </motion.div>
        </Container>
      </section>

      {/* Service Showcase Cards */}
      <section className="relative bg-white py-[clamp(56px,7vw,96px)]">
        <Container>
          <div className="space-y-12 lg:space-y-16">
            {servicesData.map((service, index) => {
              const isEven = index % 2 === 0;
              const num = (index + 1).toString().padStart(2, "0");
              const total = servicesData.length.toString().padStart(2, "0");

              return (
                <motion.article
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  onMouseMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty(
                      "--spot-x",
                      `${e.clientX - rect.left}px`,
                    );
                    e.currentTarget.style.setProperty(
                      "--spot-y",
                      `${e.clientY - rect.top}px`,
                    );
                  }}
                  className="group relative scroll-mt-28 overflow-hidden rounded-[30px] border border-line bg-surface-card shadow-[0_16px_44px_-22px_rgba(11,25,44,0.14)] transition-all duration-300 hover:border-brand/40 hover:shadow-[0_28px_64px_-22px_rgba(8,111,179,0.22)]"
                >
                  {/* Animated top accent beam */}
                  <div
                    aria-hidden="true"
                    className="h-[3px] w-0 bg-[linear-gradient(90deg,var(--primary),var(--hl),transparent)] transition-all duration-500 ease-brand group-hover:w-full"
                  />

                  {/* Cursor spotlight */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(480px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(8,111,179,0.065), transparent 70%)",
                    }}
                  />

                  {/* Giant watermark index */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -bottom-6 font-heading text-[8.5rem] font-extrabold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1.5px_var(--line-strong)] opacity-60 transition-all duration-500 group-hover:[-webkit-text-stroke:1.5px_rgba(8,111,179,0.25)] max-md:hidden ${
                      isEven ? "right-8" : "left-8"
                    }`}
                  >
                    {num}
                  </span>

                  <div className="relative z-10 p-6 sm:p-8 lg:p-11">
                    {/* Top Architectural Meta Bar */}
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5 max-md:mb-6 max-md:pb-4">
                      <div className="flex items-center gap-3">
                        <span className="grid size-11 place-items-center rounded-2xl border border-brand/20 bg-brand/[0.08] text-brand transition-all duration-300 group-hover:scale-105 group-hover:bg-brand group-hover:text-white group-hover:shadow-brand">
                          <service.icon
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </span>
                        <div>
                          <span className="block text-[0.7rem] font-bold uppercase tracking-[0.14em] text-brand">
                            Capability {num} / {total}
                          </span>
                          <span className="text-xs font-medium text-subtle">
                            Dedicated Senior Engineering &amp; Delivery
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-heading">
                          <span className="size-1.5 rounded-full bg-success" />
                          Available for new projects
                        </span>
                      </div>
                    </div>

                    {/* Main Split Grid */}
                    <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
                      {/* Content Column */}
                      <div
                        className={`lg:col-span-6 ${!isEven ? "lg:order-2" : ""}`}
                      >
                        <h2 className="m-0 mb-3 font-heading text-[clamp(1.65rem,2.7vw,2.3rem)] font-bold leading-[1.18] tracking-[-0.025em] text-heading transition-colors duration-200 group-hover:text-brand">
                          {service.title}
                        </h2>

                        <p className="mb-7 text-[1.02rem] leading-[1.68] text-body">
                          {service.description}
                        </p>

                        {/* Deliverables */}
                        <div className="mb-7">
                          <span className="mb-3 block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-subtle">
                            What&apos;s Included
                          </span>
                          <div className="grid gap-2.5 sm:grid-cols-2">
                            {service.features.map((feature) => (
                              <div
                                key={feature}
                                className="flex items-center gap-2.5 rounded-xl border border-line/70 bg-surface/80 px-3.5 py-2.5 text-[0.86rem] font-medium text-heading transition-all duration-200 group-hover:border-brand/20"
                              >
                                <CheckCircle2
                                  className="h-4 w-4 shrink-0 text-brand"
                                  aria-hidden="true"
                                />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tech Stack */}
                        <div className="mb-8">
                          <span className="mb-3 block text-[0.72rem] font-bold uppercase tracking-[0.12em] text-subtle">
                            Core Stack &amp; Tooling
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {service.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-full border border-line bg-card-2 px-3 py-1 text-xs font-semibold text-heading transition-colors duration-200 group-hover:border-brand/25"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-5">
                          <ActionButton
                            href="/contact"
                            icon={<ArrowRight className="h-4 w-4" />}
                          >
                            Start a Project
                          </ActionButton>
                          <Link
                            href="/portfolio"
                            className="inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-heading transition-colors duration-200 hover:text-brand"
                          >
                            Explore live work
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>

                      {/* Studio Browser Visual Showcase Column */}
                      <div
                        className={`relative lg:col-span-6 ${!isEven ? "lg:order-1" : ""}`}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute -inset-4 rounded-[32px] bg-[radial-gradient(circle_at_50%_50%,rgba(34,158,218,0.14),transparent_70%)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100"
                        />

                        <div className="relative overflow-hidden rounded-[22px] border border-line-strong/70 bg-surface p-2.5 shadow-[0_20px_48px_-18px_rgba(11,25,44,0.18)] transition-transform duration-500 ease-brand group-hover:-translate-y-1">
                          {/* Mini Studio Window Chrome */}
                          <div className="mb-2.5 flex items-center justify-between gap-3 px-2 pt-0.5">
                            <div
                              className="flex items-center gap-1.5"
                              aria-hidden="true"
                            >
                              <span className="size-2.5 rounded-full bg-danger/60" />
                              <span className="size-2.5 rounded-full bg-amber-400/75" />
                              <span className="size-2.5 rounded-full bg-success/70" />
                            </div>
                            <span className="truncate rounded-full border border-line bg-surface-card px-3 py-0.5 text-[0.7rem] font-medium text-subtle">
                              gmit.dev/services/{service.id}
                            </span>
                            <span className="text-[0.7rem] font-bold text-brand">
                              {num}
                            </span>
                          </div>

                          {/* Preview Image */}
                          <div className="relative aspect-[16/11] overflow-hidden rounded-[15px] border border-line bg-card-2">
                            <Image
                              src={service.image}
                              alt={`${service.title} preview`}
                              fill
                              sizes="(max-width: 1024px) 100vw, 48vw"
                              className="object-cover transition-transform duration-700 ease-brand group-hover:scale-[1.06]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-heading/65 via-heading/10 to-transparent"
                            />

                            {/* Floating Glass Telemetry Overlay */}
                            <div className="absolute right-3 bottom-3 left-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/25 bg-white/92 px-3.5 py-2.5 text-xs font-semibold text-heading shadow-lg backdrop-blur-md">
                              <span className="inline-flex items-center gap-2">
                                <Layers
                                  className="h-3.5 w-3.5 text-brand"
                                  aria-hidden="true"
                                />
                                {service.features.length} Core Deliverables
                              </span>
                              <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-[0.72rem] font-bold text-brand">
                                {service.technologies.slice(0, 2).join(" · ")}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <CTA />
    </>
  );
}
