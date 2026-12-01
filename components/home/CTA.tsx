import {
  CheckCircle2,
  FileText,
  MessageCircle,
  Sparkles,
} from "lucide-react";

import { ActionButton } from "@/components/ActionButton";

export default function CTA() {
  return (
    <section className="cta">
      <span className="cta__word" aria-hidden="true">
        GM IT
      </span>

      {/* Left Column: Headline & Actions */}
      <div className="reveal">
        <span className="eyebrow">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Ready when you are
        </span>

        <h2>
          Ready to build something{" "}
          <span className="serif">that scales?</span>
        </h2>

        <p>
          Book a free 30-minute strategy call. We&apos;ll review your goals,
          map a clean technical plan, and give you an honest timeline.
        </p>

        <div className="cta__actions">
          <ActionButton href="/contact">Start Your Project</ActionButton>

          <ActionButton
            href="https://wa.me/8801898796506"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            icon={<MessageCircle className="w-4 h-4" />}
            className="border-white/35 bg-white/[0.14] text-white hover:border-white/55 hover:bg-white/[0.14] hover:text-white"
            iconClassName="bg-[var(--hl)] text-[var(--hl-ink)]"
            fillClassName="bg-white/20"
          >
            Chat on WhatsApp
          </ActionButton>
        </div>

        <ul className="cta__perks">
          <li>
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Free 30-min consultation
          </li>
          <li>
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Clear milestones
          </li>
          <li>
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            100+ projects shipped
          </li>
        </ul>
      </div>

      {/* Right Column: Free Strategy Call Card */}
      <div className="cta__book reveal d-1">
        <div className="cta__book-head">
          <span className="person__av av-a" aria-hidden="true">
            GM
          </span>
          <div>
            <b>Free 30-min Strategy Call</b>
            <span>With our senior engineering lead</span>
          </div>
        </div>

        <span className="cta__label">What happens on your call</span>

        <ol className="cta__agenda">
          <li>
            <span className="cta__time">0–10m</span>
            <div>
              <b>Goals &amp; Bottlenecks</b>
              <span>We review your product idea or current system.</span>
            </div>
          </li>
          <li>
            <span className="cta__time">10–20m</span>
            <div>
              <b>Architecture &amp; Stack</b>
              <span>We map the cleanest, fastest way to build it.</span>
            </div>
          </li>
          <li>
            <span className="cta__time">20–30m</span>
            <div>
              <b>Timeline &amp; Estimate</b>
              <span>You leave with a concrete plan—zero pressure.</span>
            </div>
          </li>
        </ol>

        <div className="cta__gift">
          <span className="ico ico--grad" aria-hidden="true">
            <FileText className="w-5 h-5" />
          </span>
          <div>
            <b>Free Technical Roadmap</b>
            <span>Sent to your inbox right after the call</span>
          </div>
        </div>

        <div className="cta__avail">
          <span className="dot" aria-hidden="true" />
          Accepting new projects this week
        </div>
      </div>
    </section>
  );
}
