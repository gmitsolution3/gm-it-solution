"use client";

import {
  Calendar,
  Clock,
  Cpu,
  FilePlus2,
  Layers,
  Rocket,
  Send,
} from "lucide-react";
import { motion } from "motion/react";

export interface CapabilityGraphData {
  id: string;
  hubTitle: string;
  hubMeta: string;
  nodes: {
    topLeft: { title: string; label: string; value: string };
    topRight: { title: string; label: string; value: string };
    bottomLeft: { title: string; label: string; value: string };
    bottomRight: { title: string; label: string; value: string };
  };
  toastLeft: { title: string; subtitle: string };
  toastRight: { title: string; subtitle: string };
}

const nodeBaseClass =
  "absolute z-[2] w-[210px] max-[1399.98px]:w-[180px] max-md:w-[144px] max-[380px]:w-[132px] -translate-x-1/2 -translate-y-1/2 rounded-[16px] border border-line-strong bg-surface-card p-[14px] max-md:p-2 text-[0.8rem] max-md:text-[0.72rem] shadow-brand";

export function HeroWorkflowGraph({
  graph,
}: {
  graph: CapabilityGraphData;
}) {
  return (
    <div className="relative overflow-hidden bg-surface bg-[radial-gradient(var(--line-strong)_1px,transparent_1px)] bg-[length:22px_22px] max-[991.98px]:min-h-[460px] max-md:min-h-[520px]">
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
          className="fill-none stroke-line-strong [stroke-width:2]"
          d="M200 123 C 200 260, 500 160, 500 280"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none stroke-line-strong [stroke-width:2]"
          d="M500 280 C 500 160, 800 250, 800 112"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none stroke-line-strong [stroke-width:2]"
          d="M500 280 C 500 400, 220 330, 220 459"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none stroke-line-strong [stroke-width:2]"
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

      {/* Mobile wiring SVG matching mobile node positions */}
      <svg
        className="pointer-events-none absolute inset-0 hidden h-full w-full max-md:block"
        viewBox="0 0 1000 560"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pulseGradMobile" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#086FB3" />
            <stop offset="1" stopColor="#229EDA" />
          </linearGradient>
        </defs>
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none stroke-line-strong [stroke-width:2]"
          d="M270 73 C 270 210, 500 180, 500 291"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none stroke-line-strong [stroke-width:2]"
          d="M500 291 C 500 190, 730 270, 730 190"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none stroke-line-strong [stroke-width:2]"
          d="M500 291 C 500 390, 270 330, 270 420"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none stroke-line-strong [stroke-width:2]"
          d="M500 291 C 500 430, 730 390, 730 504"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none [stroke:url(#pulseGradMobile)] [stroke-dasharray:60_600] [stroke-linecap:round] [stroke-width:3] animate-[dash_3s_linear_infinite]"
          d="M270 73 C 270 210, 500 180, 500 291"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none [stroke:url(#pulseGradMobile)] [stroke-dasharray:60_600] [stroke-linecap:round] [stroke-width:3] animate-[dash_3s_linear_-1s_infinite]"
          d="M500 291 C 500 190, 730 270, 730 190"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none [stroke:url(#pulseGradMobile)] [stroke-dasharray:60_600] [stroke-linecap:round] [stroke-width:3] animate-[dash_3s_linear_-2s_infinite]"
          d="M500 291 C 500 430, 730 390, 730 504"
        />
        <path
          vectorEffect="non-scaling-stroke"
          className="fill-none [stroke:url(#pulseGradMobile)] [stroke-dasharray:60_600] [stroke-linecap:round] [stroke-width:3] animate-[dash_3s_linear_infinite]"
          d="M500 291 C 500 390, 270 330, 270 420"
        />
      </svg>

      <motion.div
        key={graph.id}
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: [0.22, 0.61, 0.36, 1] }}
        className="relative h-full w-full"
      >
        <div
          className={`${nodeBaseClass} top-[22%] left-[20%] max-md:top-[13%] max-md:left-[27%]`}
        >
          <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-heading max-md:gap-2 max-md:text-[0.75rem]">
            <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-card-2 text-[0.95rem] text-heading max-md:size-6.5">
              <FilePlus2 className="w-3.5 h-3.5" />
            </span>
            <span className="min-w-0 leading-tight">{graph.nodes.topLeft.title}</span>
          </div>
          <div className="mt-2.5 flex justify-between border-t border-line pt-2.5 text-subtle max-md:hidden">
            <span>{graph.nodes.topLeft.label}</span>
            <span>{graph.nodes.topLeft.value}</span>
          </div>
        </div>

        <div
          className={`${nodeBaseClass} top-1/2 left-1/2 w-[240px] max-[1399.98px]:w-[210px] max-md:top-[52%] max-md:w-[164px] border-2 border-brand`}
        >
          <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-heading max-md:gap-2 max-md:text-[0.75rem]">
            <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-[image:var(--grad)] text-[0.95rem] text-white max-md:size-6.5">
              <Cpu className="w-3.5 h-3.5" />
            </span>
            <span className="min-w-0 leading-tight">{graph.hubTitle}</span>
          </div>
          <div className="mt-2.5 flex gap-1">
            <span className="h-1 w-[40%] rounded-[4px] bg-[image:var(--grad)] animate-[think_1.6s_ease-in-out_infinite]" />
            <span className="h-1 w-[25%] rounded-[4px] bg-[image:var(--grad)] animate-[think_1.6s_ease-in-out_0.2s_infinite]" />
            <span className="h-1 w-[20%] rounded-[4px] bg-[image:var(--grad)] animate-[think_1.6s_ease-in-out_0.4s_infinite]" />
          </div>
          <div className="mt-2.5 flex justify-between border-t border-line pt-2.5 text-subtle max-md:hidden">
            <span>{graph.hubMeta}</span>
            <span>Ready</span>
          </div>
        </div>

        <div
          className={`${nodeBaseClass} top-[20%] left-[80%] max-md:top-[34%] max-md:left-[73%]`}
        >
          <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-heading max-md:gap-2 max-md:text-[0.75rem]">
            <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-card-2 text-[0.95rem] text-heading max-md:size-6.5">
              <Layers className="w-3.5 h-3.5" />
            </span>
            <span className="min-w-0 leading-tight">{graph.nodes.topRight.title}</span>
          </div>
          <div className="mt-2.5 flex justify-between border-t border-line pt-2.5 text-subtle max-md:hidden">
            <span>{graph.nodes.topRight.label}</span>
            <span>{graph.nodes.topRight.value}</span>
          </div>
        </div>

        <div
          className={`${nodeBaseClass} top-[82%] left-[22%] max-md:top-[75%] max-md:left-[27%]`}
        >
          <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-heading max-md:gap-2 max-md:text-[0.75rem]">
            <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-card-2 text-[0.95rem] text-heading max-md:size-6.5">
              <Send className="w-3.5 h-3.5" />
            </span>
            <span className="min-w-0 leading-tight">{graph.nodes.bottomLeft.title}</span>
          </div>
          <div className="mt-2.5 flex justify-between border-t border-line pt-2.5 text-subtle max-md:hidden">
            <span>{graph.nodes.bottomLeft.label}</span>
            <span>{graph.nodes.bottomLeft.value}</span>
          </div>
        </div>

        <div
          className={`${nodeBaseClass} top-[80%] left-[78%] max-md:top-[90%] max-md:left-[73%]`}
        >
          <div className="flex items-center gap-2.5 text-[0.88rem] font-semibold text-heading max-md:gap-2 max-md:text-[0.75rem]">
            <span className="grid size-8 shrink-0 place-items-center rounded-[9px] bg-card-2 text-[0.95rem] text-heading max-md:size-6.5">
              <Calendar className="w-3.5 h-3.5" />
            </span>
            <span className="min-w-0 leading-tight">{graph.nodes.bottomRight.title}</span>
          </div>
          <div className="mt-2.5 flex justify-between border-t border-line pt-2.5 text-subtle max-md:hidden">
            <span>{graph.nodes.bottomRight.label}</span>
            <span>{graph.nodes.bottomRight.value}</span>
          </div>
        </div>

        <div className="absolute top-[46%] left-[6%] z-[3] flex items-center gap-2.5 rounded-[14px] bg-hl px-4 py-3 text-[0.85rem] font-semibold text-hl-ink shadow-brand animate-[floaty_6s_ease-in-out_infinite] max-md:top-2.5 max-md:right-2.5 max-md:left-auto max-md:gap-2 max-md:px-2.5 max-md:py-1.5 max-md:text-[0.7rem]">
          <Rocket className="w-4 h-4" />
          <span>
            {graph.toastLeft.title}
            <small className="block font-normal opacity-75">
              {graph.toastLeft.subtitle}
            </small>
          </span>
        </div>

        <div className="absolute top-[44%] right-[4%] z-[3] flex items-center gap-2.5 rounded-[14px] border border-line-strong bg-card-2 px-4 py-3 text-[0.85rem] font-semibold text-heading shadow-brand animate-[floaty_6s_ease-in-out_-3s_infinite] max-md:hidden">
          <Clock className="w-4 h-4" />
          <span>
            {graph.toastRight.title}
            <small className="block font-normal opacity-75">
              {graph.toastRight.subtitle}
            </small>
          </span>
        </div>
      </motion.div>
    </div>
  );
}
