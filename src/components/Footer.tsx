import type { ReactNode } from "react";
import { useSite } from "../lib/useSite";
import { useParallax } from "../lib/parallax";
import { LangToggle, Logo } from "./Navbar";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";
import { SERVICE_IDS } from "../lib/routes";
import { serviceText } from "../content/pages";
import { ArrowRight, MapPin, PhoneIcon, Sparkle, TelegramIcon, WhatsAppIcon } from "./Icons";

type FooterItem = {
  label: string;
  href: string;
  external?: boolean;
  icon?: ReactNode;
};

function FooterColumn({ title, items }: { title: string; items: FooterItem[] }) {
  const className =
    "inline-flex max-w-full items-center gap-2 text-[14px] font-semibold text-ink-950 transition-colors hover:text-accent-600";
  return (
    <nav aria-label={title} className="min-w-0">
      <p className="text-[11px] font-bold tracking-[0.18em] text-ink-500 uppercase">{title}</p>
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
  const artRef = useParallax<HTMLDivElement>(34);
  const wordmarkRef = useParallax<HTMLParagraphElement>(14);

  const am = lang === "am";
  const serviceItems: FooterItem[] = SERVICE_IDS.map((id) => ({
    href: withLang(`/services/${id}`, lang),
    label: serviceText(t.pages, id).name,
  }));
  serviceItems.push({ href: withLang("/services", lang), label: am ? "ሁሉም አገልግሎቶች" : "All services" });

  const topLinks: FooterItem[] = [
    { href: withLang("/", lang), label: am ? "መግቢያ" : "Home" },
    { href: withLang("/services", lang), label: t.nav.services },
    { href: withLang("/work", lang), label: t.nav.work },
    { href: withLang("/work/rolldesk", lang), label: "Rolldesk" },
    { href: withLang("/pricing", lang), label: t.nav.pricing },
    { href: withLang("/about", lang), label: am ? "ስለ እኛ" : "About" },
    { href: withLang("/faq", lang), label: t.nav.faq },
    { href: withLang("/contact", lang), label: t.nav.contact },
  ];

  const connectItems: FooterItem[] = [
    {
      href: wa(),
      label: t.footer.whatsapp,
      external: true,
      icon: <WhatsAppIcon width={14} height={14} style={{ color: "#25d366" }} />,
    },
    {
      href: tg(),
      label: t.footer.telegram,
      external: true,
      icon: <TelegramIcon width={14} height={14} style={{ color: "#2aabee" }} />,
    },
    {
      href: tel,
      label: contact.phoneDisplay,
      icon: <PhoneIcon width={14} height={14} style={{ color: "#2f56d6" }} />,
    },
  ];

  const contactItems: FooterItem[] = [
    {
      href: withLang("/contact", lang),
      label: t.footer.location,
      icon: <MapPin width={14} height={14} style={{ color: "#2f56d6" }} />,
    },
    {
      href: withLang("/contact", lang),
      label: t.footer.cta,
      icon: <Sparkle width={14} height={14} style={{ color: "#d97706" }} />,
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-[#f8f7f1] text-ink-900">
      {/*
        Warm light behind the upper half only. It lives in its own wrapper that
        stops at the top of the watercolour band, and the mask fades it to
        nothing before that edge — so there is no boundary for the eye to catch.
      */}
      <div className="relative">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(75% 62% at 0% 58%, rgba(255, 216, 172, 0.5), transparent 70%), radial-gradient(60% 55% at 100% 12%, rgba(219, 230, 255, 0.5), transparent 70%)",
            maskImage: "linear-gradient(to bottom, #000 0%, #000 70%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 70%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-16 sm:px-8 sm:pt-20 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Logo className="max-w-[150px]" />
            <LangToggle compact />
          </div>

          <nav
            aria-label={t.a11y.footerNav}
            className="mt-9 flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5"
          >
            {topLinks.map((link) => (
              <Link
                key={`${link.href}-${link.label}`}
                to={link.href}
                className="text-[13px] font-semibold text-ink-600 transition-colors hover:text-ink-950"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-14 flex flex-col items-center text-center">
            <p className="text-[11px] font-bold tracking-[0.2em] text-accent-600 uppercase">{t.footer.eyebrow}</p>
            <p className="mt-3 max-w-[680px] text-[clamp(1.6rem,4vw,2.15rem)] leading-[1.15] font-semibold tracking-tight text-balance text-ink-950">
              {t.footer.headline}
            </p>
            <p className="mt-3 max-w-[560px] text-[14px] leading-relaxed text-ink-600">{t.footer.tagline}</p>
            <Link
              to={withLang("/contact", lang)}
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink-950 px-5 text-sm font-semibold text-white shadow-soft transition-colors hover:bg-ink-800"
            >
              <Sparkle width={15} height={15} style={{ color: "#fcd34d" }} />
              {t.footer.cta}
              <ArrowRight width={15} height={15} />
            </Link>
          </div>

          <div className="grid gap-9 pt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <FooterColumn title={am ? "አገልግሎቶች" : "Services"} items={serviceItems} />
            <FooterColumn title={t.footer.explore} items={topLinks.slice(1, 5)} />
            <FooterColumn title={t.footer.connect} items={connectItems} />
            <FooterColumn title={t.footer.contact} items={contactItems} />
          </div>
        </div>
      </div>

      {/* Watercolour band.
          The artwork is scaled up and drifts inside a fixed frame; both ends are
          covered by opaque gradients in the footer's own colour, so no edge of
          the picture can ever show up as a line. */}
      <div className="relative mt-12 h-[clamp(220px,26vw,320px)] overflow-hidden bg-[#f8f7f1]">
        <div ref={artRef} aria-hidden className="absolute inset-0 scale-[1.08]">
          <img
            src={images.footer?.url || "/footer-watercolor.webp"}
            alt=""
            className="h-full w-full object-cover object-bottom"
            style={{
              maskImage: "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 84%, transparent 100%)",
            }}
            draggable={false}
            onError={(e) => {
              const img = e.currentTarget;
              if (!img.dataset.fallback) {
                img.dataset.fallback = "1";
                img.src = "/footer-watercolor.webp";
              }
            }}
          />
        </div>

        {/* One continuous melt across the whole band: the picture has no edge to show. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, #f8f7f1 0%, rgba(248,247,241,0.92) 11%, rgba(248,247,241,0.48) 29%, rgba(248,247,241,0.06) 46%, rgba(248,247,241,0.08) 60%, rgba(248,247,241,0.52) 81%, rgba(248,247,241,0.93) 94%, #f8f7f1 100%)",
          }}
        />

        <p
          ref={wordmarkRef}
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-2 text-center text-[clamp(3rem,11.5vw,10rem)] leading-[0.8] font-semibold tracking-[-0.045em] text-ink-950/85 select-none sm:bottom-3"
        >
          {t.footer.wordmark}
        </p>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-6 pt-2 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center justify-between gap-2 text-center sm:flex-row sm:gap-6 sm:text-left">
          <p className="text-[11px] font-semibold text-ink-600">{t.footer.rights}</p>
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold text-ink-600">
            <span aria-hidden className="grid h-5 w-5 place-items-center rounded-full bg-ink-950 text-white">
              <Sparkle width={10} height={10} style={{ color: "#fcd34d" }} />
            </span>
            {t.footer.made}
          </p>
        </div>
      </div>
    </footer>
  );
}
