import type { MouseEvent, ReactNode } from "react";
import { cn } from "../../utils/cn";

/**
 * Aceternity-style card spotlight: a radial highlight that follows the pointer.
 * The glow itself lives in the `.spotlight` utility so it costs no extra DOM.
 */
export function SpotlightCard({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  const onMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Tag onMouseMove={onMouseMove} className={cn("spotlight", className)}>
      {children}
    </Tag>
  );
}
