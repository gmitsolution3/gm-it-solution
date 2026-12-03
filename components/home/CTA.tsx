import Image from "next/image";
import {
  CheckCircle2,
  FileText,
  MessageCircle,
} from "lucide-react";

import { ActionButton } from "@/components/ActionButton";
import { Container } from "@/components/Container";

const perks = [
  "Free 30-min consultation",
  "Clear milestones",
  "100+ projects shipped",
];

const agenda = [
  {
    time: "0–10m",
    title: "Goals & Bottlenecks",
    description: "We review your product idea or current system.",
  },
  {
    time: "10–20m",
    title: "Architecture & Stack",
    description: "We map the cleanest, fastest way to build it.",
  },
  {
    time: "20–30m",
    title: "Timeline & Estimate",
    description: "You leave with a concrete plan—zero pressure.",
  },
];

export default function CTA() {
  return (
    <section className="relative isolate overflow-hidden bg-hl py-[clamp(64px,7vw,96px)] text-white/90">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(0,0,0,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.07)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_70%_at_70%_50%,#000_20%,transparent_80%)] [-webkit-mask-image:radial-gradient(ellipse_60%_70%_at_70%_50%,#000_20%,transparent_80%)]"
      />
      <span
        className="pointer-events-none absolute -bottom-[0.2em] left-1/2 -z-10 -translate-x-1/2 whitespace-nowrap font-heading text-[clamp(6rem,18vw,17rem)] font-extrabold leading-none tracking-[-0.06em] text-black/[0.06]"
        aria-hidden="true"
      >
        GM IT
      </span>

      <Container className="grid min-w-0 grid-cols-[1.2fr_1fr] items-center gap-[clamp(40px,6vw,96px)] max-[991.98px]:grid-cols-1">
        {/* Left Column: Headline & Actions */}
        <div className="min-w-0">
          <span className="mb-[22px] inline-flex items-center gap-2 rounded-full border border-white/28 bg-[#086fb3]/30 px-3.5 py-1.5 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-white">
            Ready when you are
          </span>

          <h2 className="m-0 mb-[18px] font-heading text-[clamp(2.2rem,4vw,3.4rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            Ready to build something{" "}
            <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-white/95">
              that scales?
            </span>
          </h2>

          <p className="m-0 mb-8 max-w-[460px] text-[1.1rem] text-white/92">
            Book a free 30-minute strategy call. We&apos;ll review your goals,
            map a clean technical plan, and give you an honest timeline.
          </p>

          <div className="flex flex-wrap items-center gap-4 max-[480px]:flex-col max-[480px]:items-stretch">
            <ActionButton
              href="/contact"
              className="max-[480px]:w-full max-[480px]:justify-between"
            >
              Start Your Project
            </ActionButton>

            <ActionButton
              href="https://wa.me/8801898796506"
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              icon={<MessageCircle className="h-4 w-4" />}
              className="border-white/35 bg-white/[0.14] text-white hover:border-white/55 hover:bg-white/[0.14] hover:text-white max-[480px]:w-full max-[480px]:justify-between"
              iconClassName="bg-hl text-hl-ink"
              fillClassName="bg-white/20"
            >
              Chat on WhatsApp
            </ActionButton>
          </div>

          <ul className="mt-8 flex list-none flex-wrap gap-x-6 gap-y-2.5 p-0 text-[0.9rem] font-semibold text-white">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Free Strategy Call Card */}
        <div className="w-full max-w-[460px] justify-self-end rounded-[24px] border-2 border-brand bg-surface-card p-7 text-[0.85rem] text-body shadow-[12px_12px_0_var(--primary)] transition-all duration-400 ease-brand hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[16px_16px_0_var(--primary)] max-[991.98px]:max-w-full max-[991.98px]:justify-self-stretch max-md:p-5 max-md:shadow-[6px_6px_0_var(--primary)]">
          <div className="mb-[22px] flex items-center gap-3.5 border-b border-line pb-5">
            <span className="grid size-[52px] shrink-0 place-items-center rounded-full border border-line bg-surface p-2">
              <Image
                src="/logo.png"
                alt="GM IT Solution"
                width={36}
                height={36}
                className="h-8 w-8 object-contain"
              />
            </span>
            <div>
              <b className="block text-[1.05rem] text-heading">
                Free 30-min Strategy Call
              </b>
              <span>With our senior engineering lead</span>
            </div>
          </div>

          <span className="mb-3.5 block text-[0.7rem] font-bold uppercase tracking-[0.1em] text-subtle">
            What happens on your call
          </span>

          <ol className="m-0 mb-[22px] list-none p-0">
            {agenda.map((step, index) => (
              <li
                key={step.time}
                className={`relative flex gap-3.5 pb-4 ${
                  index < agenda.length - 1
                    ? "before:absolute before:top-[30px] before:bottom-0 before:left-[27px] before:border-l-2 before:border-dashed before:border-line-strong before:content-['']"
                    : ""
                }`}
              >
                <span className="relative w-14 shrink-0 self-start rounded-full bg-brand py-[5px] text-center text-[0.72rem] font-bold text-white">
                  {step.time}
                </span>
                <div>
                  <b className="block text-[0.95rem] text-heading">
                    {step.title}
                  </b>
                  <span>{step.description}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className="flex items-center gap-3 rounded-[14px] bg-surface p-3.5">
            <span
              className="grid size-[42px] shrink-0 place-items-center rounded-[12px] bg-[image:var(--grad)] text-white"
              aria-hidden="true"
            >
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <b className="block text-heading">Free Technical Roadmap</b>
              <span>Sent to your inbox right after the call</span>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-[0.8rem] font-semibold text-success">
            <span
              className="inline-block size-2 rounded-full bg-success shadow-[0_0_0_4px_color-mix(in_srgb,var(--success)_22%,transparent)]"
              aria-hidden="true"
            />
            Accepting new projects this week
          </div>
        </div>
      </Container>
    </section>
  );
}
