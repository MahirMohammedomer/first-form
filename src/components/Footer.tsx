import type { ReactNode } from "react";
import { useSite } from "../lib/useSite";
import { LangToggle } from "./Navbar";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";
import { SERVICE_IDS } from "../lib/routes";
import { serviceText } from "../content/pages";
import { ArrowRight, MapPin, PhoneIcon, Sparkle, TelegramIcon, WhatsAppIcon, Globe } from "./Icons";

type FooterItem = {
  label: string;
  href: string;
  external?: boolean;
  icon?: ReactNode;
};

/* Stock artwork shipped in the repo — the hero of the footer is typographic,
   so stock watercolor is treated as "no custom art". */
const STOCK_ART = new Set(["", "/footer-watercolor.webp"]);

function FooterColumn({ title, items }: { title: string; items: FooterItem[] }) {
  const className =
    "inline-flex max-w-full items-center gap-2 text-[14px] font-medium text-white/72 transition-colors duration-300 hover:text-white";
  return (
    <nav aria-label={title} className="min-w-0">
      <p className="text-[11px] font-bold tracking-[0.22em] text-accent-300 uppercase">{title}</p>
      <ul className="mt-4 grid list-none gap-2.5 p-0">
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            {item.external || !item.href.startsWith("/") ? (
              <a
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                className={className}
              >
                {item.icon}
                <span className="truncate">{item.label}</span>
              </a>
            ) : (
              <Link to={item.href} className={className}>
                {item.icon}
                <span className="truncate">{item.label}</span>
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const { t, lang, contact, wa, tg, tel, images } = useSite();

  const am = lang === "am";
  const serviceItems: FooterItem[] = SERVICE_IDS.map((id) => ({
    href: withLang(`/services/${id}`, lang),
    label: serviceText(t.pages, id).name,
  }));
  serviceItems.push({ href: withLang("/services", lang), label: am ? "ሁሉም አገልግሎቶች" : "All services" });

  const exploreItems: FooterItem[] = [
    { href: withLang("/", lang), label: am ? "መግቢያ" : "Home" },
    { href: withLang("/work", lang), label: t.nav.work },
    { href: withLang("/work/rolldesk", lang), label: "Rolldesk" },
    { href: withLang("/pricing", lang), label: t.nav.pricing },
    { href: withLang("/about", lang), label: am ? "ስለ እኛ" : "About" },
    { href: withLang("/contact", lang), label: t.nav.contact },
  ];

  const directLines: FooterItem[] = [
    {
      href: wa(),
      label: contact.phoneDisplay,
      external: true,
      icon: <WhatsAppIcon width={19} height={19} style={{ color: "#4ade80" }} />,
    },
    {
      href: tg(),
      label: "@mahir_7219",
      external: true,
      icon: <TelegramIcon width={19} height={19} style={{ color: "#6ccbf5" }} />,
    },
    {
      href: tel,
      label: contact.phoneDisplay,
      icon: <PhoneIcon width={19} height={19} style={{ color: "#9cc0ff" }} />,
    },
  ];

  const contactItems: FooterItem[] = [
    {
      href: withLang("/contact", lang),
      label: t.footer.location,
      icon: <MapPin width={15} height={15} style={{ color: "#9cc0ff" }} />,
    },
    {
      href: withLang("/faq", lang),
      label: t.nav.faq,
      icon: <Sparkle width={15} height={15} style={{ color: "#cfe0ff" }} />,
    },
  ];

  const customArt = images.footer?.url?.trim() || "";
  const footerArt = STOCK_ART.has(customArt) ? "" : customArt;

  return (
    <footer className="relative bg-cream px-2 pb-3 sm:px-5 sm:pb-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-night text-white shadow-band sm:rounded-[2.5rem]">
        {/* a hairline of light across the seam */}
        <div aria-hidden className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent-400/80 to-transparent sm:inset-x-16" />

        {/* ambient light: royal blue rising through the navy + an owner-uploaded wash if any */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(80% 52% at 10% -8%, rgba(47,107,255,0.4), transparent 62%), radial-gradient(60% 45% at 100% 12%, rgba(110,160,255,0.18), transparent 60%), radial-gradient(125% 85% at 50% 135%, rgba(48,36,92,0.55), transparent 55%)",
          }}
        />
        {footerArt && (
          <img
            src={footerArt}
            alt=""
            aria-hidden
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        )}

        <div className="relative px-6 pt-12 sm:px-10 sm:pt-16 lg:px-14 lg:pt-20">
          {/* -------------------------------------- row one: the offer + the line */}
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 py-1.5 pr-4 pl-2.5 text-[11px] font-semibold tracking-wide text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {am ? "አሁን ለአዲስ ፕሮጀክቶች ክፍት ነን" : "Currently booking new projects"}
              </span>

              <h2 className="mt-5 max-w-[20ch] text-balance text-[2.3rem] leading-[0.98] font-semibold tracking-tightest text-white sm:text-6xl">
                {t.footer.headline}
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/60">{t.footer.tagline}</p>

              {/* proof strip — the promises we can actually keep */}
              <dl className="mt-7 flex flex-wrap items-stretch gap-y-4">
                {(
                  am
                    ? [
                        ["3", "ቀናት", "ከአጭር መልዕክት እስከ ቀጥታ"],
                        ["0", "ብር", "ናሙናዎን ለማየት"],
                        ["2", "ቋንቋዎች", "አማርኛ + እንግሊዝኛ"],
                      ]
                    : [
                        ["3", "days", "brief to launch"],
                        ["0", "ETB", "to see your prototype"],
                        ["2", "languages", "Amharic + English"],
                      ]
                ).map(([value, unit, label], i) => (
                  <div key={i} className={`pr-5 sm:pr-7 ${i > 0 ? "border-l border-white/12 pl-5 sm:pl-7" : ""}`}>
                    <dt className="flex items-baseline gap-1.5">
                      <span className="text-3xl font-extrabold tracking-tight text-white tabular-nums sm:text-4xl">{value}</span>
                      <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent-300">{unit}</span>
                    </dt>
                    <dd className="mt-1 max-w-[16ch] text-[11px] leading-snug text-white/45">{label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* the direct line — the fastest way to hire us, one tap away */}
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/45">
                {am ? "ቀጥታ መስመር" : "The direct line"}
              </p>
              <div className="mt-3 divide-y divide-white/8 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.05] backdrop-blur-sm">
                {directLines.map((line) => (
                  <a
                    key={line.href}
                    href={line.href}
                    {...(line.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-3.5 px-4 py-3.5 transition-colors duration-300 hover:bg-white/[0.06] sm:px-5"
                  >
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-night/60 transition-colors duration-300 group-hover:border-accent-400/40">
                      {line.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold text-white/90 transition-colors group-hover:text-white">{line.label}</span>
                      <span className="mt-0.5 block text-[10.5px] font-medium text-white/40">
                        {am ? "አብዛኛውን ጊዜ ከአንድ ሰዓት በታች እንመልሳለን" : "Usually replies in under an hour"}
                      </span>
                    </span>
                    <ArrowRight width={17} height={17} className="shrink-0 text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent-300" />
                  </a>
                ))}
              </div>
              <Link
                to={withLang("/contact", lang)}
                className="btn-arrow mt-4 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-ink-950 transition-all duration-300 hover:bg-accent-50 active:scale-[0.98]"
              >
                {t.footer.cta}
                <ArrowRight width={15} height={15} />
              </Link>
            </div>
          </div>

          {/* -------------------------------------- row two: the map */}
          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-8 sm:grid-cols-3 sm:gap-10 sm:pt-10 lg:mt-14 lg:pt-12">
            <FooterColumn title={am ? "አገልግሎቶች" : "Services"} items={serviceItems} />
            <FooterColumn title={t.footer.explore} items={exploreItems} />
            <FooterColumn title={t.footer.contact} items={contactItems} />
          </div>
        </div>

        {/* -------------------------------------- row three: the signature */}
        <div aria-hidden className="relative mt-10 select-none overflow-hidden sm:mt-12">
          <p className="whitespace-nowrap text-center text-[16.5vw] leading-[0.8] font-extrabold tracking-[-0.055em] text-transparent sm:text-[14vw] lg:text-[11.5rem]"
            style={{
              WebkitTextStroke: "1.5px rgba(255,255,255,0.16)",
              backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.06) 55%, transparent 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            FIRSTFORM
          </p>
          {/* clip the descenders of the glyph canvas so the wordmark bleeds like a poster */}
        </div>

        {/* -------------------------------------- row four: the baseline */}
        <div className="relative flex flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-5 text-center sm:flex-row sm:px-10 sm:text-left lg:px-14">
          <p className="text-[11px] font-medium text-white/45">{t.footer.rights}</p>

          <p className="inline-flex items-center gap-2 text-[11px] font-semibold text-white/55">
            <span aria-hidden className="grid h-5 w-5 place-items-center overflow-hidden rounded-md">
              <svg viewBox="0 0 72 72" className="h-5 w-5">
                <defs>
                  <linearGradient id="ff-foot-upper" x1="0" y1="0" x2="0.9" y2="1">
                    <stop stopColor="#50c8ff" />
                    <stop offset="1" stopColor="#0878ed" />
                  </linearGradient>
                  <linearGradient id="ff-foot-lower" x1="0.75" y1="0" x2="0.15" y2="1">
                    <stop stopColor="#0878ff" />
                    <stop offset="1" stopColor="#1511d8" />
                  </linearGradient>
                </defs>
                <rect width="72" height="72" rx="16" fill="#ffffff" />
                <path fill="url(#ff-foot-upper)" d="M5 29 C6 16 12 7 23 6 C30 5 43 8 64 8 C62 15 58 20 51 21 L24 20 C19 20 18 22 17 26 C12 25 8 27 5 29 Z" />
                <path fill="url(#ff-foot-lower)" d="M5 43 C7 34 14 28 23 28 C32 28 43 30 56 30 C54 38 50 43 43 43 L25 42 C20 42 18 44 18 48 L18 51 C17 58 12 63 5 65 Z" />
              </svg>
            </span>
            {t.footer.made}
          </p>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.05] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/55 md:inline-flex">
              <Globe width={12} height={12} />
              {am ? "አዲስ አበባ · ዓለም" : "Addis Ababa · Worldwide"}
            </span>
            <LangToggle light compact />
          </div>
        </div>
      </div>
    </footer>
  );
}
