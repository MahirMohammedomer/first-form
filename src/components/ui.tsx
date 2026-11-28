import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";
import { ArrowRight, PhoneIcon, TelegramIcon, WhatsAppIcon } from "./Icons";
import { CONTACT, tgLink, waLink } from "../i18n";
import { useLang } from "../context/LanguageContext";
import { useOffer } from "../context/OfferContext";
import { Button as ShadButton, type ButtonProps as ShadButtonProps } from "./shadcn/button";

type Variant = "primary" | "secondary" | "ghost" | "whatsapp" | "telegram" | "white" | "outline";
type Size = "sm" | "md" | "lg";

const variantMap: Record<Variant, NonNullable<ShadButtonProps["variant"]>> = {
  primary: "default",
  secondary: "secondary",
  ghost: "ghost",
  whatsapp: "whatsapp",
  telegram: "telegram",
  white: "white",
  outline: "outline",
};

const sizeMap: Record<Size, NonNullable<ShadButtonProps["size"]>> = {
  sm: "sm",
  md: "md",
  lg: "lg",
};

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  arrow?: boolean;
}

export function Button({ variant = "primary", size = "md", className, children, arrow, ...rest }: ButtonProps) {
  return (
    <ShadButton asChild variant={variantMap[variant]} size={sizeMap[size]} className={cn(arrow && "btn-arrow", className)}>
      <a {...rest}>
        {children}
        {arrow && <ArrowRight width={16} height={16} />}
      </a>
    </ShadButton>
  );
}

export function WhatsAppButton({ size = "md", className, children }: { size?: Size; className?: string; children?: ReactNode }) {
  const { lang, t } = useLang();
  const { offer } = useOffer();
  return (
    <Button variant="whatsapp" size={size} href={waLink(lang, offer?.code)} target="_blank" rel="noopener noreferrer" className={className}>
      <WhatsAppIcon width={18} height={18} />
      {children ?? t.hero.whatsapp}
    </Button>
  );
}

export function TelegramButton({
  size = "md",
  className,
  children,
  variant = "telegram",
}: {
  size?: Size;
  className?: string;
  children?: ReactNode;
  variant?: Variant;
}) {
  const { t, lang } = useLang();
  const { offer } = useOffer();
  return (
    <Button variant={variant} size={size} href={tgLink(lang, offer?.code)} target="_blank" rel="noopener noreferrer" className={className}>
      <TelegramIcon width={18} height={18} />
      {children ?? t.hero.telegram}
    </Button>
  );
}

export function CallButton({ size = "md", className, variant = "outline" }: { size?: Size; className?: string; variant?: Variant }) {
  const { t } = useLang();
  return (
    <Button variant={variant} size={size} href={`tel:${CONTACT.phoneIntl}`} className={className}>
      <PhoneIcon width={17} height={17} />
      {t.hero.call} {CONTACT.phoneDisplay}
    </Button>
  );
}

/** Small caps label with a printed rule, used above every section heading. */
export function Eyebrow({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span className={cn("h-px w-7", light ? "bg-white/40" : "bg-clay-500")} />
      <span
        className={cn(
          "text-[11px] font-semibold uppercase tracking-[0.2em]",
          light ? "text-white/60" : "text-clay-600",
        )}
      >
        {children}
      </span>
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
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
          "display-xl mt-5 text-[2.35rem] sm:text-[3.15rem] lg:text-[3.9rem]",
          light ? "text-paper" : "text-ink-950",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-pretty text-[16px] leading-relaxed sm:text-[17px]",
            align === "center" && "mx-auto",
            light ? "text-white/60" : "text-ink-500",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
