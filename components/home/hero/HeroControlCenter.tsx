"use client";

import {
  CheckCheck,
  Cpu,
  Globe,
  Layers,
  Smartphone,
} from "lucide-react";
import {
  animate,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import {
  type CapabilityGraphData,
  HeroWorkflowGraph,
} from "./HeroWorkflowGraph";

const capabilities: {
  id: string;
  icon: typeof Globe;
  title: string;
  subtitle: string;
  graph: CapabilityGraphData;
}[] = [
  {
    id: "web",
    icon: Globe,
    title: "Web Platforms",
    subtitle: "Next.js & Cloud",
    graph: {
      id: "web",
      hubTitle: "GM IT · Web Core",
      hubMeta: "Architecture",
      nodes: {
        topLeft: {
          title: "Project Brief",
          label: "Scope",
          value: "Day 1",
        },
        topRight: {
          title: "UI/UX System",
          label: "Approved",
          value: "✓",
        },
        bottomLeft: {
          title: "Full-Stack Build",
          label: "QA Passed",
          value: "✓",
        },
        bottomRight: {
          title: "Cloud Launch",
          label: "On Schedule",
          value: "✓",
        },
      },
      toastLeft: {
        title: "100+ Projects",
        subtitle: "5+ years running",
      },
      toastRight: { title: "50+ Clients", subtitle: "4.9/5 average" },
    },
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile Apps",
    subtitle: "iOS & Android",
    graph: {
      id: "mobile",
      hubTitle: "GM IT · Mobile Lab",
      hubMeta: "Cross-Platform",
      nodes: {
        topLeft: {
          title: "App Flow",
          label: "Wireframes",
          value: "Day 2",
        },
        topRight: {
          title: "iOS Build",
          label: "TestFlight",
          value: "✓",
        },
        bottomLeft: {
          title: "Android APK",
          label: "60fps Native",
          value: "✓",
        },
        bottomRight: {
          title: "Store Release",
          label: "App & Play",
          value: "Live",
        },
      },
      toastLeft: { title: "45+ Apps", subtitle: "iOS & Android" },
      toastRight: { title: "4.9★ Rating", subtitle: "Store average" },
    },
  },
  {
    id: "design",
    icon: Layers,
    title: "UI/UX Systems",
    subtitle: "Figma to Code",
    graph: {
      id: "design",
      hubTitle: "GM IT · Design Ops",
      hubMeta: "Design Tokens",
      nodes: {
        topLeft: {
          title: "UX Audit",
          label: "User Flows",
          value: "Week 1",
        },
        topRight: {
          title: "Figma Kit",
          label: "Components",
          value: "120+",
        },
        bottomLeft: {
          title: "Interactive Proto",
          label: "Reviewed",
          value: "✓",
        },
        bottomRight: {
          title: "Code Handoff",
          label: "Tailwind Ready",
          value: "100%",
        },
      },
      toastLeft: { title: "80+ Systems", subtitle: "Pixel-exact UI" },
      toastRight: { title: "2x Faster", subtitle: "Dev handoff" },
    },
  },
  {
    id: "automation",
    icon: Cpu,
    title: "Automation",
    subtitle: "ERP & Workflows",
    graph: {
      id: "automation",
      hubTitle: "GM IT · Auto Engine",
      hubMeta: "Orchestration",
      nodes: {
        topLeft: {
          title: "Process Audit",
          label: "Bottlenecks",
          value: "Mapped",
        },
        topRight: {
          title: "CRM & ERP Sync",
          label: "Webhooks",
          value: "Live",
        },
        bottomLeft: {
          title: "Smart Alerts",
          label: "Zero Latency",
          value: "✓",
        },
        bottomRight: {
          title: "24/7 Pipeline",
          label: "Auto-Retry",
          value: "99.9%",
        },
      },
      toastLeft: {
        title: "40h/wk Saved",
        subtitle: "Per client team",
      },
      toastRight: { title: "Zero Manual", subtitle: "Automated ops" },
    },
  },
];

const milestones = [
  {
    title: "Fintech Portal v2",
    detail: "Next.js + Stripe API",
    time: "2d",
  },
  {
    title: "Logistics Mobile App",
    detail: "iOS & Android release",
    time: "5d",
  },
  { title: "ERP Automation", detail: "40 hrs/wk saved", time: "1w" },
  {
    title: "Healthcare Booking",
    detail: "99.98% uptime",
    time: "2w",
  },
  {
    title: "E-Commerce Suite",
    detail: "+180% conversion",
    time: "3w",
  },
  {
    title: "SaaS Analytics Hub",
    detail: "Real-time BI charts",
    time: "1m",
  },
  {
    title: "AI Support Desk",
    detail: "75% faster triage",
    time: "1m",
  },
  {
    title: "Inventory Sync API",
    detail: "Multi-warehouse ERP",
    time: "2m",
  },
];

const loopedMilestones = [
  ...milestones,
  ...milestones,
  ...milestones,
];

const statusBadgeClass =
  "inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-emerald-700";

function MilestoneWheelItem({
  item,
  containerRef,
}: {
  item: (typeof milestones)[number];
  containerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const itemRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    container: containerRef,
    target: itemRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.88, 1, 0.88],
  );
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.35, 1, 0.35],
  );

  return (
    <motion.div
      ref={itemRef}
      style={{ scale, opacity }}
      className="flex snap-center items-start gap-3 border-b border-line/60 px-5 py-3 text-[0.82rem] will-change-transform"
    >
      <CheckCheck className="mt-0.5 h-4 w-4 shrink-0 text-success" />
      <span>
        <b className="block font-medium text-heading">
          {item.title}
        </b>
        {item.detail}
      </span>
      <time className="ml-auto whitespace-nowrap text-[0.75rem] text-subtle">
        {item.time}
      </time>
    </motion.div>
  );
}

