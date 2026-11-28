import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

/** MagicUI-style animated shiny text. */
export function AnimatedShinyText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={cn("shiny-text inline-block", className)}>{children}</span>;
}
