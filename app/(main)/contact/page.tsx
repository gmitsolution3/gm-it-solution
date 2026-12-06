"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  Send,
} from "lucide-react";
import { Container } from "@/components/Container";
import { ActionButton } from "@/components/ActionButton";

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICE_OPTIONS = [
  "Web Development",
  "Mobile App",
  "UI/UX Design",
  "Cloud & DevOps",
  "AI & Automation",
  "Tech Consulting",
] as const;

const BUDGET_OPTIONS = [
  "Under $5,000",
  "$5,000 – $15,000",
  "$15,000 – $35,000",
  "$35,000+",
] as const;

const TIMELINE_OPTIONS = [
  "ASAP (2–4 wks)",
  "1–2 months",
  "3+ months",
  "Flexible",
] as const;

const NEXT_STEPS = [
  {
    step: "01",
    title: "Technical & scope review",
    desc: "Our lead engineers review your brief within one business day.",
  },
  {
    step: "02",
    title: "Free 30-min discovery call",
    desc: "We align on architecture, milestones, and potential bottlenecks.",
  },
  {
    step: "03",
    title: "Clear roadmap & estimate",
    desc: "You receive a transparent sprint plan, timeline, and pricing.",
  },
] as const;

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "Web Development",
  budget: "$5,000 – $15,000",
  timeline: "1–2 months",
  message: "",
};

