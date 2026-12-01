import { HeroContent } from "./HeroContent";
import { HeroControlCenter } from "./HeroControlCenter";
import { HeroDecorations } from "./HeroDecorations";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-[170px] text-center max-md:pt-[130px]">
      <span
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[length:72px_72px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_30%,transparent_80%)]"
        aria-hidden="true"
      />

      <HeroDecorations />

      <div className="relative z-[2] mx-auto w-full max-w-[calc(var(--container)+var(--gutter)*2)] px-[var(--gutter)]">
        <HeroContent />
        <HeroControlCenter />
      </div>
    </section>
  );
}
