import { useEffect, useRef, useState } from "react";
import { cn } from "../utils/cn";
import { useLang } from "../context/LanguageContext";
import { useSite } from "../lib/useSite";
import { Button, TelegramButton, WhatsAppButton } from "./ui";
import { Menu, X } from "./Icons";
import { useOffer } from "../context/OfferContext";
import { OfferBar } from "./OfferBar";
import { Link, useRouter } from "../lib/router";
import { otherLangPath, withLang } from "../lib/routes";
import { SERVICES } from "../content/services";
import { SERVICE_IDS } from "../lib/routes";
import { isAdminPath } from "../lib/adminPath";
import { ArrowRight } from "./Icons";

export function Logo({ className, light }: { className?: string; light?: boolean }) {
  const { t, images, lang } = useSite();
  const first = light ? "#50c8ff" : "#0750ef"; // "First" wordmark — brand blue
  const form = light ? "#ffffff" : "#080d1b"; // "Form" wordmark — navy (white on dark)
  const custom = images.logo?.url?.trim();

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
        viewBox="0 0 269.365 72"
        role="img"
        aria-label={t.images.logoAlt}
        className="h-8 w-auto transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-10"
      >
        <title>{t.images.logoAlt}</title>
        <defs>
          <linearGradient id="ff-logo-upper" x1="0" y1="0" x2="0.9" y2="1">
            <stop stopColor="#50c8ff" />
            <stop offset="1" stopColor="#0878ed" />
          </linearGradient>
          <linearGradient id="ff-logo-lower" x1="0.75" y1="0" x2="0.15" y2="1">
            <stop stopColor="#0878ff" />
            <stop offset="1" stopColor="#1511d8" />
          </linearGradient>
        </defs>
        {/* Two sweeping ribbons form the monogram */}
        <path fill="url(#ff-logo-upper)" d="M5 29 C6 16 12 7 23 6 C30 5 43 8 64 8 C62 15 58 20 51 21 L24 20 C19 20 18 22 17 26 C12 25 8 27 5 29 Z" />
        <path fill="url(#ff-logo-lower)" d="M5 43 C7 34 14 28 23 28 C32 28 43 30 56 30 C54 38 50 43 43 43 L25 42 C20 42 18 44 18 48 L18 51 C17 58 12 63 5 65 Z" />
        {/* Lettering (vector outlines) */}
        <path fill={first} transform="translate(76.000 51) scale(0.01708984 -0.01708984)" d="M188 1493H1227V1202H573V924H1188V633H573V0H188Z" />
        <path fill={first} transform="translate(99.459 51) scale(0.01708984 -0.01708984)" d="M172 1120H530V0H172ZM172 1556H530V1264H172Z" />
        <path fill={first} transform="translate(111.006 51) scale(0.01708984 -0.01708984)" d="M1004 815Q957 837 910.5 847.5Q864 858 817 858Q679 858 604.5 769.5Q530 681 530 516V0H172V1120H530V936Q599 1046 688.5 1096.5Q778 1147 903 1147Q921 1147 942.0 1145.5Q963 1144 1003 1139Z" />
        <path fill={first} transform="translate(127.817 51) scale(0.01708984 -0.01708984)" d="M1047 1085V813Q932 861 825.0 885.0Q718 909 623 909Q521 909 471.5 883.5Q422 858 422 805Q422 762 459.5 739.0Q497 716 594 705L657 696Q932 661 1027.0 581.0Q1122 501 1122 330Q1122 151 990.0 61.0Q858 -29 596 -29Q485 -29 366.5 -11.5Q248 6 123 41V313Q230 261 342.5 235.0Q455 209 571 209Q676 209 729.0 238.0Q782 267 782 324Q782 372 745.5 395.5Q709 419 600 432L537 440Q298 470 202.0 551.0Q106 632 106 797Q106 975 228.0 1061.0Q350 1147 602 1147Q701 1147 810.0 1132.0Q919 1117 1047 1085Z" />
        <path fill={first} transform="translate(148.199 51) scale(0.01708984 -0.01708984)" d="M563 1438V1120H932V864H563V389Q563 311 594.0 283.5Q625 256 717 256H901V0H594Q382 0 293.5 88.5Q205 177 205 389V864H27V1120H205V1438Z" />
        <path fill={form} transform="translate(164.480 51) scale(0.01708984 -0.01708984)" d="M188 1493H1227V1202H573V924H1188V633H573V0H188Z" />
        <path fill={form} transform="translate(187.939 51) scale(0.01708984 -0.01708984)" d="M705 891Q586 891 523.5 805.5Q461 720 461 559Q461 398 523.5 312.5Q586 227 705 227Q822 227 884.0 312.5Q946 398 946 559Q946 720 884.0 805.5Q822 891 705 891ZM705 1147Q994 1147 1156.5 991.0Q1319 835 1319 559Q1319 283 1156.5 127.0Q994 -29 705 -29Q415 -29 251.5 127.0Q88 283 88 559Q88 835 251.5 991.0Q415 1147 705 1147Z" />
        <path fill={form} transform="translate(211.534 51) scale(0.01708984 -0.01708984)" d="M1004 815Q957 837 910.5 847.5Q864 858 817 858Q679 858 604.5 769.5Q530 681 530 516V0H172V1120H530V936Q599 1046 688.5 1096.5Q778 1147 903 1147Q921 1147 942.0 1145.5Q963 1144 1003 1139Z" />
        <path fill={form} transform="translate(228.345 51) scale(0.01708984 -0.01708984)" d="M1210 934Q1278 1038 1371.5 1092.5Q1465 1147 1577 1147Q1770 1147 1871.0 1028.0Q1972 909 1972 682V0H1612V584Q1613 597 1613.5 611.0Q1614 625 1614 651Q1614 770 1579.0 823.5Q1544 877 1466 877Q1364 877 1308.5 793.0Q1253 709 1251 550V0H891V584Q891 770 859.0 823.5Q827 877 745 877Q642 877 586.0 792.5Q530 708 530 551V0H170V1120H530V956Q596 1051 681.5 1099.0Q767 1147 870 1147Q986 1147 1075.0 1091.0Q1164 1035 1210 934Z" />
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
                        aria-expanded={servicesOpen}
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
                              <span className="block text-[13.5px] font-semibold text-ink-950">{SERVICES[lang][id].name}</span>
                              <span className="mt-0.5 block text-[11.5px] leading-snug text-ink-500">{SERVICES[lang][id].summary}</span>
                            </Link>
                          ))}
                          <Link
                            to={withLang("/services", lang)}
                            className="col-span-2 mt-1 inline-flex items-center justify-between rounded-2xl bg-[#f6f5f0] px-3 py-2.5 text-[13px] font-medium text-ink-900"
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
                  {SERVICES[lang][id].name}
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
