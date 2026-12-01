import { Calendar, CheckCircle2, Cpu, Layers, Mail } from "lucide-react";

const barHeights = [
  "h-[35%]",
  "h-[50%]",
  "h-[35%]",
  "h-[65%]",
  "h-[50%]",
  "h-[80%]",
  "h-full bg-[var(--hl)]",
];

export function HeroDecorations() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] text-left max-[1199.98px]:hidden"
      aria-hidden="true"
    >
      <div className="absolute top-[150px] left-[max(24px,calc(50%-810px))] h-[140px] w-[220px] animate-[floaty_7s_ease-in-out_infinite]">
        <span className="absolute top-0 left-0 grid size-[56px] -rotate-8 place-items-center rounded-[18px] border border-[color-mix(in_srgb,var(--primary)_22%,transparent)] bg-[color-mix(in_srgb,var(--primary)_9%,var(--card))] text-[var(--primary)] shadow-[0_12px_26px_-10px_rgba(8,111,179,0.22)]">
          <Mail className="h-5 w-5" />
        </span>
        <span className="absolute top-[54px] left-[44px] z-10 grid size-[58px] rotate-6 place-items-center rounded-[18px] border border-white/25 bg-[var(--primary)] text-white shadow-[0_16px_30px_-10px_rgba(8,111,179,0.5)]">
          <Layers className="h-6 w-6" />
        </span>
        <span className="absolute top-[6px] left-[96px] grid size-[56px] rotate-10 place-items-center rounded-[18px] border border-[var(--line-strong)] bg-[var(--card)] text-[var(--hl)] shadow-[0_12px_26px_-10px_rgba(11,25,44,0.18)]">
          <Calendar className="h-5 w-5" />
        </span>
        <svg
          className="absolute top-[70px] left-[90px] h-[90px] w-[200px] fill-none stroke-[var(--muted)] [stroke-dasharray:5_6] [stroke-width:1.5] animate-[dash_12s_linear_infinite]"
          viewBox="0 0 200 90"
        >
          <path d="M10 20 C 80 20, 90 80, 190 70" />
        </svg>
      </div>

      <div className="absolute top-[400px] left-[max(32px,calc(50%-780px))] w-[230px] rounded-[18px] border border-[var(--line)] bg-[var(--card)] p-4 text-[0.78rem] shadow-[var(--shadow)] animate-[floaty_7s_ease-in-out_-2s_infinite]">
        <svg
          className="pointer-events-none absolute top-[18px] left-[226px] h-[72px] w-[180px] overflow-visible fill-none stroke-[var(--muted)] [stroke-dasharray:5_6] [stroke-width:1.5] animate-[dash_12s_linear_-3s_infinite]"
          viewBox="0 0 180 72"
        >
          <path d="M0 44 C 70 44, 95 8, 175 14" />
        </svg>
        <div className="flex items-center gap-2.5">
          <span className="grid size-[38px] shrink-0 place-items-center rounded-full bg-[var(--primary)] text-[0.75rem] font-bold text-white">
            GM
          </span>
          <span>
            <b className="block text-[0.9rem] font-bold text-[var(--heading)]">
              Sprint shipped
            </b>
            v2.4 · Production API
          </span>
        </div>
        <div className="mt-3.5 mb-2 h-1.5 overflow-hidden rounded-[6px] bg-[var(--card-2)]">
          <span className="block h-full w-[92%] rounded-[6px] bg-[var(--primary)]" />
        </div>
        <div className="flex items-center justify-between gap-2.5">
          <span>Uptime 99.9%</span>
          <span className="rounded-full bg-[var(--hl)] px-2.5 py-0.5 font-bold text-[var(--hl-ink)]">
            Live
          </span>
        </div>
      </div>

      <div className="absolute top-[140px] right-[max(24px,calc(50%-810px))] w-[230px] rounded-[18px] border border-[var(--line)] bg-[var(--card)] p-4 text-[0.78rem] shadow-[var(--shadow)] animate-[floaty_7s_ease-in-out_-4s_infinite]">
        <svg
          className="pointer-events-none absolute top-[44px] right-[226px] h-[82px] w-[185px] overflow-visible fill-none stroke-[var(--muted)] [stroke-dasharray:5_6] [stroke-width:1.5] animate-[dash_12s_linear_-6s_infinite]"
          viewBox="0 0 185 82"
        >
          <path d="M185 14 C 110 14, 95 72, 10 66" />
        </svg>
        <span className="text-[var(--muted)]">Projects delivered</span>
        <div className="flex items-center justify-between gap-2.5">
          <b className="block text-[1.5rem] font-bold tracking-[-0.03em] text-[var(--heading)]">
            100+
          </b>
          <span className="font-bold text-[var(--success)]">+50 clients</span>
        </div>
        <div className="mt-2.5 flex h-[52px] items-end gap-1.5">
          {barHeights.map((cls, idx) => (
            <span
              key={idx}
              className={`flex-1 rounded-t-[4px] rounded-b-[2px] bg-[var(--card-2)] ${cls}`}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-[380px] right-[max(60px,calc(50%-770px))] flex items-center gap-2 whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--card)] px-4 py-2.5 text-[0.82rem] font-semibold text-[var(--heading)] shadow-[var(--shadow)] animate-[floaty_7s_ease-in-out_-1s_infinite]">
        <svg
          className="pointer-events-none absolute top-[8px] right-[calc(100%-2px)] h-[56px] w-[165px] overflow-visible fill-none stroke-[var(--muted)] [stroke-dasharray:5_6] [stroke-width:1.5] animate-[dash_12s_linear_-9s_infinite]"
          viewBox="0 0 165 56"
        >
          <path d="M165 14 C 100 14, 82 44, 8 38" />
        </svg>
        <CheckCircle2 className="h-4 w-4 text-[var(--success)]" />
        Release #104 deployed
      </div>

      <div className="absolute top-[490px] right-[max(150px,calc(50%-670px))] grid size-16 place-items-center rounded-full bg-[var(--hl)] text-[1.6rem] text-[var(--hl-ink)] shadow-[0_0_0_10px_color-mix(in_srgb,var(--hl)_25%,transparent)] animate-[floaty_7s_ease-in-out_-3s_infinite]">
        <svg
          className="pointer-events-none absolute -top-[68px] left-[28px] h-[68px] w-[76px] overflow-visible fill-none stroke-[var(--muted)] [stroke-dasharray:5_6] [stroke-width:1.5] animate-[dash_12s_linear_-4s_infinite]"
          viewBox="0 0 76 68"
        >
          <path d="M68 0 C 66 36, 18 28, 6 68" />
        </svg>
        <Cpu className="h-5 w-5" />
      </div>
    </div>
  );
}
