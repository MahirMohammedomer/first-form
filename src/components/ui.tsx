import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import { ArrowRight, PhoneIcon, TelegramIcon, WhatsAppIcon } from "./Icons";
import { useOffer } from "../context/OfferContext";
import { useSite } from "../lib/useSite";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "telegram" | "white" | "sunset";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  arrow?: boolean;
}

const variants: Record<Variant, string> = {
  // The Freefall signature: a deep-navy pill with a soft inner top light.
  primary:
    "bg-night text-white hover:bg-night-800 shadow-[0_1px_0_rgba(255,255,255,0.14)_inset,0_12px_28px_-12px_rgba(13,21,38,0.6)]",
  secondary: "bg-paper text-ink-900 border border-ink-900/12 hover:border-ink-900/25 hover:bg-cream",
  ghost: "text-ink-700 hover:text-ink-950 hover:bg-ink-950/5",
  whatsapp: "bg-[#25d366] text-white hover:bg-[#1fbf5b] shadow-[0_10px_26px_-12px_rgba(37,211,102,0.7)]",
  telegram: "bg-[#2aabee] text-white hover:bg-[#1d9bdc] shadow-[0_10px_26px_-12px_rgba(42,171,238,0.7)]",
  white: "bg-white text-ink-950 hover:bg-ink-100 shadow-[0_10px_28px_-14px_rgba(255,255,255,0.5)]",
  // Warm ember pill for the moments that deserve heat.
  sunset:
    "bg-gradient-to-b from-[#5b8ffb] via-accent-500 to-accent-600 text-white hover:brightness-105 shadow-[0_1px_0_rgba(255,255,255,0.35)_inset,0_12px_30px_-10px_rgba(224,78,26,0.65)]",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[13px] gap-1.5",
  md: "h-11 px-5 text-[15px] gap-2",
  lg: "h-13 px-7 text-base gap-2.5",
};

export function Button({ variant = "primary", size = "md", className, children, arrow, ...rest }: ButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center rounded-full font-medium tracking-tight transition-all duration-300 ease-out active:scale-[0.98] select-none",
        variants[variant],
        sizes[size],
        arrow && "btn-arrow",
        className,
      )}
      {...rest}
    >
      {children}
      {arrow && <ArrowRight width={16} height={16} />}
    </a>
  );
}

export function WhatsAppButton({ size = "md", className, children }: { size?: Size; className?: string; children?: ReactNode }) {
  const { t, wa } = useSite();
  const { offer } = useOffer();
  return (
    <Button variant="whatsapp" size={size} href={wa(offer?.code)} target="_blank" rel="noopener noreferrer" className={className}>
      <WhatsAppIcon width={18} height={18} />
      {children ?? t.hero.whatsapp}
    </Button>
  );
}

export function TelegramButton({ size = "md", className, children, variant = "telegram" }: { size?: Size; className?: string; children?: ReactNode; variant?: Variant }) {
  const { t, tg } = useSite();
  const { offer } = useOffer();
  return (
    <Button variant={variant} size={size} href={tg(offer?.code)} target="_blank" rel="noopener noreferrer" className={className}>
      <TelegramIcon width={18} height={18} />
      {children ?? t.hero.telegram}
    </Button>
  );
}

export function CallButton({ size = "md", className, variant = "secondary" }: { size?: Size; className?: string; variant?: Variant }) {
  const { t, contact, tel } = useSite();
  return (
    <Button variant={variant} size={size} href={tel} className={className}>
      <PhoneIcon width={17} height={17} />
      {t.hero.call} {contact.phoneDisplay}
    </Button>
  );
}

export function Eyebrow({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]",
        light ? "text-white/70" : "text-ink-500",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-2 w-2 rounded-full",
          light ? "bg-accent-400" : "bg-accent-500",
        )}
      />
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2
        className={cn(
          "mt-4 text-balance text-[2.1rem] font-semibold leading-[1.06] tracking-tightest sm:text-[2.9rem] lg:text-[3.4rem]",
          light ? "text-white" : "text-ink-950",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={cn("mt-5 text-balance text-[17px] leading-relaxed sm:text-[19px]", light ? "text-white/70" : "text-ink-500")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
