import {
  Calendar,
  CheckCheck,
  Clock,
  Cpu,
  FilePlus2,
  Globe,
  Layers,
  Send,
  Smartphone,
  Zap,
} from "lucide-react";

const capabilities = [
  {
    icon: Globe,
    title: "Web Platforms",
    subtitle: "Next.js & Cloud",
    active: true,
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    subtitle: "iOS & Android",
    active: false,
  },
  {
    icon: Layers,
    title: "UI/UX Systems",
    subtitle: "Figma to Code",
    active: false,
  },
  {
    icon: Cpu,
    title: "Automation",
    subtitle: "ERP & Workflows",
    active: false,
  },
];

const milestones = [
  { title: "Fintech Portal v2", detail: "Next.js + Stripe API", time: "2d" },
  {
    title: "Logistics Mobile App",
    detail: "iOS & Android release",
    time: "5d",
  },
  { title: "ERP Automation", detail: "40 hrs/wk saved", time: "1w" },
  { title: "Healthcare Booking", detail: "99.98% uptime", time: "2w" },
  { title: "E-Commerce Suite", detail: "+180% conversion", time: "3w" },
  { title: "Fintech Portal v2", detail: "Next.js + Stripe API", time: "2d" },
  {
    title: "Logistics Mobile App",
    detail: "iOS & Android release",
    time: "5d",
  },
  { title: "ERP Automation", detail: "40 hrs/wk saved", time: "1w" },
];

const nodeBaseClass =
  "absolute z-[2] w-[210px] max-[1399.98px]:w-[180px] max-md:w-[160px] -translate-x-1/2 -translate-y-1/2 rounded-[16px] border border-[var(--line-strong)] bg-[var(--card)] p-[14px] max-md:p-2.5 text-[0.8rem] max-md:text-[0.72rem] shadow-[var(--shadow)]";

const dotClass =
  "inline-block size-2 rounded-full bg-[var(--success)] shadow-[0_0_0_4px_color-mix(in_srgb,var(--success)_22%,transparent)]";

const pillClass =
  "inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--card-2)] px-3 py-[5px] text-[0.78rem] font-medium text-[var(--heading)]";

