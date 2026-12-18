import { useEffect, useId, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { useLang } from "../context/LanguageContext";
import { useSite } from "../lib/useSite";
import { Button, TelegramButton, WhatsAppButton } from "./ui";
import { Menu, X } from "./Icons";
import { useOffer } from "../context/OfferContext";
import { OfferBar } from "./OfferBar";
import { Link, useRouter } from "../lib/router";
import { otherLangPath, withLang } from "../lib/routes";
import { serviceText } from "../content/pages";
import { SERVICE_IDS } from "../lib/routes";
import { isAdminPath } from "../lib/adminPath";
import { ArrowRight } from "./Icons";

export function Logo({ className, light }: { className?: string; light?: boolean }) {
  const { t, images, lang } = useSite();
  const custom = images.logo?.url?.trim();
  const formFill = light ? "#f4f6ff" : "#101a30";
  const uid = useId().replace(/[:]/g, "");

  return (
    <Link to={withLang("/", lang)} className={cn("group inline-flex items-center", className)} aria-label={t.a11y.home}>
      {custom ? (
        <img
          src={custom}
          alt={t.images.logoAlt}
          className="h-8 w-auto max-w-[190px] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-10"
        />
      ) : (
        <svg
          viewBox="0 0 244 72"
          role="img"
          aria-label={t.images.logoAlt}
          className="h-8 w-auto transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-10"
        >
          <title>{t.images.logoAlt}</title>
          <defs>
            <linearGradient id={`ff-tile-${uid}`} x1="0.12" y1="0.04" x2="0.9" y2="0.96">
              <stop offset="0" stopColor="#3d7bff" />
              <stop offset="0.45" stopColor="#2f6bff" />
              <stop offset="1" stopColor="#1743c4" />
            </linearGradient>
            <linearGradient id={`ff-sheen-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="0.18" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <linearGradient id={`ff-word-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#2f6bff" />
              <stop offset="1" stopColor="#1743c4" />
            </linearGradient>
          </defs>
          {/* Mark: a bold blade-F on a royal gradient tile */}
          <g transform="translate(2 3)">
            <rect width="66" height="66" rx="17" fill={`url(#ff-tile-${uid})`} />
            <rect width="66" height="66" rx="17" fill={`url(#ff-sheen-${uid})`} />
            <g transform="translate(1 1) scale(1.015)" fill="#ffffff">
              <path d="M18.5 15h27.6a2.6 2.6 0 0 1 1.9 4.4l-6.2 6.4a2.6 2.6 0 0 1-1.9 1H18.5a2.6 2.6 0 0 1-2.6-2.6V17.6a2.6 2.6 0 0 1 2.6-2.6z" />
              <path d="M18.5 31h21.5a2.6 2.6 0 0 1 1.9 4.4l-6.2 6.4a2.6 2.6 0 0 1-1.9 1H18.5a2.6 2.6 0 0 1-2.6-2.6v-6.6a2.6 2.6 0 0 1 2.6-2.6z" />
              <rect x="15.9" y="15" width="9.2" height="36.8" rx="3.2" />
            </g>
          </g>
          {/* Wordmark: two tones, Inter tight caps */}
          <text x="84" y="46.5" fontFamily="Inter, 'Noto Sans Ethiopic', sans-serif" fontSize="33" fontWeight="800" letterSpacing="-1.1" fill={`url(#ff-word-${uid})`}>
            First<tspan fontWeight="500" fill={formFill}>
              form
            </tspan>
          </text>
        </svg>
      )}
    </Link>
  );
}

export function LangToggle({ className, light, compact }: { className?: string; light?: boolean; compact?: boolean }) {
  const { lang, setLang, t } = useLang();
  const { navigate, pathname } = useRouter();

  // The language switch is a real URL change, so a shared link keeps its language.
  const choose = (next: "en" | "am") => {
    if (next === lang) return;
    setLang(next);
    if (!isAdminPath(pathname)) navigate(otherLangPath(pathname, next));
  };

  return (
    <div
      role="group"
      aria-label={t.nav.langLabel}
      className={cn(
        "relative inline-flex h-9 items-center rounded-full p-1 text-[13px] font-medium",
        compact && "h-8 text-[11px] sm:h-9 sm:text-[13px]",
        light ? "bg-white/10 text-white/70" : "bg-ink-100 text-ink-500",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full shadow-soft transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
          light ? "bg-white" : "bg-white",
          lang === "am" ? "translate-x-full" : "translate-x-0",
        )}
        style={{ left: 4 }}
      />
      <button
        type="button"
        onClick={() => choose("en")}
        aria-pressed={lang === "en"}
        className={cn(
          "relative z-10 h-7 w-12 rounded-full transition-colors",
          compact && "h-6 w-9 sm:h-7 sm:w-12",
          lang === "en" && "text-ink-950",
        )}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => choose("am")}
        aria-pressed={lang === "am"}
        lang="am"
        className={cn(
          "relative z-10 h-7 w-12 rounded-full font-ethiopic transition-colors",
          compact && "h-6 w-9 sm:h-7 sm:w-12",
          lang === "am" && "text-ink-950",
        )}
      >
        አማ
      </button>
    </div>
  );
}

export function Navbar() {
  const { t, lang } = useLang();
  const { wa } = useSite();
  const { offer } = useOffer();
  const { route } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  // The scroll-progress bar is written straight to the DOM: no React render per frame.
  const progressBar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    let lastScrolled = false;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        const next = y > 12;
        if (next !== lastScrolled) {
          lastScrolled = next;
          setScrolled(next); // only when it actually flips
        }
        const bar = progressBar.current;
        if (bar) {
          const max = document.documentElement.scrollHeight - window.innerHeight;
          bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
        }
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
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close the menus whenever the route changes.
  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [route?.path]);

  const links = [
    { href: withLang("/services", lang), label: t.nav.services, key: "services" },
    { href: withLang("/work", lang), label: t.nav.work, key: "work" },
    { href: withLang("/pricing", lang), label: t.nav.pricing, key: "pricing" },
    { href: withLang("/about", lang), label: lang === "am" ? "ስለ እኛ" : "About", key: "about" },
    { href: withLang("/faq", lang), label: t.nav.faq, key: "faq" },
  ];

  const isActive = (key: string) => {
    if (!route) return false;
    if (key === "services") return route.key === "services" || route.key === "service";
    if (key === "work") return route.key === "work" || route.key === "case-rolldesk";
    return route.key === key;
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink-950 focus:px-4 focus:py-2 focus:text-white"
      >
        {t.a11y.skip}
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2.5" : "py-4",
        )}
      >
        <div
          ref={progressBar}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-ink-950 via-accent-500 to-accent-400 transition-opacity duration-300"
          style={{ opacity: scrolled ? 1 : 0 }}
        />
        <div className="container-x">
          <OfferBar />
          <nav
            aria-label={t.a11y.primaryNav}
            className={cn(
              "flex h-14 items-center justify-between rounded-full px-2 pl-3 transition-all duration-500 sm:px-4 sm:pl-6",
              scrolled ? "glass border border-ink-900/8 shadow-soft" : "border border-transparent",
            )}
          >
            <Logo />

            <ul className="hidden items-center gap-1 lg:flex">
              {links.map((l) => {
                const active = isActive(l.key);
                if (l.key === "services") {
                  return (
                    <li
                      key={l.key}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <Link
                        to={l.href}
                        aria-current={active ? "page" : undefined}
                        onFocus={() => setServicesOpen(true)}
                        className={cn(
                          "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-300",
                          active ? "bg-ink-950/[0.06] text-ink-950" : "text-ink-600 hover:text-ink-950",
                        )}
                      >
                        {l.label}
                        <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={cn("transition-transform duration-300", servicesOpen && "rotate-180")}>
                          <path d="M1 3.5 5 7l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </Link>
                      <div
                        className={cn(
                          "absolute top-full left-1/2 w-[520px] -translate-x-1/2 pt-3 transition-all duration-200",
                          servicesOpen ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-1 opacity-0",
                        )}
                      >
                        <div className="grid grid-cols-2 gap-1 rounded-[22px] border border-ink-900/8 bg-white p-2.5 shadow-lift">
                          {SERVICE_IDS.map((id) => (
                            <Link
                              key={id}
                              to={withLang(`/services/${id}`, lang)}
                              className="rounded-2xl px-3 py-2.5 transition-colors hover:bg-ink-50"
                            >
                              <span className="block text-[13.5px] font-semibold text-ink-950">{serviceText(t.pages, id).name}</span>
                              <span className="mt-0.5 block text-[11.5px] leading-snug text-ink-500">{serviceText(t.pages, id).summary}</span>
                            </Link>
                          ))}
                          <Link
                            to={withLang("/services", lang)}
                            className="col-span-2 mt-1 inline-flex items-center justify-between rounded-2xl bg-cream-100 px-3 py-2.5 text-[13px] font-medium text-ink-900"
                          >
                            {lang === "am" ? "ሁሉንም አገልግሎቶች" : "All services"}
                            <ArrowRight width={14} height={14} />
                          </Link>
                        </div>
                      </div>
                    </li>
                  );
                }
                return (
                  <li key={l.key}>
                    <Link
                      to={l.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative rounded-full px-3.5 py-2 text-[14px] font-medium transition-colors duration-300",
                        active ? "bg-ink-950/[0.06] text-ink-950" : "text-ink-600 hover:text-ink-950",
                      )}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1 sm:gap-2">
              <LangToggle compact className="shrink-0" />
              <Button
                href={wa(offer?.code)}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="hidden md:inline-flex"
                arrow
              >
                {offer && (
                  <span className="-ml-1 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-1.5 py-0.5 text-[10px] font-bold text-ink-950">
                    {t.offer.off}
                  </span>
                )}
                {t.nav.cta}
              </Button>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label={t.a11y.openMenu}
                aria-expanded={open}
                className="grid h-10 w-10 place-items-center rounded-full text-ink-900 transition hover:bg-ink-100 lg:hidden"
              >
                <Menu />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={cn(
          "fixed inset-0 z-[60] transition-all duration-500 lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-ink-950/30 backdrop-blur-sm" onClick={() => setOpen(false)} />
        <div
          className={cn(
            "absolute inset-x-3 top-3 max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[28px] bg-white p-5 shadow-lift transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
            open ? "translate-y-0 scale-100" : "-translate-y-4 scale-[0.98]",
          )}
          role="dialog"
          aria-modal="true"
          aria-label={t.a11y.primaryNav}
        >
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.a11y.closeMenu}
              className="grid h-10 w-10 place-items-center rounded-full text-ink-900 transition hover:bg-ink-100"
            >
              <X />
            </button>
          </div>

          <p className="mt-6 px-4 text-[11px] font-semibold tracking-[0.16em] text-ink-400 uppercase">
            {lang === "am" ? "አገልግሎቶች" : "Services"}
          </p>
          <ul className="mt-2 grid gap-1">
            {SERVICE_IDS.map((id, i) => (
              <li
                key={id}
                style={{ transitionDelay: open ? `${60 + i * 30}ms` : "0ms" }}
                className={cn("transition-all duration-500", open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}
              >
                <Link
                  to={withLang(`/services/${id}`, lang)}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-2.5 text-[15px] font-medium text-ink-800 transition hover:bg-ink-50"
                >
                  {serviceText(t.pages, id).name}
                  <ArrowRight width={14} height={14} className="text-ink-400" />
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-3 space-y-1 border-t border-ink-100 pt-3">
            {[
              { href: withLang("/work", lang), label: t.nav.work },
              { href: withLang("/pricing", lang), label: t.nav.pricing },
              { href: withLang("/about", lang), label: lang === "am" ? "ስለ እኛ" : "About" },
              { href: withLang("/faq", lang), label: t.nav.faq },
              { href: withLang("/contact", lang), label: lang === "am" ? "ግንኙነት" : "Contact" },
            ].map((l, i) => (
              <li
                key={l.href}
                style={{ transitionDelay: open ? `${220 + i * 30}ms` : "0ms" }}
                className={cn("transition-all duration-500", open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0")}
              >
                <Link
                  to={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 text-[18px] font-medium text-ink-900 transition hover:bg-ink-50"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-2.5 border-t border-ink-100 pt-5">
            <WhatsAppButton size="lg" className="w-full" />
            <TelegramButton size="lg" className="w-full" />
          </div>
        </div>
      </div>
    </>
  );
}
