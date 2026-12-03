"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  CheckCircle2,
  ArrowUpRight,
  RotateCcw,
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

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: "Email",
    value: "gmitsolution.net@gmail.com",
    hint: "We reply within 1 business day",
    href: "mailto:gmitsolution.net@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+880 1898-796506",
    hint: "Sat – Thu, 10:00 AM – 7:00 PM BST",
    href: "tel:+8801898796506",
  },
  {
    icon: MapPin,
    label: "Studio",
    value: "Mirpur-11, Dhaka-1216, Bangladesh",
    hint: "Visit or schedule a remote call",
    href: "https://maps.google.com/?q=23.815781,90.36541",
    external: true,
  },
  {
    icon: Clock,
    label: "Turnaround",
    value: "Free 30-min discovery call",
    hint: "Architecture & timeline roadmap included",
  },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "Web Development",
  budget: "$5,000 – $15,000",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setIsSubmitted(false);
  };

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
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-card px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.06em] text-subtle uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Contact Us
            </div>

            <h1 className="mt-6 font-heading text-4xl font-bold tracking-[-0.03em] text-heading sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
              Let&apos;s{" "}
              <span className="font-serif font-semibold italic text-hl-text">
                start your project
              </span>{" "}
              together
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-body sm:text-lg">
              Share what you&apos;re building, your timeline, or a technical
              bottleneck. We&apos;ll respond within one business day with clear
              next steps.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* ── Main Content: Direct Channels + Inquiry Form ─────────────────────── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Direct Channels & WhatsApp */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
              className="flex flex-col gap-4 lg:col-span-5"
            >
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-heading sm:text-[26px]">
                  Direct channels
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-body">
                  Prefer a quick call or message? Reach our Dhaka engineering
                  studio directly.
                </p>
              </div>

              <div className="mt-1 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                {CONTACT_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const cardInner = (
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-line bg-card-2 text-brand transition-colors duration-200 group-hover:border-brand/30 group-hover:bg-brand group-hover:text-white">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold tracking-[0.06em] text-subtle uppercase">
                            {item.label}
                          </span>
                          {item.href && (
                            <ArrowUpRight className="h-3.5 w-3.5 text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
                          )}
                        </div>
                        <p className="mt-0.5 break-words font-heading text-[15px] font-semibold text-heading">
                          {item.value}
                        </p>
                        <p className="mt-0.5 text-xs text-subtle">
                          {item.hint}
                        </p>
                      </div>
                    </div>
                  );

                  if (item.href) {
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group block rounded-[22px] border border-line bg-surface-card p-5 transition-all duration-200 hover:border-line-strong hover:shadow-[0_12px_30px_-14px_rgba(38,49,70,0.14)]"
                      >
                        {cardInner}
                      </a>
                    );
                  }

                  return (
                    <div
                      key={item.label}
                      className="rounded-[22px] border border-line bg-surface-card p-5"
                    >
                      {cardInner}
                    </div>
                  );
                })}
              </div>

              {/* WhatsApp Quick Card */}
              <div className="mt-1 rounded-[24px] border border-line bg-card-2 p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/12 text-brand">
                    <MessageCircle className="h-5 w-5" strokeWidth={1.9} />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-bold text-heading">
                      Need a faster answer?
                    </h3>
                    <p className="text-xs text-subtle">
                      Chat with our team on WhatsApp
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  Send a voice note or quick brief on WhatsApp and get an
                  immediate response during studio hours.
                </p>
                <div className="mt-5">
                  <ActionButton
                    href="https://wa.me/8801898796506"
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="outline"
                    icon={<MessageCircle className="h-4 w-4" />}
                    className="w-full justify-center"
                  >
                    Chat on WhatsApp
                  </ActionButton>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Project Inquiry Form */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
              className="lg:col-span-7"
            >
              <div className="rounded-[28px] border border-line bg-surface-card p-6 sm:p-8 lg:p-10">
                <AnimatePresence mode="wait">
                  {isSubmitted ? (
                    <motion.div
                      key="submitted"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="flex min-h-[440px] flex-col items-center justify-center text-center"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/12 text-brand">
                        <CheckCircle2 className="h-8 w-8" strokeWidth={1.8} />
                      </div>
                      <h3 className="mt-6 font-heading text-2xl font-bold tracking-[-0.02em] text-heading sm:text-3xl">
                        Inquiry{" "}
                        <span className="font-serif font-semibold italic text-hl-text">
                          received
                        </span>
                      </h3>
                      <p className="mt-3 max-w-md text-sm leading-relaxed text-body sm:text-base">
                        Thank you,{" "}
                        <span className="font-semibold text-heading">
                          {formData.name || "there"}
                        </span>
                        . We&apos;ve noted your interest in{" "}
                        <span className="font-semibold text-heading">
                          {formData.service}
                        </span>{" "}
                        and will get back to{" "}
                        <span className="font-semibold text-heading">
                          {formData.email}
                        </span>{" "}
                        within one business day.
                      </p>
                      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <ActionButton
                          type="button"
                          onClick={handleReset}
                          variant="outline"
                          icon={<RotateCcw className="h-4 w-4" />}
                        >
                          Send another inquiry
                        </ActionButton>
                        <ActionButton
                          href="https://wa.me/8801898796506"
                          target="_blank"
                          rel="noopener noreferrer"
                          icon={<MessageCircle className="h-4 w-4" />}
                        >
                          Message on WhatsApp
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
                        <h2 className="font-heading text-2xl font-bold tracking-[-0.02em] text-heading sm:text-[26px]">
                          Project brief
                        </h2>
                        <p className="mt-1.5 text-sm text-body">
                          Tell us a bit about your goals so we can bring the
                          right engineers to the call.
                        </p>
                      </div>

                      {/* Name & Email */}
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
                              setFormData({ ...formData, name: e.target.value })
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
                      </div>

                      {/* Phone & Company */}
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                            Company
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

                      {/* Service Selector Chips */}
                      <div>
                        <span className="mb-2 block text-xs font-semibold tracking-[0.04em] text-heading uppercase">
                          What can we help build?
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
                                className={`cursor-pointer rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200 ${
                                  active
                                    ? "border-brand bg-brand text-white shadow-[0_6px_16px_-6px_rgba(31,113,184,0.45)]"
                                    : "border-line bg-surface text-body hover:border-line-strong hover:text-heading"
                                }`}
                              >
                                {service}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Budget Selector Chips */}
                      <div>
                        <span className="mb-2 block text-xs font-semibold tracking-[0.04em] text-heading uppercase">
                          Estimated budget
                        </span>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {BUDGET_OPTIONS.map((budget) => {
                            const active = formData.budget === budget;
                            return (
                              <button
                                key={budget}
                                type="button"
                                onClick={() =>
                                  setFormData({ ...formData, budget })
                                }
                                className={`cursor-pointer rounded-[12px] border px-3 py-2.5 text-center text-xs font-semibold transition-all duration-200 ${
                                  active
                                    ? "border-brand bg-brand/10 text-brand"
                                    : "border-line bg-surface text-body hover:border-line-strong hover:text-heading"
                                }`}
                              >
                                {budget}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label
                          htmlFor="contact-message"
                          className="mb-1.5 block text-xs font-semibold tracking-[0.04em] text-heading uppercase"
                        >
                          Project details <span className="text-brand">*</span>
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
                          placeholder="Tell us about your product, key features, or target launch date..."
                          className="w-full resize-none rounded-[14px] border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-heading placeholder:text-subtle/70 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/15"
                        />
                      </div>

                      <div className="flex flex-col items-start justify-between gap-4 pt-1 sm:flex-row sm:items-center">
                        <p className="text-xs text-subtle">
                          No spam. Your brief stays strictly confidential.
                        </p>
                        <ActionButton
                          type="submit"
                          icon={<Send className="h-4 w-4" />}
                          className="w-full justify-center sm:w-auto"
                        >
                          Send Inquiry
                        </ActionButton>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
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
            <a
              href="https://maps.google.com/?q=23.815781,90.36541"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-heading"
            >
              Open in Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="overflow-hidden rounded-[26px] border border-line bg-surface-card p-2.5 shadow-[0_18px_50px_-24px_rgba(38,49,70,0.16)]">
            <div className="relative h-[320px] w-full overflow-hidden rounded-[18px] bg-card-2 sm:h-[400px]">
              <iframe
                title="GM IT Solution Studio Location"
                src="https://maps.google.com/maps?q=23.815781,90.36541&z=15&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