export function HeroControlCenter() {
  return (
    <div
      className="relative z-[2] mx-auto mt-20 max-md:mt-14 overflow-hidden rounded-t-[28px] border border-b-0 border-[var(--line-strong)] bg-[var(--surface)] text-left shadow-[var(--shadow)]"
      role="region"
      aria-label="GM IT Solution delivery workflow"
    >
      <div
        className="flex items-center gap-4 border-b border-[var(--line)] px-5 py-3.5"
        aria-hidden="true"
      >
        <span className="flex gap-[7px]">
          <span className="size-3 rounded-full bg-[var(--card-2)]" />
          <span className="size-3 rounded-full bg-[var(--card-2)]" />
          <span className="size-3 rounded-full bg-[var(--card-2)]" />
        </span>
        <span className="flex-grow text-[0.88rem] font-medium text-[var(--heading)]">
          GM IT Control Center · Product Engineering Pipeline
        </span>
        <span className={`${pillClass} max-md:hidden`}>
          <span className={dotClass} />
          Shipping live
        </span>
      </div>

      <div
        className="grid min-h-[520px] grid-cols-[240px_1fr_330px] max-[1399.98px]:grid-cols-[210px_1fr_290px] max-[1199.98px]:grid-cols-[1fr_300px] max-[991.98px]:grid-cols-1"
        aria-hidden="true"
      >
        {/* Left Sidebar */}
        <div className="border-r border-[var(--line)] px-3.5 py-5 max-[1199.98px]:hidden">
          <span className="mx-2 mb-3 block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--muted)]">
            Core Capabilities
          </span>
          {capabilities.map((cap) => (
            <div
              key={cap.title}
              className={`flex items-center gap-3 rounded-[12px] p-2.5 text-[0.88rem] text-[var(--heading)] ${
                cap.active ? "bg-[var(--card-2)]" : ""
              }`}
            >
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-[10px] text-[1rem] ${
                  cap.active
                    ? "bg-[image:var(--grad)] text-white"
                    : "bg-[var(--card-2)] text-[var(--heading)]"
                }`}
              >
                <cap.icon className="w-4 h-4" />
              </span>
              <span>
                {cap.title}
                <small className="block text-[0.75rem] text-[var(--muted)]">
                  {cap.subtitle}
                </small>
              </span>
              <span className={`ml-auto ${dotClass}`} />
            </div>
          ))}
          <div className="mx-2 mt-6 rounded-[14px] bg-[var(--card)] p-4 text-[0.8rem]">
            Projects delivered
            <strong className="block font-[family-name:var(--heading-font)] text-[1.6rem] text-[var(--heading)]">
              100+
            </strong>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-[6px] bg-[var(--card-2)]">
              <span className="block h-full w-[72%] rounded-[6px] bg-[image:var(--grad)]" />
            </div>
          </div>
        </div>

        {/* Center Animated SVG Graph */}
        <div className="relative overflow-hidden bg-[var(--bg)] bg-[radial-gradient(var(--line-strong)_1px,transparent_1px)] bg-[length:22px_22px] max-[991.98px]:min-h-[460px] max-md:min-h-[520px]">
          <svg
            className="absolute inset-0 h-full w-full max-md:hidden"
            viewBox="0 0 1000 560"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="pulseGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#086FB3" />
                <stop offset="1" stopColor="#229EDA" />
              </linearGradient>
            </defs>
            <path
              vectorEffect="non-scaling-stroke"
              className="fill-none stroke-[var(--line-strong)] [stroke-width:2]"
              d="M200 123 C 200 260, 500 160, 500 280"
            />
            <path
              vectorEffect="non-scaling-stroke"
              className="fill-none stroke-[var(--line-strong)] [stroke-width:2]"
              d="M500 280 C 500 160, 800 250, 800 112"
            />
            <path
              vectorEffect="non-scaling-stroke"
              className="fill-none stroke-[var(--line-strong)] [stroke-width:2]"
              d="M500 280 C 500 400, 220 330, 220 459"
            />
            <path
              vectorEffect="non-scaling-stroke"
              className="fill-none stroke-[var(--line-strong)] [stroke-width:2]"
              d="M500 280 C 500 400, 780 330, 780 448"
            />
            <path
              vectorEffect="non-scaling-stroke"
              className="fill-none [stroke:url(#pulseGrad)] [stroke-dasharray:60_600] [stroke-linecap:round] [stroke-width:3] animate-[dash_3s_linear_infinite]"
              d="M200 123 C 200 260, 500 160, 500 280"
            />
            <path
              vectorEffect="non-scaling-stroke"
              className="fill-none [stroke:url(#pulseGrad)] [stroke-dasharray:60_600] [stroke-linecap:round] [stroke-width:3] animate-[dash_3s_linear_-1s_infinite]"
              d="M500 280 C 500 160, 800 250, 800 112"
            />
            <path
              vectorEffect="non-scaling-stroke"
              className="fill-none [stroke:url(#pulseGrad)] [stroke-dasharray:60_600] [stroke-linecap:round] [stroke-width:3] animate-[dash_3s_linear_-2s_infinite]"
              d="M500 280 C 500 400, 780 330, 780 448"
            />
            <path
              vectorEffect="non-scaling-stroke"
              className="fill-none [stroke:url(#pulseGrad)] [stroke-dasharray:60_600] [stroke-linecap:round] [stroke-width:3] animate-[dash_3s_linear_infinite]"
              d="M500 280 C 500 400, 220 330, 220 459"
            />
          </svg>

          <div
            className={`${nodeBaseClass} top-[22%] left-[20%] max-md:top-[13%] max-md:left-[27%]`}
          >
            <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-[var(--heading)]">
              <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-[var(--card-2)] text-[0.95rem] text-[var(--heading)]">
                <FilePlus2 className="w-3.5 h-3.5" />
              </span>
              Project Brief
            </div>
            <div className="mt-2.5 flex justify-between border-t border-[var(--line)] pt-2.5 text-[var(--muted)] max-md:hidden">
              <span>Scope</span>
              <span>Day 1</span>
            </div>
          </div>

          <div
            className={`${nodeBaseClass} top-1/2 left-1/2 w-[240px] max-[1399.98px]:w-[210px] max-md:top-[52%] max-md:w-[170px] border-2 border-[var(--primary)]`}
          >
            <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-[var(--heading)]">
              <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-[image:var(--grad)] text-[0.95rem] text-white">
                <Cpu className="w-3.5 h-3.5" />
              </span>
              GM IT · Core Team
            </div>
            <div className="mt-2.5 flex gap-1">
              <span className="h-1 w-[40%] rounded-[4px] bg-[image:var(--grad)] animate-[think_1.6s_ease-in-out_infinite]" />
              <span className="h-1 w-[25%] rounded-[4px] bg-[image:var(--grad)] animate-[think_1.6s_ease-in-out_0.2s_infinite]" />
              <span className="h-1 w-[20%] rounded-[4px] bg-[image:var(--grad)] animate-[think_1.6s_ease-in-out_0.4s_infinite]" />
            </div>
            <div className="mt-2.5 flex justify-between border-t border-[var(--line)] pt-2.5 text-[var(--muted)] max-md:hidden">
              <span>Architecture</span>
              <span>Ready</span>
            </div>
          </div>

          <div
            className={`${nodeBaseClass} top-[20%] left-[80%] max-md:top-[30%] max-md:left-[73%]`}
          >
            <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-[var(--heading)]">
              <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-[var(--card-2)] text-[0.95rem] text-[var(--heading)]">
                <Layers className="w-3.5 h-3.5" />
              </span>
              UI/UX System
            </div>
            <div className="mt-2.5 flex justify-between border-t border-[var(--line)] pt-2.5 text-[var(--muted)] max-md:hidden">
              <span>Approved</span>
              <span>✓</span>
            </div>
          </div>

          <div
            className={`${nodeBaseClass} top-[82%] left-[22%] max-md:top-[75%] max-md:left-[27%]`}
          >
            <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-[var(--heading)]">
              <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-[var(--card-2)] text-[0.95rem] text-[var(--heading)]">
                <Send className="w-3.5 h-3.5" />
              </span>
              Full-Stack Build
            </div>
            <div className="mt-2.5 flex justify-between border-t border-[var(--line)] pt-2.5 text-[var(--muted)] max-md:hidden">
              <span>QA Passed</span>
              <span>✓</span>
            </div>
          </div>

          <div
            className={`${nodeBaseClass} top-[80%] left-[78%] max-md:top-[90%] max-md:left-[73%]`}
          >
            <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-[var(--heading)]">
              <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-[var(--card-2)] text-[0.95rem] text-[var(--heading)]">
                <Calendar className="w-3.5 h-3.5" />
              </span>
              Cloud Launch
            </div>
            <div className="mt-2.5 flex justify-between border-t border-[var(--line)] pt-2.5 text-[var(--muted)] max-md:hidden">
              <span>On Schedule</span>
              <span>✓</span>
            </div>
          </div>

          <div className="absolute top-[46%] left-[6%] z-[3] flex items-center gap-2.5 rounded-[14px] bg-[var(--hl)] px-4 py-3 text-[0.85rem] font-semibold text-[var(--hl-ink)] shadow-[var(--shadow)] animate-[floaty_6s_ease-in-out_infinite] max-md:top-[3%] max-md:right-[4%] max-md:left-auto">
            <Zap className="w-4 h-4" />
            <span>
              100+ Projects
              <small className="block font-normal opacity-75">
                5+ years running
              </small>
            </span>
          </div>

          <div className="absolute top-[44%] right-[4%] z-[3] flex items-center gap-2.5 rounded-[14px] border border-[var(--line-strong)] bg-[var(--card-2)] px-4 py-3 text-[0.85rem] font-semibold text-[var(--heading)] shadow-[var(--shadow)] animate-[floaty_6s_ease-in-out_-3s_infinite] max-md:hidden">
            <Clock className="w-4 h-4" />
            <span>
              50+ Clients
              <small className="block font-normal opacity-75">
                4.9/5 average
              </small>
            </span>
          </div>
        </div>

        {/* Right Live Log */}
        <div className="flex flex-col border-l border-[var(--line)] max-[991.98px]:border-t max-[991.98px]:border-l-0">
          <div className="flex items-center justify-between border-b border-[var(--line)] px-5 py-[18px] text-[0.88rem] font-semibold text-[var(--heading)]">
            Recent milestones
            <span className={pillClass}>
              <span className={dotClass} />
              Live
            </span>
          </div>
          <div className="relative h-0 min-h-[300px] flex-grow overflow-hidden [mask-image:linear-gradient(transparent,#000_15%,#000_85%,transparent)] max-[991.98px]:h-[260px] max-[991.98px]:min-h-0 max-[991.98px]:flex-grow-0">
            <div className="animate-[scrollUp_22s_linear_infinite]">
              {milestones.map((item, idx) => (
                <div
                  key={`${item.title}-${idx}`}
                  className="flex gap-3 border-b border-[var(--line)] px-5 py-3.5 text-[0.82rem]"
                >
                  <CheckCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                  <span>
                    <b className="block font-medium text-[var(--heading)]">
                      {item.title}
                    </b>
                    {item.detail}
                  </span>
                  <time className="ml-auto whitespace-nowrap text-[0.75rem] text-[var(--muted)]">
                    {item.time}
                  </time>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
