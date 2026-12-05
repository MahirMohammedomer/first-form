import type { ReactNode } from "react";
import { cn } from "../../utils/cn";

/**
 * The kit the site's drawn screens are built from.
 *
 * One hairline card, one uppercase micro-label, one status pill, one footer
 * rule — used by the feature cards and by the page heroes, so every picture on
 * the site looks like it came out of the same product.
 */

/** The white screen itself: hairline edge, paper shadow, 14px corners. */
export const screen =
  "flex w-full flex-col rounded-[14px] border border-[rgba(23,21,15,0.09)] bg-[#fffdfa] p-[11px] " +
  "shadow-[0_1px_2px_rgba(23,21,15,0.05),0_18px_36px_-26px_rgba(23,21,15,0.45)]";

export const micro = "text-[10px] font-medium tracking-[0.085em] uppercase";
export const faint = "text-[#948d7d]";
export const body = "text-[#3a372f]";
export const hair = "border-[rgba(23,21,15,0.075)]";

/** The warm paper the screens sit on. */
export const stage =
  "radial-gradient(130% 92% at 50% 0%, #fbf8f0 0%, #f0e9d9 48%, #e5dac3 100%)";

export const pillTones = {
  sand: "bg-[#f2ede0] text-[#7d7767]",
  green: "bg-[#e7f1e5] text-[#3d6b4c]",
  amber: "bg-[#fbf0d8] text-[#8b6420]",
  blue: "bg-[#e9eefc] text-[#2f56d6]",
} as const;

export type PillTone = keyof typeof pillTones;

export function Pill({ tone = "sand", children }: { tone?: PillTone; children: ReactNode }) {
  return (
    <span className={cn("shrink-0 rounded-full px-[7px] py-[3px] text-[9.5px] font-medium whitespace-nowrap", pillTones[tone])}>
      {children}
    </span>
  );
}

/** Label on the left, status pill on the right — the top row of every screen. */
export function Head({ label, tag, tone }: { label: string; tag: string; tone?: PillTone }) {
  return (
    <div className="mb-[9px] flex items-center justify-between gap-2">
      <span className={cn(micro, faint)}>{label}</span>
      <Pill tone={tone}>{tag}</Pill>
    </div>
  );
}

export function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(screen, "max-w-[250px]", className)}>{children}</div>;
}

/** A hairline row with a label and a value, used inside the page artwork. */
export function Line({ label, value, tone }: { label: string; value: ReactNode; tone?: "green" }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[9.5px] text-[#3a372f]">{label}</span>
      <span className={cn("text-[9px] font-medium", tone === "green" ? "text-[#3d6b4c]" : faint)}>{value}</span>
    </div>
  );
}
