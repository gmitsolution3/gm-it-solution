import { MessageSquareQuote } from "lucide-react";

import { Container } from "@/components/Container";

const testimonials = [
  {
    id: 1,
    initials: "SJ",
    avatarBg: "bg-[#229eda]",
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    content:
      "GM IT Solution transformed our outdated website into a modern, high-converting platform. Our leads increased by 200% within the first quarter.",
  },
  {
    id: 2,
    initials: "MC",
    avatarBg: "bg-[#b8a6ff]",
    name: "Michael Chen",
    role: "Founder, HealthHub",
    content:
      "The mobile app they built for us exceeded all expectations. Clean code, thoughtful design, and delivered right on schedule.",
  },
  {
    id: 3,
    initials: "ED",
    avatarBg: "bg-[#8ee3ff]",
    name: "Emily Davis",
    role: "Marketing Director, GrowthCo",
    content:
      "Their digital marketing and automation strategy helped us reach new markets and convert prospects faster than ever.",
  },
  {
    id: 4,
    initials: "DK",
    avatarBg: "bg-[#ffc9a8]",
    name: "David Kumar",
    role: "CTO, FinanceFlow",
    content:
      "Outstanding technical depth. They engineered our fintech platform with strong security, clean architecture, and real scalability.",
  },
];

function TestimonialCards({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="flex shrink-0 animate-[marquee_30s_linear_infinite] gap-4 pr-4 group-hover:[animation-play-state:paused]"
      aria-hidden={duplicate || undefined}
    >
      {testimonials.map((t) => (
        <figure
          key={duplicate ? `dup-${t.id}` : t.id}
          className="m-0 flex w-[min(480px,84vw)] flex-col rounded-[22px] border border-line bg-surface-card p-9 whitespace-normal max-md:p-6"
        >
          <div
            className="mb-[18px] text-[#ffc53d] max-md:mb-3.5"
            role={duplicate ? undefined : "img"}
            aria-label={duplicate ? undefined : "5 out of 5 stars"}
          >
            ★★★★★
          </div>
          <blockquote className="m-0 mb-[30px] grow font-serif text-[1.4rem] font-medium leading-[1.35] tracking-[-0.015em] text-heading max-md:mb-6 max-md:text-[1.18rem]">
            &ldquo;{t.content}&rdquo;
          </blockquote>
          <figcaption className="flex items-center gap-3">
            <span
              className={`grid size-[50px] shrink-0 place-items-center rounded-full font-heading font-bold text-[#0a0a0f] ${t.avatarBg}`}
              aria-hidden={!duplicate ? "true" : undefined}
            >
              {t.initials}
            </span>
            <span>
              <span className="block font-semibold leading-[1.3] text-heading">
                {t.name}
              </span>
              <span className="text-[0.88rem] text-subtle">{t.role}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="relative bg-surface py-[clamp(72px,8vw,112px)]"
      id="testimonials"
    >
      <Container>
        <div className="mb-[clamp(40px,4.5vw,60px)] text-center">
          <span className="mb-[22px] inline-flex items-center justify-center gap-2 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-brand">
            <MessageSquareQuote className="h-3.5 w-3.5" aria-hidden="true" />
            Testimonials
          </span>
          <h2 className="m-0 mb-[18px] font-heading text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading">
            What our{" "}
            <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
              clients say
            </span>
          </h2>
        </div>
      </Container>

      <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] [-webkit-mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)] max-sm:[mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)] max-sm:[-webkit-mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
        <TestimonialCards />
        <TestimonialCards duplicate />
      </div>
    </section>
  );
}