function getDhakaStatus() {
  const now = new Date();
  const dhakaString = now.toLocaleString("en-US", {
    timeZone: "Asia/Dhaka",
    hour12: true,
    hour: "numeric",
    minute: "2-digit",
    weekday: "short",
  });

  const dhakaParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Dhaka",
    weekday: "short",
    hour: "numeric",
    hour12: false,
  }).formatToParts(now);

  const weekday = dhakaParts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(
    dhakaParts.find((p) => p.type === "hour")?.value ?? "12"
  );

  // Studio hours: Sat–Thu, 10:00 – 19:00 BST
  const isWorkday = weekday !== "Fri";
  const isOpen = isWorkday && hour >= 10 && hour < 19;

  return {
    timeLabel: dhakaString,
    isOpen,
    statusText: isOpen
      ? "Studio open now · Dhaka"
      : "Offline now · Replies next studio morning",
  };
}

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [dhakaStatus, setDhakaStatus] = useState(() => ({
    timeLabel: "Dhaka · BST",
    isOpen: true,
    statusText: "Dhaka Engineering Studio",
  }));

  useEffect(() => {
    setDhakaStatus(getDhakaStatus());
    const timer = setInterval(() => {
      setDhakaStatus(getDhakaStatus());
    }, 30_000);
    return () => clearInterval(timer);
  }, []);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setIsSubmitted(false);
  };

  // Dynamic meter based on selected option values + completed contact details
  const serviceWeight =
    10 +
    Math.max(
      0,
      SERVICE_OPTIONS.indexOf(
        formData.service as (typeof SERVICE_OPTIONS)[number]
      )
    ) *
      3;

  const budgetWeights: Record<(typeof BUDGET_OPTIONS)[number], number> = {
    "Under $5,000": 12,
    "$5,000 – $15,000": 18,
    "$15,000 – $35,000": 24,
    "$35,000+": 30,
  };
  const budgetWeight =
    budgetWeights[formData.budget as (typeof BUDGET_OPTIONS)[number]] ?? 18;

  const timelineWeights: Record<(typeof TIMELINE_OPTIONS)[number], number> = {
    Flexible: 8,
    "3+ months": 12,
    "1–2 months": 16,
    "ASAP (2–4 wks)": 20,
  };
  const timelineWeight =
    timelineWeights[formData.timeline as (typeof TIMELINE_OPTIONS)[number]] ??
    16;

  const detailsWeight =
    (formData.name.trim().length > 1 ? 7 : 0) +
    (formData.email.includes("@") ? 7 : 0) +
    (formData.message.trim().length > 5 ? 8 : 0) +
    (formData.phone.trim().length > 3 || formData.company.trim().length > 1
      ? 3
      : 0);

  const readinessPct = Math.min(
    100,
    serviceWeight + budgetWeight + timelineWeight + detailsWeight
  );

  return (
    <div className="bg-surface text-heading">
      {/* ── Hero ─────────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line pt-28 pb-16 sm:pt-36 sm:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(38,49,70,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(38,49,70,0.045) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 75% 70% at 50% 35%, black 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 70% at 50% 35%, black 30%, transparent 100%)",
          }}
        />

        <Container className="relative">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="mx-auto max-w-3xl text-center"
          >
            {/* Live Studio Status Pill */}
            <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl border border-line bg-surface-card px-3.5 py-2 shadow-[0_6px_20px_-12px_rgba(38,49,70,0.18)] sm:rounded-full sm:px-4 sm:py-1.5">
              <span className="relative flex h-2 w-2 shrink-0">
                {dhakaStatus.isOpen && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                )}
                <span
                  className={`relative inline-flex h-2 w-2 rounded-full ${
                    dhakaStatus.isOpen ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
              </span>
              <span className="text-[11px] font-semibold text-heading sm:text-[12px]">
                {dhakaStatus.statusText}
              </span>
              <span className="hidden h-3 w-px bg-line-strong sm:inline-block" />
              <span className="font-mono text-[11px] text-subtle">
                {dhakaStatus.timeLabel}
              </span>
            </div>

            <h1 className="mt-6 font-heading text-4xl font-bold tracking-[-0.03em] text-heading sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
              Let&apos;s{" "}
              <span className="font-serif font-semibold italic text-hl-text">
                build something
              </span>{" "}
              exceptional
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              Share what you&apos;re launching, your timeline, or a complex
              engineering challenge. Our team responds within one business day
              with a concrete plan.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* ── Main Content: Channels + Roadmap + Interactive Brief ─────────────── */}
      <section className="py-12 sm:py-20 lg:py-24">
        <Container>
          <div className="grid min-w-0 grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Direct Channels, Copy Actions, Process */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="flex min-w-0 flex-col gap-4 sm:gap-5 lg:col-span-5"
            >
              <div>
                <span className="text-[11px] font-semibold tracking-[0.08em] text-brand uppercase">
                  Direct Channels
                </span>
                <h2 className="mt-1 font-heading text-2xl font-bold tracking-[-0.02em] text-heading sm:text-[28px]">
                  Talk directly with{" "}
                  <span className="font-serif font-semibold italic text-hl-text">
                    our studio
                  </span>
                </h2>
              </div>

              {/* Email Card with Copy */}
              <div className="group rounded-[18px] border border-line bg-surface-card p-4 transition-all duration-200 hover:border-line-strong hover:shadow-[0_14px_34px_-16px_rgba(38,49,70,0.14)] sm:rounded-[22px] sm:p-5">
                <div className="flex items-start justify-between gap-2.5 sm:gap-3">
                  <a
                    href="mailto:gmitsolution.net@gmail.com"
                    className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-line bg-card-2 text-brand transition-colors duration-200 group-hover:border-brand/30 group-hover:bg-brand group-hover:text-white sm:h-11 sm:w-11 sm:rounded-[14px]">
                      <Mail className="h-4.5 w-4.5 sm:h-5 sm:w-5" strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold tracking-[0.06em] text-subtle uppercase">
                        Email
                      </span>
                      <p className="mt-0.5 break-all font-heading text-[14px] font-semibold text-heading transition-colors group-hover:text-brand sm:text-[15px]">
                        gmitsolution.net@gmail.com
                      </p>
                      <p className="mt-0.5 text-xs text-subtle">
                        Best for RFPs, specs &amp; detailed briefs
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy("email", "gmitsolution.net@gmail.com")
                    }
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-line bg-surface px-2 py-1 text-[10px] font-semibold text-body transition-colors hover:border-line-strong hover:text-heading sm:gap-1.5 sm:px-2.5 sm:py-1.5 sm:text-[11px]"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Phone Card with Copy */}
              <div className="group rounded-[22px] border border-line bg-surface-card p-5 transition-all duration-200 hover:border-line-strong hover:shadow-[0_14px_34px_-16px_rgba(38,49,70,0.14)]">
                <div className="flex items-start justify-between gap-3">
                  <a
                    href="tel:+8801898796506"
                    className="flex min-w-0 flex-1 items-start gap-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-line bg-card-2 text-brand transition-colors duration-200 group-hover:border-brand/30 group-hover:bg-brand group-hover:text-white">
                      <Phone className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold tracking-[0.06em] text-subtle uppercase">
                        Phone
                      </span>
                      <p className="mt-0.5 font-heading text-[15px] font-semibold text-heading transition-colors group-hover:text-brand">
                        +880 1898-796506
                      </p>
                      <p className="mt-0.5 text-xs text-subtle">
                        Sat – Thu · 10:00 AM – 7:00 PM BST
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", "+880 1898-796506")}
                    aria-label="Copy phone number"
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1.5 text-[11px] font-semibold text-body transition-colors hover:border-line-strong hover:text-heading"
                  >
                    {copiedKey === "phone" ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Studio Address */}
              <a
                href="https://maps.google.com/?q=H-18,+R-4/A,+Block+C/1,+Sector-15,+Uttara-1230,+Dhaka,+Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[22px] border border-line bg-surface-card p-5 transition-all duration-200 hover:border-line-strong hover:shadow-[0_14px_34px_-16px_rgba(38,49,70,0.14)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-line bg-card-2 text-brand transition-colors duration-200 group-hover:border-brand/30 group-hover:bg-brand group-hover:text-white">
                    <MapPin className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold tracking-[0.06em] text-subtle uppercase">
                        Dhaka Studio
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                    </div>
                    <p className="mt-0.5 font-heading text-[15px] font-semibold text-heading">
                      H-18, R-4/A, Block C/1, Sector-15, Uttara-1230, Bangladesh
                    </p>
                    <p className="mt-0.5 text-xs text-subtle">
                      In-person &amp; remote discovery sessions
                    </p>
                  </div>
                </div>
              </a>

              {/* What Happens Next Timeline Card */}
              <div className="rounded-[24px] border border-line bg-card-2 p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-[0.08em] text-brand uppercase">
                    What happens next
                  </span>
                  <Clock className="h-4 w-4 text-subtle" />
                </div>

                <div className="relative mt-5 space-y-5">
                  <div
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-[13px] w-px bg-line-strong"
                  />
                  {NEXT_STEPS.map((item) => (
                    <div key={item.step} className="relative flex gap-4">
                      <div className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface-card font-mono text-[11px] font-bold text-brand">
                        {item.step}
                      </div>
                      <div className="pt-0.5">
                        <h3 className="font-heading text-sm font-bold text-heading">
                          {item.title}
                        </h3>
                        <p className="mt-0.5 text-xs leading-relaxed text-body">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 border-t border-line pt-5">
                  <ActionButton
                    href="https://wa.me/8801898796506"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    icon={<MessageCircle className="h-4 w-4" />}
                    className="w-full justify-center"
                  >
                    Instant Chat on WhatsApp
                  </ActionButton>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Interactive Project Brief Studio Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
              className="min-w-0 lg:col-span-7"
            >
              <div className="overflow-hidden rounded-[22px] border border-line bg-surface-card shadow-[0_22px_60px_-30px_rgba(38,49,70,0.16)] sm:rounded-[28px]">
                {/* Top Readiness Progress Strip */}
                <div className="border-b border-line bg-card-2/60 px-4 py-3.5 sm:px-8 sm:py-4 lg:px-10">
                  <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-brand" />
                      <span className="font-heading text-xs font-bold tracking-[0.05em] text-heading uppercase">
                        Project Brief
                      </span>
                    </div>
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <span className="max-w-[155px] truncate text-[11px] text-subtle sm:max-w-none sm:text-xs">
                        {isSubmitted
                          ? "Brief dispatched"
                          : `${formData.service} · ${formData.budget}`}
                      </span>
                      <div className="h-1.5 w-20 shrink-0 overflow-hidden rounded-full bg-line sm:w-28">
                        <motion.div
                          className="h-full rounded-full bg-brand"
                          initial={false}
                          animate={{
                            width: isSubmitted ? "100%" : `${readinessPct}%`,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 260,
                            damping: 24,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 sm:p-8 lg:p-10">
                  <AnimatePresence mode="wait">
                    {isSubmitted ? (
                      <motion.div
                        key="submitted"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{ duration: 0.38, ease: EASE }}
                        className="py-6"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-500/12 text-emerald-600">
                            <CheckCircle2 className="h-7 w-7" strokeWidth={1.8} />
                          </div>
                          <div>
                            <span className="font-mono text-[11px] font-semibold tracking-wider text-brand uppercase">
                              Brief Received
                            </span>
                            <h3 className="font-heading text-2xl font-bold tracking-[-0.02em] text-heading sm:text-3xl">
                              We&apos;re on it,{" "}
                              <span className="font-serif font-semibold italic text-hl-text">
                                {formData.name.split(" ")[0] || "friend"}
                              </span>
                            </h3>
                          </div>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-body sm:text-base">
                          Your brief has been logged for our engineering leads.
                          Expect a response at{" "}
                          <span className="font-semibold text-heading">
                            {formData.email}
                          </span>{" "}
                          within one business day.
                        </p>

                        {/* Dispatch Receipt Summary */}
                        <div className="mt-6 rounded-[20px] border border-line bg-surface p-5">
                          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                            <div>
                              <span className="text-[11px] font-semibold tracking-[0.06em] text-subtle uppercase">
                                Focus
                              </span>
                              <p className="mt-1 font-heading text-sm font-bold text-heading">
                                {formData.service}
                              </p>
                            </div>
                            <div>
                              <span className="text-[11px] font-semibold tracking-[0.06em] text-subtle uppercase">
                                Budget
                              </span>
                              <p className="mt-1 font-heading text-sm font-bold text-heading">
                                {formData.budget}
                              </p>
                            </div>
                            <div>
                              <span className="text-[11px] font-semibold tracking-[0.06em] text-subtle uppercase">
                                Timeline
                              </span>
                              <p className="mt-1 font-heading text-sm font-bold text-heading">
                                {formData.timeline}
                              </p>
                            </div>
                          </div>
                          {formData.message && (
                            <div className="mt-4 border-t border-line pt-4">
                              <span className="text-[11px] font-semibold tracking-[0.06em] text-subtle uppercase">
                                Summary
                              </span>
                              <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-body">
                                {formData.message}
                              </p>
                            </div>
                          )}
                        </div>

                        <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                          <ActionButton
                            type="button"
                            onClick={handleReset}
                            variant="outline"
                            icon={<RotateCcw className="h-4 w-4" />}
                            className="w-full justify-center sm:w-auto"
                          >
                            Edit or send another
                          </ActionButton>
                          <ActionButton
                            href="https://wa.me/8801898796506"
                            target="_blank"
                            rel="noopener noreferrer"
                            icon={<MessageCircle className="h-4 w-4" />}
                            className="w-full justify-center sm:w-auto"
                          >
                            Fast-track on WhatsApp
                          </ActionButton>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onSubmit={handleSubmit}
                        className="space-y-6"
                      >
                        <div>
                          <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-heading sm:text-[28px]">
                            Tell us what you&apos;re building
                          </h2>
                          <p className="mt-1.5 text-sm text-body">
                            Select your scope and target timeline so we can pair
                            you with the right engineers.
                          </p>
                        </div>

                        {/* Service Selector with Glide Pill */}
                        <div>
                          <span className="mb-2.5 block text-xs font-semibold tracking-[0.04em] text-heading uppercase">
                            Service focus
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {SERVICE_OPTIONS.map((service) => {
                              const active = formData.service === service;
                              return (
                                <button
                                  key={service}
                                  type="button"
                                  onClick={() =>
                                    setFormData({ ...formData, service })
                                  }
                                  className={`relative cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-colors duration-200 sm:px-4 sm:py-2 sm:text-xs ${
                                    active
                                      ? "border-brand text-white"
                                      : "border-line bg-surface text-body hover:border-line-strong hover:text-heading"
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId="contact-service-pill"
                                      transition={{
                                        type: "spring",
                                        stiffness: 420,
                                        damping: 32,
                                      }}
                                      className="absolute inset-0 rounded-full bg-brand shadow-[0_8px_18px_-6px_rgba(31,113,184,0.5)]"
                                    />
                                  )}
                                  <span className="relative z-10">{service}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {/* Budget & Timeline Row */}
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                          <div>
                            <span className="mb-2.5 block text-xs font-semibold tracking-[0.04em] text-heading uppercase">
                              Estimated budget
                            </span>
                            <div className="grid grid-cols-2 gap-2 max-[359px]:grid-cols-1">
                              {BUDGET_OPTIONS.map((budget) => {
                                const active = formData.budget === budget;
                                return (
                                  <button
                                    key={budget}
                                    type="button"
                                    onClick={() =>
                                      setFormData({ ...formData, budget })
                                    }
                                    className={`relative cursor-pointer rounded-[12px] border px-2.5 py-2 text-center text-[11px] font-semibold transition-colors duration-200 sm:px-3 sm:py-2.5 sm:text-xs ${
                                      active
                                        ? "border-brand text-brand"
                                        : "border-line bg-surface text-body hover:border-line-strong hover:text-heading"
                                    }`}
                                  >
                                    {active && (
                                      <motion.span
                                        layoutId="contact-budget-pill"
                                        transition={{
                                          type: "spring",
                                          stiffness: 420,
                                          damping: 32,
                                        }}
                                        className="absolute inset-0 rounded-[11px] bg-brand/10"
                                      />
                                    )}
                                    <span className="relative z-10">
                                      {budget}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div>
                            <span className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold tracking-[0.04em] text-heading uppercase">
                              <CalendarClock className="h-3.5 w-3.5 text-brand" />
                              Target timeline
                            </span>
                            <div className="grid grid-cols-2 gap-2 max-[359px]:grid-cols-1">
                              {TIMELINE_OPTIONS.map((timeline) => {
                                const active = formData.timeline === timeline;
                                return (
                                  <button
                                    key={timeline}
                                    type="button"
                                    onClick={() =>
                                      setFormData({ ...formData, timeline })
                                    }
                                    className={`relative cursor-pointer rounded-[12px] border px-2.5 py-2 text-center text-[11px] font-semibold transition-colors duration-200 sm:px-3 sm:py-2.5 sm:text-xs ${
                                      active
                                        ? "border-brand text-brand"
                                        : "border-line bg-surface text-body hover:border-line-strong hover:text-heading"
                                    }`}
                                  >
                                    {active && (
                                      <motion.span
                                        layoutId="contact-timeline-pill"
                                        transition={{
                                          type: "spring",
                                          stiffness: 420,
                                          damping: 32,
                                        }}
                                        className="absolute inset-0 rounded-[11px] bg-brand/10"
                                      />
                                    )}
                                    <span className="relative z-10">
                                      {timeline}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        </div>

                        {/* Contact Details */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor="contact-name"
                              className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-heading uppercase"
                            >
                              Full name <span className="text-brand">*</span>
                            </label>
                            <input
                              id="contact-name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  name: e.target.value,
                                })
                              }
                              placeholder="Tariqul Islam"
                              className="w-full rounded-[14px] border border-line bg-surface px-4 py-3 text-sm text-heading placeholder:text-subtle/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-email"
                              className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-heading uppercase"
                            >
                              Work email <span className="text-brand">*</span>
                            </label>
                            <input
                              id="contact-email"
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  email: e.target.value,
                                })
                              }
                              placeholder="you@company.com"
                              className="w-full rounded-[14px] border border-line bg-surface px-4 py-3 text-sm text-heading placeholder:text-subtle/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-phone"
                              className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-heading uppercase"
                            >
                              Phone / WhatsApp
                            </label>
                            <input
                              id="contact-phone"
                              type="tel"
                              value={formData.phone}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  phone: e.target.value,
                                })
                              }
                              placeholder="+880 1XXX-XXXXXX"
                              className="w-full rounded-[14px] border border-line bg-surface px-4 py-3 text-sm text-heading placeholder:text-subtle/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="contact-company"
                              className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-heading uppercase"
                            >
                              Company / Brand
                            </label>
                            <input
                              id="contact-company"
                              type="text"
                              value={formData.company}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  company: e.target.value,
                                })
                              }
                              placeholder="Your organization"
                              className="w-full rounded-[14px] border border-line bg-surface px-4 py-3 text-sm text-heading placeholder:text-subtle/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                            />
                          </div>
                        </div>

                        {/* Message */}
                        <div>
                          <label
                            htmlFor="contact-message"
                            className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-heading uppercase"
                          >
                            Project details{" "}
                            <span className="text-brand">*</span>
                          </label>
                          <textarea
                            id="contact-message"
                            required
                            rows={4}
                            value={formData.message}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                message: e.target.value,
                              })
                            }
                            placeholder="Share your goals, key features, links, or any constraints we should know..."
                            className="w-full resize-none rounded-[14px] border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-heading placeholder:text-subtle/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                          />
                        </div>

                        <div className="flex flex-col items-start justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
                          <p className="text-xs text-subtle">
                            NDA available on request. Zero spam, ever.
                          </p>
                          <ActionButton
                            type="submit"
                            icon={<Send className="h-4 w-4" />}
                            className="w-full justify-center sm:w-auto"
                          >
                            Send Project Brief
                          </ActionButton>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* ── Studio Location Map ──────────────────────────────────────────────── */}
      <section className="border-t border-line py-16 sm:py-20">
        <Container>
          <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="text-[11px] font-semibold tracking-[0.08em] text-brand uppercase">
                Location
              </span>
              <h2 className="mt-1 font-heading text-2xl font-bold tracking-[-0.02em] text-heading sm:text-3xl">
                Visit our{" "}
                <span className="font-serif font-semibold italic text-hl-text">
                  Dhaka studio
                </span>
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <span className="hidden items-center gap-1.5 font-mono text-xs text-subtle sm:inline-flex">
                <Compass className="h-3.5 w-3.5 text-brand" />
                Sector-15, Uttara-1230, Dhaka
              </span>
              <a
                href="https://maps.google.com/?q=H-18,+R-4/A,+Block+C/1,+Sector-15,+Uttara-1230,+Dhaka,+Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-heading"
              >
                Open in Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-[26px] border border-line bg-surface-card p-2.5 shadow-[0_18px_50px_-24px_rgba(38,49,70,0.16)]">
            <div className="relative h-[320px] w-full overflow-hidden rounded-[18px] bg-card-2 sm:h-[420px]">
              <iframe
                title="GM IT Solution Studio Location"
                src="https://maps.google.com/maps?q=Sector-15,+Uttara-1230,+Dhaka,+Bangladesh&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              {/* Floating Studio Pin Card */}
              <div className="pointer-events-auto absolute bottom-4 left-4 hidden max-w-xs rounded-[18px] border border-line bg-surface-card/95 p-4 shadow-[0_16px_40px_-14px_rgba(38,49,70,0.28)] backdrop-blur-md sm:block">
                <span className="text-[10px] font-semibold tracking-[0.08em] text-brand uppercase">
                  GM IT Solution HQ
                </span>
                <p className="mt-1 font-heading text-sm font-bold text-heading">
                  H-18, R-4/A, Block C/1, Sector-15, Uttara-1230
                </p>
                <p className="mt-0.5 text-xs text-subtle">
                  Sat – Thu · 10:00 AM – 7:00 PM BST
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
