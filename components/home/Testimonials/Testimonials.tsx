import { MessageSquareQuote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    initials: "SJ",
    avatarClass: "av-a",
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    content:
      "GM IT Solution transformed our outdated website into a modern, high-converting platform. Our leads increased by 200% within the first quarter.",
  },
  {
    id: 2,
    initials: "MC",
    avatarClass: "av-b",
    name: "Michael Chen",
    role: "Founder, HealthHub",
    content:
      "The mobile app they built for us exceeded all expectations. Clean code, thoughtful design, and delivered right on schedule.",
  },
  {
    id: 3,
    initials: "ED",
    avatarClass: "av-c",
    name: "Emily Davis",
    role: "Marketing Director, GrowthCo",
    content:
      "Their digital marketing and automation strategy helped us reach new markets and convert prospects faster than ever.",
  },
  {
    id: 4,
    initials: "DK",
    avatarClass: "av-d",
    name: "David Kumar",
    role: "CTO, FinanceFlow",
    content:
      "Outstanding technical depth. They engineered our fintech platform with strong security, clean architecture, and real scalability.",
  },
];

export default function Testimonials() {
  return (
    <section className="sec sec--surface" id="testimonials">
      <div className="wrap">
        <div className="sec-head sec-head--center reveal">
          <span className="eyebrow">
            <MessageSquareQuote className="w-3.5 h-3.5" aria-hidden="true" />
            Testimonials
          </span>
          <h2>
            What our <span className="serif grad-text">clients say</span>
          </h2>
        </div>
      </div>

      <div className="marquee">
        <div className="marquee__track">
          {testimonials.map((t) => (
            <figure key={t.id} className="quote m-0">
              <div className="quote__stars" role="img" aria-label="5 out of 5 stars">
                ★★★★★
              </div>
              <blockquote className="quote__text">
                &ldquo;{t.content}&rdquo;
              </blockquote>
              <figcaption className="person">
                <span
                  className={`person__av ${t.avatarClass}`}
                  aria-hidden="true"
                >
                  {t.initials}
                </span>
                <span>
                  <span className="person__name">{t.name}</span>
                  <span className="person__role">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="marquee__track" aria-hidden="true">
          {testimonials.map((t) => (
            <figure key={`dup-${t.id}`} className="quote m-0">
              <div className="quote__stars">★★★★★</div>
              <blockquote className="quote__text">
                &ldquo;{t.content}&rdquo;
              </blockquote>
              <figcaption className="person">
                <span className={`person__av ${t.avatarClass}`}>
                  {t.initials}
                </span>
                <span>
                  <span className="person__name">{t.name}</span>
                  <span className="person__role">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
