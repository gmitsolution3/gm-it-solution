"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ActionButtonVariant = "filled" | "outline" | "ink";

const variantStyles: Record<
  ActionButtonVariant,
  { button: string; icon: string; fill: string }
> = {
  filled: {
    button:
      "bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]",
    icon: "bg-[var(--hl)] text-[var(--hl-ink)]",
    fill: "bg-[var(--primary-soft)]",
  },
  outline: {
    button:
      "border-[var(--line-strong)] bg-transparent text-[var(--heading)] hover:bg-transparent hover:text-[var(--heading)]",
    icon: "bg-[var(--card-2)] text-[var(--heading)]",
    fill: "bg-[var(--card-2)]",
  },
  ink: {
    button:
      "bg-[var(--heading)] text-[var(--bg)] hover:bg-[var(--heading)] hover:text-[var(--bg)]",
    icon: "bg-[var(--accent)] text-[var(--accent-ink)]",
    fill: "bg-[var(--primary)]",
  },
};

const baseButtonClasses =
  "group relative inline-flex h-auto items-center gap-[14px] rounded-full border border-transparent py-[7px] pr-[7px] pl-[26px] font-[family-name:var(--heading-font)] text-[0.95rem] leading-none font-semibold whitespace-nowrap cursor-pointer overflow-hidden transition-[box-shadow,border-color] duration-[350ms] ease-[var(--ease)] active:translate-y-0";

const baseIconClasses =
  "relative z-10 grid size-[42px] shrink-0 place-items-center rounded-full text-[1.15rem] transition-transform duration-[400ms] ease-[var(--ease)] group-hover:-rotate-45";

export interface ActionButtonBaseProps {
  children: React.ReactNode;
  variant?: ActionButtonVariant;
  icon?: React.ReactNode;
  className?: string;
  iconClassName?: string;
  fillClassName?: string;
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
  fillClassName,
  ...props
}: ActionButtonProps) {
  const [coords, setCoords] = React.useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = React.useState(false);

  const updateCoords = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const styles = variantStyles[variant];
  const mergedClassName = cn(baseButtonClasses, styles.button, className);

  const fillNode = (
    <span
      aria-hidden="true"
      style={{ left: coords.x, top: coords.y }}
      className={cn(
        "pointer-events-none absolute z-0 aspect-square w-[260%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-500 ease-[var(--ease)]",
        styles.fill,
        fillClassName,
        isHovered ? "scale-100" : "scale-0",
      )}
    />
  );

  const contentNodes = (
    <>
      {fillNode}
      <span className="relative z-10">{children}</span>
      <span
        className={cn(baseIconClasses, styles.icon, iconClassName)}
        aria-hidden="true"
      >
        {icon ?? <ArrowUpRight className="w-4 h-4" />}
      </span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const {
      href,
      target,
      rel,
      onMouseEnter,
      onMouseLeave,
      ...anchorProps
    } = props;

    const handleMouseEnter: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
      updateCoords(e);
      setIsHovered(true);
      onMouseEnter?.(e);
    };

    const handleMouseLeave: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
      updateCoords(e);
      setIsHovered(false);
      onMouseLeave?.(e);
    };

    const isExternalOrHash =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      href.startsWith("#") ||
      target === "_blank";

    if (isExternalOrHash) {
      return (
        <Button asChild className={mergedClassName} variant="ghost">
          <a
            href={href}
            target={target}
            rel={rel}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            {...anchorProps}
          >
            {contentNodes}
          </a>
        </Button>
      );
    }

    return (
      <Button asChild className={mergedClassName} variant="ghost">
        <Link
          href={href}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          {...anchorProps}
        >
          {contentNodes}
        </Link>
      </Button>
    );
  }

  const {
    type = "button",
    onMouseEnter,
    onMouseLeave,
    ...buttonProps
  } = props as Omit<ActionButtonAsButtonProps, keyof ActionButtonBaseProps>;

  const handleMouseEnter: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    updateCoords(e);
    setIsHovered(true);
    onMouseEnter?.(e);
  };

  const handleMouseLeave: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    updateCoords(e);
    setIsHovered(false);
    onMouseLeave?.(e);
  };

  return (
    <Button
      type={type}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...buttonProps}
      variant="ghost"
      className={mergedClassName}
    >
      {contentNodes}
    </Button>
  );
}
