import { ArrowDown, Sparkles } from "lucide-react";

import { ActionButton } from "@/components/ActionButton";

export function HeroContent() {
  return (
    <>
      <span className="mb-[22px] inline-flex items-center gap-3 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-brand">
        <Sparkles className="hidden h-3.5 w-3.5" aria-hidden="true" />
        Software &amp; Digital Engineering Agency
      </span>

      <h1 className="mx-auto mb-[18px] max-w-[1300px] font-heading text-[clamp(2.2rem,5.2vw,4.4rem)] font-bold leading-[1.12] tracking-[-0.025em] text-heading animate-[heroIn_1.2s_var(--ease)_both]">
        Build the{" "}
        <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
          software.
        </span>
        <br />
        <span className="font-serif text-[1.06em] font-semibold italic tracking-[-0.02em] text-hl-text">
          Scale the business.
        </span>
      </h1>

      <p className="mx-auto mb-10 max-w-[560px] text-[1.15rem] leading-[1.65] text-body max-md:mb-8 max-md:text-[1.02rem]">
        Every line of code, every pixel—crafted with care. We&apos;re the
        partner who actually reads your emails and answers your calls.
      </p>

      <div className="flex justify-center">
        <div className="relative inline-flex flex-wrap justify-center gap-3 max-[480px]:w-full">
          <ActionButton
            href="/contact"
            className="max-[480px]:w-full max-[480px]:justify-between"
          >
            Start Something
          </ActionButton>
          <ActionButton
            href="#services"
            variant="outline"
            icon={<ArrowDown className="w-4 h-4" />}
            className="max-[480px]:w-full max-[480px]:justify-between"
          >
            Our Stories
          </ActionButton>
          <span
            className="pointer-events-none hidden rotate-4 items-end gap-1.5 font-hand text-[1.45rem] font-semibold leading-none text-hl-text lg:absolute lg:right-[calc(100%+10px)] lg:bottom-3.5 lg:inline-flex lg:whitespace-nowrap"
            aria-hidden="true"
          >
            <span className="mb-[26px] font-hand">
              Free 30-min call
            </span>
            <svg
              viewBox="0 0 74 46"
              className="h-[46px] w-[74px] -scale-x-100 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.4]"
            >
              <path d="M70 6 C 52 30, 30 40, 8 36" />
              <path d="M18 28 L8 36 L19 42" />
            </svg>
          </span>
        </div>
      </div>

      <div className="mt-[30px] flex flex-wrap items-center justify-center gap-3 text-[0.92rem]">
        <span
          className="text-[1.15rem] leading-none tracking-[2.5px] text-[#ffc53d] sm:text-[1.25rem]"
          aria-hidden="true"
        >
          ★★★★★
        </span>
        <span>
          <strong className="text-heading">Rated 4.9/5</strong> by 50+
          businesses worldwide
        </span>
      </div>
    </>
  );
}
