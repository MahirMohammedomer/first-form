import type { ReactNode } from "react";
import { useSite } from "../lib/useSite";
import { LangToggle, Logo } from "./Navbar";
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

/* Stock artwork shipped in the repo — the redesign treats it as "no custom art". */
const STOCK_ART = new Set(["", "/footer-watercolor.webp"]);

function FooterColumn({ title, items }: { title: string; items: FooterItem[] }) {
  const className =
    "inline-flex max-w-full items-center gap-2 text-[14px] font-medium text-white/72 transition-colors duration-300 hover:text-white";
  return (
    <nav aria-label={title} className="min-w-0">
      <p className="text-[11px] font-bold tracking-[0.22em] text-[#ffb27a] uppercase">{title}</p>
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

function ChipButton({ href, label, external, children }: { href: string; label: string; external?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      aria-label={label}
      title={label}
      className="grid h-11 w-11 place-items-center rounded-xl border border-white/12 bg-white/[0.06] text-white/80 transition-all duration-300 hover:border-white/25 hover:bg-white/[0.12] hover:text-white"
    >
      {children}
    </a>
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

  const connectItems: FooterItem[] = [
    {
      href: wa(),
      label: t.footer.whatsapp,
      external: true,
      icon: <WhatsAppIcon width={15} height={15} style={{ color: "#4ade80" }} />,
    },
    {
      href: tg(),
      label: t.footer.telegram,
      external: true,
      icon: <TelegramIcon width={15} height={15} style={{ color: "#6ccbf5" }} />,
    },
    {
      href: tel,
      label: contact.phoneDisplay,
      icon: <PhoneIcon width={15} height={15} style={{ color: "#ffb27a" }} />,
    },
  ];

  const contactItems: FooterItem[] = [
    {
      href: withLang("/contact", lang),
      label: t.footer.location,
      icon: <MapPin width={15} height={15} style={{ color: "#ffb27a" }} />,
    },
    {
      href: withLang("/faq", lang),
      label: t.nav.faq,
      icon: <Sparkle width={15} height={15} style={{ color: "#ffd9a0" }} />,
    },
  ];

  const customArt = images.footer?.url?.trim() || "";
  const footerArt = STOCK_ART.has(customArt) ? "" : customArt;

  return (
    <footer className="relative bg-cream px-3 pb-4 sm:px-5 sm:pb-6">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/10 bg-night text-white shadow-band sm:rounded-[2.5rem]">
        {/* ambient light: a sunset ember melting into the navy, plus an owner-uploaded wash if any */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(85% 55% at 12% -10%, rgba(244,102,45,0.32), transparent 60%), radial-gradient(70% 50% at 105% 8%, rgba(180,120,90,0.22), transparent 62%), radial-gradient(120% 90% at 50% 130%, rgba(64,42,94,0.5), transparent 55%)",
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

        <div className="relative px-6 pt-12 sm:px-10 sm:pt-16 lg:px-14">
          <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-10 xl:gap-16">
            {/* headline + mark */}
            <div>
              <h2 className="max-w-[15ch] text-balance text-[2.35rem] leading-[0.98] font-semibold tracking-tightest text-white sm:text-6xl">
                {t.footer.headline}
              </h2>
              <div className="mt-8 flex items-center gap-4">
                <Logo light className="max-w-[170px]" />
              </div>
              <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-white/55">{t.footer.tagline}</p>
              <Link
                to={withLang("/contact", lang)}
                className="btn-arrow mt-7 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-ink-950 transition-colors hover:bg-ink-100"
              >
                <Sparkle width={15} height={15} className="text-accent-600" />
                {t.footer.cta}
                <ArrowRight width={15} height={15} />
              </Link>
            </div>

            {/* link columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 xl:gap-8">
              <FooterColumn title={am ? "አገልግሎቶች" : "Services"} items={serviceItems} />
              <FooterColumn title={t.footer.explore} items={exploreItems} />
              <FooterColumn title={t.footer.connect} items={connectItems} />
              <FooterColumn title={t.footer.contact} items={contactItems} />
            </div>
          </div>

          {/* meta row */}
          <div className="mt-12 flex flex-col gap-6 border-t border-white/10 pt-7 sm:mt-14 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/45">{am ? "ያግኙን" : "Get Firstform"}</p>
              <div className="mt-3 flex items-center gap-2.5">
                <ChipButton href={wa()} label={t.footer.whatsapp} external>
                  <WhatsAppIcon width={19} height={19} style={{ color: "#4ade80" }} />
                </ChipButton>
                <ChipButton href={tg()} label={t.footer.telegram} external>
                  <TelegramIcon width={19} height={19} style={{ color: "#6ccbf5" }} />
                </ChipButton>
                <ChipButton href={withLang("/work", lang)} label={t.nav.work}>
                  <Globe width={19} height={19} />
                </ChipButton>
              </div>
            </div>

            <div className="lg:text-right">
              <p className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/45">{am ? "ቋንቋ" : "Language"}</p>
              <div className="mt-3 flex lg:justify-end">
                <LangToggle light compact />
              </div>
            </div>
          </div>

          {/* legal row */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">
            <p className="text-[11px] font-medium text-white/45">{t.footer.rights}</p>
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold text-white/55">
              <span aria-hidden className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-[#ffb25c] to-accent-600 text-white">
                <Sparkle width={10} height={10} />
              </span>
              {t.footer.made}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
