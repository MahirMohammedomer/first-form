import * as React from "react";
import { cn } from "../../utils/cn";

export function Input({ className, type, ...props }: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type={type}
      className={cn(
        "flex h-12 w-full rounded-xl border border-ink-950/15 bg-white px-4 text-[15px] text-ink-900 shadow-[inset_0_1px_2px_rgb(20_17_14/0.04)] transition-colors",
        "placeholder:text-ink-400 hover:border-ink-950/25",
        "focus-visible:border-forest-800 focus-visible:ring-4 focus-visible:ring-forest-800/10 focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "h-12 w-full rounded-xl border border-ink-950/15 bg-white px-4 text-[15px] text-ink-900",
        "transition-colors hover:border-ink-950/25",
        "focus-visible:border-forest-800 focus-visible:ring-4 focus-visible:ring-forest-800/10 focus-visible:outline-none",
        className,
      )}
      {...props}
    />
  );
}
