import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../utils/cn";

const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-tight transition-all duration-300 ease-out select-none active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-forest-800 text-paper shadow-[inset_0_1px_0_rgb(255_255_255/0.1),0_10px_26px_-14px_rgb(23_53_42/0.7)] hover:bg-forest-700",
        clay: "bg-clay-500 text-white shadow-[0_10px_26px_-14px_rgb(190_68_41/0.8)] hover:bg-clay-600",
        outline:
          "border border-ink-950/15 bg-transparent text-ink-950 hover:border-ink-950/35 hover:bg-ink-950/[0.035]",
        secondary: "border border-ink-950/10 bg-paper-2 text-ink-900 hover:bg-ink-100",
        ghost: "text-ink-700 hover:bg-ink-950/[0.05] hover:text-ink-950",
        white: "bg-white text-ink-950 shadow-soft hover:bg-paper",
        whatsapp:
          "bg-[#25d366] text-white shadow-[0_10px_26px_-14px_rgb(37_211_102/0.8)] hover:bg-[#1fbf5b]",
        telegram:
          "bg-[#2aabee] text-white shadow-[0_10px_26px_-14px_rgb(42_171_238/0.8)] hover:bg-[#1d9bdc]",
      },
      size: {
        sm: "h-9 px-4 text-[13px] gap-1.5",
        md: "h-11 px-5 text-[15px]",
        lg: "h-[3.25rem] px-7 text-[15px]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
