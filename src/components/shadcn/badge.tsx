import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap",
  {
    variants: {
      variant: {
        default: "border-transparent bg-ink-950 text-paper",
        outline: "border-ink-950/15 bg-transparent text-ink-600",
        forest: "border-forest-800/15 bg-forest-100 text-forest-800",
        clay: "border-clay-500/20 bg-clay-50 text-clay-600",
        ochre: "border-ochre-600/25 bg-ochre-100 text-ochre-600",
        inverse: "border-white/20 bg-white/10 text-white",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

export function Badge({
  className,
  variant,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { badgeVariants };
