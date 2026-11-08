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
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-500">{title}</p>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <a
              href={item.href}
              target={item.external ? "_blank" : undefined}
              rel={item.external ? "noopener noreferrer" : undefined}
              className="link-underline inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink-950 transition-colors hover:text-accent-600"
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

  const topLinks: FooterItem[] = [
    { href: "#work", label: t.nav.work },
    { href: "#services", label: t.nav.services },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#why", label: t.nav.why },
    { href: "#faq", label: t.nav.faq },
    { href: "#contact", label: t.nav.contact },
  ];

  const menuItems: FooterItem[] = [
    { href: "#work", label: t.nav.work },
    { href: "#services", label: t.nav.services },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#why", label: t.nav.why },
    { href: "#faq", label: t.nav.faq },
  ];

  const connectItems: FooterItem[] = [
    {
      href: CONTACT.whatsapp,
      label: "WhatsApp",
      external: true,
      icon: <WhatsAppIcon width={14} height={14} className="text-[#25d366]" />,
    },
    {
      href: CONTACT.telegram,
      label: "Telegram",
      external: true,
      icon: <TelegramIcon width={14} height={14} className="text-[#2aabee]" />,
    },
    {
      href: `tel:${CONTACT.phoneIntl}`,
      label: CONTACT.phoneDisplay,
      icon: <PhoneIcon width={14} height={14} className="text-accent-600" />,
    },
  ];

  const contactItems: FooterItem[] = [
    {
      href: "#contact",
      label: t.nav.contact,
      icon: <MapPin width={14} height={14} className="text-accent-600" />,
    },
    {
      href: "#contact",
      label: t.footer.location,
      icon: <MapPin width={14} height={14} className="text-accent-600" />,
    },
    {
      href: "#prototype",
      label: t.footer.cta,
      icon: <Sparkle width={14} height={14} className="text-amber-500" />,
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-ink-900/8 bg-[#f8f7f1]">
      {/* Soft light, faint arcs and a calm image/glow band. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-40 right-[-8%] h-[420px] w-[420px] rounded-full bg-accent-100/50 blur-[120px]" />
        <div className="absolute -bottom-52 left-[-8%] h-[420px] w-[420px] rounded-full bg-amber-100/45 blur-[120px]" />
        <div className="absolute -top-28 left-[10%] h-[520px] w-[520px] rounded-full border border-accent-500/8" />
        <div className="absolute -top-16 right-[8%] h-[420px] w-[420px] rounded-full border border-accent-500/8" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-ink-900/8" aria-hidden />

      <div className="relative z-10 container-x pt-14 sm:pt-16">
        <div className="flex items-center justify-between gap-4">
          <Logo className="max-w-[150px]" />
          <LangToggle compact />
        </div>

        <nav aria-label="Footer" className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {topLinks.map((link) => (
            <a
              key={`${link.href}-${link.label}`}
              href={link.href}
              className="link-underline text-[13px] font-semibold text-ink-700 transition-colors hover:text-ink-950"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mt-14 flex flex-col items-center text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent-600">{t.footer.eyebrow}</p>
          <p className="mt-3 max-w-2xl text-[26px] font-semibold leading-tight tracking-tight text-ink-950 sm:text-[34px]">
            {t.footer.headline}
          </p>
          <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-ink-700">{t.footer.tagline}</p>
          <a
            href="#prototype"
            className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink-950 px-5 text-[14px] font-semibold text-white shadow-soft transition-all duration-300 hover:bg-ink-800 hover:shadow-lift active:scale-[0.98]"
          >
            <Sparkle width={15} height={15} className="text-amber-300" />
            {t.footer.cta}
            <ArrowRight width={15} height={15} />
          </a>
        </div>

        <div className="mt-14 h-px bg-ink-900/10" />

        <div className="grid gap-10 pt-10 sm:grid-cols-3 sm:gap-8">
          <FooterColumn title={t.footer.explore} items={menuItems} />
          <FooterColumn title={t.footer.connect} items={connectItems} />
          <FooterColumn title={t.footer.contact} items={contactItems} />
        </div>
      </div>

      <div className="relative mt-14 h-[300px] overflow-hidden sm:h-[360px]">
        <div
          className="pointer-events-none absolute inset-0 opacity-80 mix-blend-multiply"
          style={{
            backgroundImage: "url('/footer-watercolor.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center bottom",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(to bottom, #f8f7f1 0%, rgba(248,247,241,0.35) 38%, transparent 70%)",
          }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3"
          style={{
            backgroundImage:
              "linear-gradient(to top, rgba(255,205,225,0.8) 0%, rgba(205,224,255,0.55) 35%, transparent 75%)",
          }}
          aria-hidden
        />

        <div
          className="pointer-events-none absolute inset-x-0 -bottom-[2vw] z-0 select-none text-center text-[19vw] leading-none font-semibold tracking-tightest whitespace-nowrap text-ink-950/90 sm:text-[16vw] lg:text-[15vw]"
          aria-hidden
        >
          Firstform
        </div>

        <div className="relative z-10 container-x flex h-full flex-col justify-end pb-4">
          <div className="flex items-end justify-between gap-4 text-[11px] font-semibold text-ink-700">
            <p>{t.footer.rights}</p>
            <p className="inline-flex items-center gap-2">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-ink-950 text-white" aria-hidden>
                <Sparkle width={10} height={10} className="text-amber-300" />
              </span>
              {t.footer.made}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
