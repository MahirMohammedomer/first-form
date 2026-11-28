import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

/**
 * MagicUI-style marquee. Pure CSS, duplicates its children for a seamless loop.
 * Pass decorative children only — the clone is aria-hidden.
 */
export function Marquee({
  children,
  reverse = false,
  pauseOnHover = true,
  duration = 44,
  fade = true,
  className,
}: {
  children: ReactNode;
  reverse?: boolean;
  pauseOnHover?: boolean;
  duration?: number;
  fade?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group flex w-full overflow-hidden",
        fade && "mask-fade-x",
        pauseOnHover && "marquee-pause",
        className,
      )}
    >
      {[0, 1].map((i) => (
        <div
          key={i}
          aria-hidden={i === 1}
          className={cn("marquee flex w-max shrink-0 items-center", reverse && "marquee-reverse")}
          style={{ ["--marquee-duration" as string]: `${duration}s` }}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
