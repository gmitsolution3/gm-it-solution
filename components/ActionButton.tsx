"use client";

import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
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
      "bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] hover:shadow-[0_12px_28px_-12px_rgba(34,158,218,0.55)]",
    icon: "bg-[var(--hl)] text-[var(--hl-ink)] transition-colors duration-[350ms] ease-[var(--ease)] group-hover:bg-[var(--primary)]",
    fill: "bg-[var(--hl)]",
  },
  outline: {
    button:
      "border-[var(--line-strong)] bg-transparent text-[var(--heading)] hover:border-[var(--primary)] hover:bg-transparent hover:text-white",
    icon: "bg-[var(--card-2)] text-[var(--heading)] transition-colors duration-[350ms] ease-[var(--ease)] group-hover:bg-[var(--hl)] group-hover:text-[var(--hl-ink)]",
    fill: "bg-[var(--primary)]",
  },
  ink: {
    button:
      "bg-[var(--heading)] text-[var(--bg)] hover:bg-[var(--heading)] hover:text-[var(--bg)]",
    icon: "bg-[var(--accent)] text-[var(--accent-ink)]",
    fill: "bg-[var(--primary)]",
  },
};

const baseButtonClasses =
  "group relative inline-flex h-auto items-center gap-[14px] rounded-full border border-transparent py-[7px] pr-[7px] pl-[26px] font-[family-name:var(--heading-font)] text-[0.95rem] leading-none font-semibold whitespace-nowrap cursor-pointer overflow-hidden transition-[color,box-shadow,border-color] duration-[350ms] ease-[var(--ease)] active:translate-y-0";

const baseIconClasses =
  "relative z-10 grid size-[42px] shrink-0 place-items-center overflow-hidden rounded-full text-[1.15rem]";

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

  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(magY, { stiffness: 260, damping: 20, mass: 0.4 });

  const spotX = useMotionValue(0);
  const spotY = useMotionValue(0);
  const spotlightColor =
    variant === "outline"
      ? "rgba(34, 158, 218, 0.22)"
      : "rgba(255, 255, 255, 0.18)";
  const spotlightBg = useMotionTemplate`radial-gradient(120px circle at ${spotX}px ${spotY}px, ${spotlightColor}, transparent 70%)`;

  const updateCoords = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const updateMagnet = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotX.set(x);
    spotY.set(y);
    magX.set((x / rect.width - 0.5) * 10);
    magY.set((y / rect.height - 0.5) * 8);
  };

  const resetMagnet = () => {
    magX.set(0);
    magY.set(0);
  };

  const styles = variantStyles[variant];
  const mergedClassName = cn(baseButtonClasses, styles.button, className);

  const fillNode = (
    <span
      aria-hidden="true"
      style={{ left: coords.x, top: coords.y }}
      className={cn(
        "pointer-events-none absolute z-0 aspect-square w-[260%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-[750ms] ease-[var(--ease)]",
        styles.fill,
        fillClassName,
        isHovered ? "scale-100" : "scale-0",
      )}
    />
  );

  const iconContent = icon ?? <ArrowUpRight className="w-4 h-4" />;

  const contentNodes = (
    <>
      {fillNode}
      <motion.span
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className={cn(
          "pointer-events-none absolute inset-0 z-[1] rounded-full transition-opacity duration-300",
          isHovered ? "opacity-100" : "opacity-0",
        )}
      />
      <span className="relative z-10">{children}</span>
      <motion.span
        style={{ x: springX, y: springY }}
        className={cn(baseIconClasses, styles.icon, iconClassName)}
        aria-hidden="true"
      >
        <span className="grid place-items-center transition-transform duration-[400ms] ease-[var(--ease)] group-hover:translate-x-8 group-hover:-translate-y-8">
          {iconContent}
        </span>
        <span className="absolute inset-0 grid place-items-center -translate-x-8 translate-y-8 transition-transform duration-[400ms] ease-[var(--ease)] group-hover:translate-x-0 group-hover:translate-y-0">
          {iconContent}
        </span>
      </motion.span>
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const {
      href,
      target,
      rel,
      onMouseEnter,
      onMouseMove,
      onMouseLeave,
      ...anchorProps
    } = props;

    const handleMouseEnter: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
      updateCoords(e);
      updateMagnet(e);
      setIsHovered(true);
      onMouseEnter?.(e);
    };

    const handleMouseMove: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
      updateMagnet(e);
      onMouseMove?.(e);
    };

    const handleMouseLeave: React.MouseEventHandler<HTMLAnchorElement> = (e) => {
      updateCoords(e);
      resetMagnet();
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
            onMouseMove={handleMouseMove}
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
          onMouseMove={handleMouseMove}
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
    onMouseMove,
    onMouseLeave,
    ...buttonProps
  } = props as Omit<ActionButtonAsButtonProps, keyof ActionButtonBaseProps>;

  const handleMouseEnter: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    updateCoords(e);
    updateMagnet(e);
    setIsHovered(true);
    onMouseEnter?.(e);
  };

  const handleMouseMove: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    updateMagnet(e);
    onMouseMove?.(e);
  };

  const handleMouseLeave: React.MouseEventHandler<HTMLButtonElement> = (e) => {
    updateCoords(e);
    resetMagnet();
    setIsHovered(false);
    onMouseLeave?.(e);
  };

  return (
    <Button
      type={type}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...buttonProps}
      variant="ghost"
      className={mergedClassName}
    >
      {contentNodes}
    </Button>
  );
}
