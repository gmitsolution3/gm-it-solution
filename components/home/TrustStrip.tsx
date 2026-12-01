import {
  Braces,
  Cloud,
  Code2,
  Database,
  Layers,
  Server,
  Smartphone,
} from "lucide-react";

const stackItems = [
  { name: "Next.js & React", icon: Code2 },
  { name: "TypeScript", icon: Braces },
  { name: "Node.js & Python", icon: Server },
  { name: "React Native & Flutter", icon: Smartphone },
  { name: "PostgreSQL & MongoDB", icon: Database },
  { name: "AWS & Vercel", icon: Cloud },
  { name: "Figma Design Systems", icon: Layers },
];

export default function TrustStrip() {
  return (
    <section className="border-y border-[var(--line)] bg-[var(--surface)]/70 py-[clamp(36px,4.5vw,56px)]">
      <div className="mx-auto w-full max-w-[calc(var(--container)+var(--gutter)*2)] px-[var(--gutter)]">
        <div className="mb-7 flex flex-wrap items-center justify-center gap-2.5 text-center text-sm">
          <span className="inline-flex items-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--primary)_20%,transparent)] bg-[color-mix(in_srgb,var(--primary)_8%,var(--card))] px-3.5 py-1 font-semibold text-[var(--primary)]">
            <span className="inline-block size-2 rounded-full bg-[var(--success)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--success)_22%,transparent)]" />
            Trusted by 50+ businesses
          </span>
          <span className="text-[var(--muted)]">
            Engineered with modern production stacks
          </span>
        </div>

        <div className="group flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
          {[0, 1].map((trackIdx) => (
            <div
              key={trackIdx}
              aria-hidden={trackIdx === 1}
              className="flex shrink-0 items-center gap-3.5 pr-3.5 animate-[logoScroll_28s_linear_infinite] group-hover:[animation-play-state:paused]"
            >
              {stackItems.map((item) => (
                <span
                  key={`${item.name}-${trackIdx}`}
                  className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-[var(--line-strong)] bg-[var(--card)] py-2 pr-4 pl-2.5 text-[13px] font-semibold text-[var(--heading)] shadow-xs transition-all duration-300 ease-[var(--ease)] hover:-translate-y-0.5 hover:border-[var(--primary)] hover:shadow-[0_8px_20px_-8px_rgba(8,111,179,0.28)]"
                >
                  <span className="grid size-7 place-items-center rounded-full bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] text-[var(--primary)]">
                    <item.icon className="h-3.5 w-3.5" />
                  </span>
                  {item.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
