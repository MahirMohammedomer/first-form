import type { ReactNode } from "react";
import { useLang } from "../context/LanguageContext";
import { CONTACT, PROJECTS } from "../i18n";
import { LangToggle, Logo } from "./Navbar";
import { ArrowRight, ArrowUpRight, MapPin, PhoneIcon, Sparkle, TelegramIcon, WhatsAppIcon } from "./Icons";

type FooterItem = {
  label: string;
  href: string;
  external?: boolean;
  icon?: ReactNode;
};

function FooterColumn({ title, items }: { title: string; items: FooterItem[] }) {
  return (
    <nav aria-label={title}>
      <p className="text-[15px] font-semibold tracking-tight text-ink-950">{title}</p>
      <ul className="mt-5 space-y-3.5">
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="link-underline group inline-flex items-center gap-1.5 text-[15px] text-ink-700 transition-colors hover:text-ink-950"
            >
              {item.icon}
              <span>{item.label}</span>
              {item.external && (
                <ArrowUpRight
                  width={13}
                  height={13}
                  className="text-ink-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink-950"
                />
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const { t } = useLang();

  const menuItems: FooterItem[] = [
    { href: "#work", label: t.nav.work },
    { href: "#services", label: t.nav.services },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#why", label: t.nav.why },
    { href: "#faq", label: t.nav.faq },
  ];

  const navigationItems: FooterItem[] = [
    { href: "#prototype", label: t.nav.cta },
    { href: "#contact", label: t.nav.contact },
    {
      href: CONTACT.whatsapp,
      label: "WhatsApp",
      external: true,
      icon: <WhatsAppIcon width={15} height={15} className="text-[#25d366]" />,
    },
    {
      href: CONTACT.telegram,
      label: "Telegram",
      external: true,
      icon: <TelegramIcon width={15} height={15} className="text-[#2aabee]" />,
    },
    {
      href: `tel:${CONTACT.phoneIntl}`,
      label: CONTACT.phoneDisplay,
      icon: <PhoneIcon width={15} height={15} className="text-ink-400" />,
    },
  ];

  const workItems: FooterItem[] = PROJECTS.filter((p) => p.id !== "yegar").map((p) => ({
    href: p.url,
    label: p.name,
    external: true,
  }));

  return (
    <footer className="relative isolate min-h-[720px] overflow-hidden bg-[#fbf7ed] text-ink-900 sm:min-h-[740px]">
      {/* Original, web-studio-themed artwork: browser wireframes, Ethiopian pattern and Addis skyline. */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-cover bg-bottom bg-no-repeat"
        style={{ backgroundImage: "url('/footer-studio.jpg')" }}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#fbf7ed]/95 via-[#fbf7ed]/40 to-transparent" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[190px] bg-gradient-to-t from-ink-950 via-ink-950/70 to-transparent sm:h-[250px] lg:h-[290px]" aria-hidden />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-ink-900/10" aria-hidden />

      <div className="relative z-10 container-x pt-16 pb-[190px] sm:pt-20 sm:pb-[250px] lg:pb-[290px]">
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8 lg:grid-cols-[1.45fr_0.8fr_0.95fr_1fr] lg:gap-10">
          <div className="sm:col-span-3 lg:col-span-1">
            <Logo className="max-w-[150px]" />
            <p className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-500">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden />
              {t.footer.eyebrow}
            </p>
            <p className="mt-4 max-w-sm text-[26px] font-semibold leading-[1.12] tracking-tight text-ink-950 sm:text-[30px]">
              {t.footer.headline}
            </p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-600">{t.footer.tagline}</p>

            <a
              href="#prototype"
              className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink-950 px-5 text-[14px] font-medium text-white shadow-soft transition-all duration-300 hover:bg-ink-800 hover:shadow-lift active:scale-[0.98]"
            >
              <Sparkle width={15} height={15} />
              {t.footer.cta}
              <ArrowRight width={15} height={15} />
            </a>

            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
              <LangToggle />
              <span className="inline-flex items-center gap-1.5 text-[13px] text-ink-500">
                <MapPin width={14} height={14} className="text-ink-400" />
                {t.footer.location}
              </span>
            </div>
          </div>

          <FooterColumn title={t.footer.menu} items={menuItems} />
          <FooterColumn title={t.footer.navigation} items={navigationItems} />
          <FooterColumn title={t.footer.more} items={workItems} />
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink-900/10 pt-6 text-[13px] text-ink-600 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.rights}</p>
          <p className="inline-flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-950 text-white" aria-hidden>
              <Sparkle width={12} height={12} />
            </span>
            {t.footer.made}
          </p>
        </div>
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-[-2vw] z-[2] select-none text-center text-[21vw] leading-[0.8] font-semibold tracking-tightest whitespace-nowrap text-white/90 sm:text-[18vw] lg:text-[16vw]"
        aria-hidden
      >
        Firstform
      </div>
    </footer>
  );
}
