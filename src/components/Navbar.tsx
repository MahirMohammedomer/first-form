import { useEffect, useState } from "react";
import { cn } from "../utils/cn";
import { useLang } from "../context/LanguageContext";
import { Button, TelegramButton, WhatsAppButton } from "./ui";
import { Menu, X } from "./Icons";
import { waLink } from "../i18n";
import { useOffer } from "../context/OfferContext";
import { OfferBar } from "./OfferBar";

export function Logo({ className, light }: { className?: string; light?: boolean }) {
  return (
    <a
      href="#top"
      className={cn("group inline-flex items-baseline gap-1.5", className)}
      aria-label="Firstform home"
    >
      <span
        className={cn(
          "font-display text-[23px] leading-none tracking-tight",
          light ? "text-paper" : "text-ink-950",
        )}
      >
        Firstform
      </span>
      <span className="h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-clay-500 transition-transform duration-500 ease-out group-hover:scale-150" />
    </a>
  );
}

export function LangToggle({ className, light }: { className?: string; light?: boolean }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      className={cn(
        "inline-flex items-center gap-0.5 rounded-full border p-0.5",
        light ? "border-white/20" : "border-ink-950/12",
        className,
      )}
    >
      {(
        [
          { code: "en" as const, label: "EN" },
          { code: "am" as const, label: "አማ" },
        ]
      ).map((l) => {
        const active = lang === l.code;
        return (
          <button
            key={l.code}
            type="button"
            onClick={() => setLang(l.code)}
            aria-pressed={active}
            lang={l.code}
            className={cn(
              "h-7 cursor-pointer rounded-full px-2.5 text-[12px] font-medium transition-colors duration-300",
              active
                ? light
                  ? "bg-paper text-ink-950"
                  : "bg-ink-950 text-paper"
                : light
                  ? "text-white/60 hover:text-white"
                  : "text-ink-500 hover:text-ink-950",
              l.code === "am" && "font-ethiopic",
            )}
          >
            {l.label}
          </button>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const { t, lang } = useLang();
  const { offer } = useOffer();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 12);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? Math.min(1, y / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const ids = ["work", "services", "pricing", "why", "faq"];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5] },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "#work", label: t.nav.work },
    { href: "#services", label: t.nav.services },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#why", label: t.nav.why },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "bg-paper/85 backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div
          aria-hidden
          className="absolute top-0 left-0 h-[2px] w-full origin-left bg-clay-500 transition-opacity duration-300"
          style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
        />
        <div
          aria-hidden
          className={cn(
            "absolute inset-x-0 bottom-0 h-px bg-ink-950/10 transition-opacity duration-500",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />

        <div className="container-x">
          <div className="pt-2">
            <OfferBar />
          </div>
          <nav aria-label="Primary" className="flex h-16 items-center justify-between gap-6">
            <Logo />

            <ul className="hidden items-center gap-7 lg:flex">
              {links.map((l) => {
                const isActive = active === l.href;
                return (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "link-underline pb-0.5 text-[14px] font-medium transition-colors duration-300",
                        isActive ? "text-ink-950" : "text-ink-600 hover:text-ink-950",
                      )}
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2.5">
              <LangToggle className="hidden sm:inline-flex" />
              <Button
                href={waLink(lang, offer?.code)}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="hidden md:inline-flex"
                arrow
              >
                {offer && (
                  <span className="rounded-full bg-ochre-400 px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-ink-950">
                    {t.offer.off}
                  </span>
                )}
                {t.nav.cta}
              </Button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-ink-950/12 text-ink-900 transition hover:bg-ink-950/[0.04] lg:hidden"
              >
                <Menu />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile sheet */}
      <div
        className={cn(
          "fixed inset-0 z-[60] transition-all duration-400 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-ink-950/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          className={cn(
            "absolute inset-x-0 top-0 rounded-b-[28px] bg-paper p-5 pb-8 shadow-lift transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            open ? "translate-y-0" : "-translate-y-full",
          )}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-ink-950/12 text-ink-900 transition hover:bg-ink-950/[0.04]"
            >
              <X />
            </button>
          </div>

          <ul className="mt-8 divide-y divide-ink-950/10 border-y border-ink-950/10">
            {links.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${60 + i * 40}ms` : "0ms" }}
                  className={cn(
                    "flex items-center justify-between py-4 transition-all duration-500",
                    open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                  )}
                >
                  <span className="font-display text-[26px] leading-none text-ink-950">{l.label}</span>
                  <span className="text-[12px] tabular-nums text-ink-400">0{i + 1}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2.5">
            <WhatsAppButton size="lg" className="w-full" />
            <TelegramButton size="lg" className="w-full" />
          </div>
          <div className="mt-5 flex justify-center">
            <LangToggle />
          </div>
        </div>
      </div>
    </>
  );
}
