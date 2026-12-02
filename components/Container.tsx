import * as React from "react";

import { cn } from "@/lib/utils";

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  children: React.ReactNode;
}

export function Container({
  as: Component = "div",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={cn(
        "mx-auto w-full max-w-[calc(var(--container)+var(--gutter)*2)] px-[var(--gutter)]",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
