import { FolderOpen } from "lucide-react";

import { ActionButton } from "@/components/ActionButton";

export default function PortfolioEmpty() {
  return (
    <div className="mx-auto max-w-xl rounded-[28px] border border-line bg-surface-card px-6 py-16 text-center shadow-[0_12px_36px_-18px_rgba(11,25,44,0.12)]">
      <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl border border-brand/20 bg-brand/[0.08] text-brand">
        <FolderOpen className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="m-0 mb-2 font-heading text-2xl font-bold text-heading">
        No Projects Found
      </h3>
      <p className="mx-auto mb-7 max-w-md text-sm leading-relaxed text-body">
        We&apos;re curating our latest client builds. Check back soon or reach
        out to discuss your project.
      </p>
      <ActionButton href="/contact">Start Your Project</ActionButton>
    </div>
  );
}
