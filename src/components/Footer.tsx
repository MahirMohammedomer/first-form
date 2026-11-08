import type { ReactNode } from "react";
import { useLang } from "../context/LanguageContext";
import { CONTACT } from "../i18n";
import { LangToggle, Logo } from "./Navbar";
import { ArrowRight, MapPin, PhoneIcon, Sparkle, TelegramIcon, WhatsAppIcon } from "./Icons";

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
              className="link-underline inline-flex items-center gap-1.5 text-[15px] text-ink-700 transition-colors hover:text-ink-950"
            >
              {item.icon}
              <span>{item.label}</span>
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

  const contactItems: FooterItem[] = [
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
    {
      href: "#contact",
      label: t.footer.location,
      icon: <MapPin width={15} height={15} className="text-ink-400" />,
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-ink-900/8 bg-[#f8f8f6]">
      {/* Calm, image-free background: soft light, gentle colour, lots of space. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-44 -right-32 h-[420px] w-[420px] rounded-full bg-accent-100/35 blur-[120px]" />
        <div className="absolute -bottom-52 -left-28 h-[380px] w-[380px] rounded-full bg-amber-100/30 blur-[120px]" />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "radial-gradient(ellipse at top left, rgba(255,255,255,0.85), transparent 60%)" }}
        />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ink-900/8" aria-hidden />

      <div className="relative z-10 container-x pt-16 pb-28 sm:pt-20 sm:pb-32">
        <div className="grid gap-10 sm:grid-cols-3 sm:gap-8 lg:grid-cols-[1.5fr_0.8fr_0.9fr] lg:gap-12">
          <div className="sm:col-span-3 lg:col-span-1">
            <Logo className="max-w-[150px]" />
            <p className="mt-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-500">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" aria-hidden />
              {t.footer.eyebrow}
            </p>
            <p className="mt-4 max-w-sm text-[24px] font-semibold leading-[1.15] tracking-tight text-ink-950 sm:text-[28px]">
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

            <div className="mt-5">
              <LangToggle />
            </div>
          </div>

          <FooterColumn title={t.footer.explore} items={menuItems} />
          <FooterColumn title={t.footer.contact} items={contactItems} />
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink-900/8 pt-6 text-[13px] text-ink-500 sm:flex-row sm:items-center sm:justify-between">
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
        className="pointer-events-none absolute inset-x-0 -bottom-[4vw] select-none text-center text-[19vw] leading-none font-semibold tracking-tightest whitespace-nowrap text-ink-900/5 sm:text-[16vw] lg:text-[14vw]"
        aria-hidden
      >
        Firstform
      </div>
    </footer>
  );
}