export function HeroControlCenter() {
  const [activeId, setActiveId] = useState("web");
  const activeCapability =
    capabilities.find((c) => c.id === activeId) ?? capabilities[0];

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: entryProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start 0.35"],
  });
  const smoothProgress = useSpring(entryProgress, {
    stiffness: 160,
    damping: 26,
    mass: 0.45,
  });
  const entryY = useTransform(smoothProgress, [0, 1], [160, 0]);
  const entryRotateX = useTransform(smoothProgress, [0, 1], [16, 0]);
  const entryScale = useTransform(smoothProgress, [0, 1], [0.94, 1]);
  const entryOpacity = useTransform(smoothProgress, [0, 0.35], [0.45, 1]);

  const [isSettled, setIsSettled] = useState(false);
  const isSettledRef = useRef(false);
  const [deliveredCount, setDeliveredCount] = useState(0);

  const milestonesScrollRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);

  useMotionValueEvent(entryProgress, "change", (latest) => {
    if (latest >= 0.82 && !isSettledRef.current) {
      isSettledRef.current = true;
      setIsSettled(true);
    } else if (latest < 0.72 && isSettledRef.current) {
      isSettledRef.current = false;
      setIsSettled(false);
    }
  });

  const normalizeLoopScroll = (el: HTMLDivElement) => {
    const oneSet = el.scrollHeight / 3;
    if (oneSet <= 0) return;
    if (el.scrollTop >= oneSet * 2) {
      el.scrollTop -= oneSet;
    } else if (el.scrollTop <= oneSet * 0.25) {
      el.scrollTop += oneSet;
    }
  };

  useEffect(() => {
    const el = milestonesScrollRef.current;
    if (!el) return;

    if (el.scrollHeight > 0) {
      el.scrollTop = el.scrollHeight / 3;
    }

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;

      if (isSettledRef.current && !isPausedRef.current && el.scrollHeight > el.clientHeight) {
        el.scrollTop += dt * 0.032;
        normalizeLoopScroll(el);
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (!isSettled) {
      setDeliveredCount(0);
      return;
    }
    const controls = animate(0, 100, {
      duration: 1.2,
      ease: [0.22, 0.61, 0.36, 1],
      onUpdate: (latest) => setDeliveredCount(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isSettled]);

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <motion.div
      ref={containerRef}
      style={
        isDesktop
          ? {
              y: entryY,
              rotateX: entryRotateX,
              scale: entryScale,
              opacity: entryOpacity,
              transformPerspective: 1200,
            }
          : undefined
      }
      className="relative z-[2] mx-auto mt-20 max-md:mt-14 will-change-transform"
    >
      <span
        className="pointer-events-none absolute -top-11 left-6 z-20 inline-flex -rotate-3 items-end gap-1.5 font-hand text-[1.45rem] font-semibold leading-none text-hl-text max-[1199.98px]:hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 64 46"
          className="h-[44px] w-[62px] translate-y-2 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.4]"
        >
          <path d="M56 10 C 34 8, 22 22, 24 40" />
          <path d="M16 32 L24 40 L32 31" />
        </svg>
        <span className="mb-3 font-hand">
          We build these — click to explore
        </span>
      </span>

      <div
        className="relative overflow-hidden rounded-t-[28px] border border-b-0 border-line-strong bg-surface text-left shadow-brand max-md:rounded-t-[20px]"
        role="region"
        aria-label="GM IT Solution delivery workflow"
      >
      <div className="flex items-center gap-4 border-b border-line px-5 py-3.5 max-sm:gap-3 max-sm:px-3.5 max-sm:py-3">
        <span className="flex shrink-0 gap-[7px]" aria-hidden="true">
          <span className="size-3 rounded-full bg-card-2 max-sm:size-2.5" />
          <span className="size-3 rounded-full bg-card-2 max-sm:size-2.5" />
          <span className="size-3 rounded-full bg-card-2 max-sm:size-2.5" />
        </span>
        <span className="min-w-0 flex-grow truncate text-[0.88rem] font-medium text-heading max-sm:text-[0.78rem]">
          GM IT Control Center · Product Engineering Pipeline
        </span>
        <span className={`${statusBadgeClass} shrink-0 max-md:hidden`}>
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Shipping live
        </span>
      </div>

      {/* Mobile & Tablet Capability Tabs */}
      <div className="hidden gap-2 overflow-x-auto border-b border-line bg-surface-card/70 px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[1199.98px]:flex">
        {capabilities.map((cap) => {
          const isActive = cap.id === activeId;
          return (
            <button
              key={`mobile-${cap.id}`}
              type="button"
              onClick={() => setActiveId(cap.id)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-[0.78rem] font-semibold transition-colors ${
                isActive
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-surface-card text-heading hover:border-brand/40"
              }`}
            >
              <cap.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {cap.title}
            </button>
          );
        })}
      </div>

      <div className="grid min-h-[520px] grid-cols-[240px_1fr_330px] max-[1399.98px]:grid-cols-[210px_1fr_290px] max-[1199.98px]:grid-cols-[1fr_300px] max-[991.98px]:grid-cols-1">
        {/* Left Sidebar */}
        <div className="border-r border-line px-3.5 py-5 max-[1199.98px]:hidden">
          <span className="mx-2 mb-3 block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-subtle">
            Core Capabilities
          </span>
          <div className="flex flex-col gap-1">
            {capabilities.map((cap) => {
              const isActive = cap.id === activeId;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setActiveId(cap.id)}
                  className={`flex w-full cursor-pointer items-center gap-3 rounded-[12px] p-2.5 text-left text-[0.88rem] text-heading transition-colors ${
                    isActive
                      ? "bg-card-2 font-medium"
                      : "hover:bg-card-2/60"
                  }`}
                >
                  <span
                    className={`grid size-9 shrink-0 place-items-center rounded-[10px] text-[1rem] transition-colors ${
                      isActive
                        ? "bg-[image:var(--grad)] text-white"
                        : "bg-card-2 text-heading"
                    }`}
                  >
                    <cap.icon className="w-4 h-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    {cap.title}
                    <small className="block text-[0.75rem] font-normal text-subtle">
                      {cap.subtitle}
                    </small>
                  </span>
                  <span
                    className={`size-2 shrink-0 rounded-full transition-colors ${
                      isActive
                        ? "bg-brand"
                        : "bg-line-strong"
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <div className="mx-2 mt-6 rounded-[14px] bg-surface-card p-4 text-[0.8rem]">
            Projects delivered
            <strong className="block font-heading text-[1.6rem] tabular-nums text-heading">
              {deliveredCount}+
            </strong>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-[6px] bg-card-2">
              <motion.span
                initial={{ width: "0%" }}
                animate={{ width: isSettled ? "72%" : "0%" }}
                transition={{
                  duration: 1.1,
                  ease: [0.22, 0.61, 0.36, 1],
                }}
                className="block h-full rounded-[6px] bg-[image:var(--grad)]"
              />
            </div>
          </div>
        </div>

        {/* Center Animated SVG Graph */}
        <HeroWorkflowGraph graph={activeCapability.graph} />

        {/* Right Scrollable Apple-Dial Milestones */}
        <div className="flex flex-col border-l border-line max-[991.98px]:border-t max-[991.98px]:border-l-0">
          <div className="flex items-center justify-between border-b border-line px-5 py-[18px] text-[0.88rem] font-semibold text-heading">
            Recent milestones
            <span className={statusBadgeClass}>
              <span className="size-1.5 rounded-full bg-emerald-500" />
              Live
            </span>
          </div>
          <div className="relative flex-grow">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-3 top-1/2 z-10 h-[58px] -translate-y-1/2 rounded-xl border border-brand/15 bg-brand/[0.04]"
            />
            <div
              ref={milestonesScrollRef}
              onScroll={(e) => normalizeLoopScroll(e.currentTarget)}
              onMouseEnter={() => {
                isPausedRef.current = true;
              }}
              onMouseLeave={() => {
                isPausedRef.current = false;
              }}
              onTouchStart={() => {
                isPausedRef.current = true;
              }}
              onTouchEnd={() => {
                isPausedRef.current = false;
              }}
              className="relative h-[450px] overflow-y-auto [mask-image:linear-gradient(transparent,#000_22%,#000_78%,transparent)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden max-[991.98px]:h-[260px]"
            >
              {loopedMilestones.map((item, idx) => (
                <MilestoneWheelItem
                  key={`${item.title}-${idx}`}
                  item={item}
                  containerRef={milestonesScrollRef}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </motion.div>
  );
}
