"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ActionButtonVariant = "filled" | "outline" | "ink";

const variantStyles: Record<
  ActionButtonVariant,
  { button: string; icon: string }
> = {
  filled: {
    button:
      "bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--primary-soft)]",
    icon: "bg-[var(--hl)] text-[var(--hl-ink)]",
  },
  outline: {
    button:
      "border-[var(--line-strong)] bg-transparent text-[var(--heading)] hover:bg-transparent hover:text-[var(--heading)]",
    icon: "bg-[var(--card-2)] text-[var(--heading)]",
  },
  ink: {
    button:
      "bg-[var(--heading)] text-[var(--bg)] hover:bg-[var(--heading)]/90",
    icon: "bg-[var(--accent)] text-[var(--accent-ink)]",
  },
};

const baseButtonClasses =
  "group relative inline-flex h-auto items-center gap-[14px] rounded-full border border-transparent py-[7px] pr-[7px] pl-[26px] font-[family-name:var(--heading-font)] text-[0.95rem] leading-none font-semibold whitespace-nowrap cursor-pointer overflow-hidden transition-[transform,box-shadow,background-color] duration-[350ms] ease-[var(--ease)] hover:-translate-y-0.5 active:translate-y-0";

const baseIconClasses =
  "grid size-[42px] shrink-0 place-items-center rounded-full text-[1.15rem] transition-transform duration-[400ms] ease-[var(--ease)] group-hover:-rotate-45";

export interface ActionButtonBaseProps {
  children: React.ReactNode;
  variant?: ActionButtonVariant;
  icon?: React.ReactNode;
  className?: string;
  iconClassName?: string;
}

export type ActionButtonAsLinkProps = ActionButtonBaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
    onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  };

export type ActionButtonAsButtonProps = ActionButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export type ActionButtonProps = ActionButtonAsLinkProps | ActionButtonAsButtonProps;

export function ActionButton({
  children,
  variant = "filled",
  icon,
  className,
  iconClassName,
  ...props
}: ActionButtonProps) {
  const styles = variantStyles[variant];
  const mergedClassName = cn(baseButtonClasses, styles.button, className);
  const iconNode = (
    <span className={cn(baseIconClasses, styles.icon, iconClassName)} aria-hidden="true">
      {icon ?? <ArrowUpRight className="w-4 h-4" />}
    </span>
  );

  if ("href" in props && props.href !== undefined) {
    const { href, target, rel, ...anchorProps } = props;
    const isExternalOrHash =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#") ||
      target === "_blank";

    if (isExternalOrHash) {
      return (
        <Button asChild className={mergedClassName} variant="ghost">
          <a href={href} target={target} rel={rel} {...anchorProps}>
            {children}
            {iconNode}
          </a>
        </Button>
      );
    }

    return (
      <Button asChild className={mergedClassName} variant="ghost">
        <Link href={href} {...anchorProps}>
          {children}
          {iconNode}
        </Link>
      </Button>
    );
  }

  const { type = "button", ...buttonProps } =
    props as Omit<ActionButtonAsButtonProps, keyof ActionButtonBaseProps>;
  return (
    <Button type={type} {...buttonProps} variant="ghost" className={mergedClassName}>
      {children}
      {iconNode}
    </Button>
  );
}
