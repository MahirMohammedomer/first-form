import { CtaBand, FaqList, PageHero, CheckList } from "../../components/Page";
import { Pricing } from "../../components/Pricing";
import { Compare } from "../../components/Compare";
import { Trust } from "../../components/Trust";
import { Why } from "../../components/Why";
import { Reviews } from "../../components/Reviews";
import { FAQ } from "../../components/FAQ";
import { PrototypeForm } from "../../components/PrototypeForm";
import { Reveal } from "../../components/Reveal";
import { useSite } from "../../lib/useSite";
import { Link } from "../../lib/router";
import { withLang } from "../../lib/routes";
import { ArrowRight, Clock, MapPin, PhoneIcon, TelegramIcon, WhatsAppIcon } from "../../components/Icons";

function trail(lang: "en" | "am", name: string, path: string) {
  return [
    { name: lang === "am" ? "መግቢያ" : "Home", path: "/" },
    { name, path },
  ];
}

export function PricingPage() {
  const { lang, t } = useSite();
  const am = lang === "am";
  const copy = t.pages.pricing;

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        trail={trail(lang, am ? "ዋጋ" : "Pricing", "/pricing")}
      />
      <Pricing />
      <Compare />
      <section className="container-x py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-[1.7rem] font-semibold tracking-tight text-ink-950">{copy.heading}</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">{copy.headingBody}</p>
          </div>
          <CheckList items={copy.items ?? []} />
        </div>
      </section>
      <CtaBand title={copy.cta?.title ?? ""} body={copy.cta?.body ?? ""} />
    </>
  );
}

export function AboutPage() {
  const { lang, t } = useSite();
  const am = lang === "am";
  const copy = t.pages.about;

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        trail={trail(lang, am ? "ስለ እኛ" : "About", "/about")}
      />

      <section className="container-x grid gap-10 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="space-y-6 text-[15.5px] leading-[1.8] text-ink-600">
          {(copy.paragraphs ?? []).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <Reveal dir="up" className="rounded-[26px] border border-ink-900/8 bg-paper p-6 shadow-soft sm:p-8">
          <h2 className="text-[13px] font-semibold tracking-[0.16em] text-ink-400 uppercase">{copy.heading}</h2>
          <dl className="mt-5 space-y-4 text-[14px]">
            {(copy.facts ?? []).map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-4">
                <dt className="text-ink-500">{fact.label}</dt>
                <dd className="text-right font-medium text-ink-950">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <Link
            to={withLang("/work", lang)}
            className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-900 hover:text-accent-700"
          >
            {copy.badge}
            <ArrowRight width={14} height={14} />
          </Link>
        </Reveal>
      </section>

      <Trust />
      <Reviews />
      <Why />

      <CtaBand title={copy.cta?.title ?? ""} body={copy.cta?.body ?? ""} />
    </>
  );
}

export function FaqPage() {
  const { lang, t } = useSite();
  const am = lang === "am";
  const copy = t.pages.faq;

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        trail={trail(lang, am ? "ጥያቄዎች" : "FAQ", "/faq")}
      />
      <FAQ />
      <section className="container-x py-16">
        <h2 className="text-[1.7rem] font-semibold tracking-tight text-ink-950">{copy.heading}</h2>
        <div className="mt-6">
          <FaqList items={t.faq.items.slice(0, 6)} />
        </div>
      </section>
      <CtaBand title={copy.cta?.title ?? ""} body={copy.cta?.body ?? ""} />
    </>
  );
}

export function ContactPage() {
  const { lang, t, contact, wa, tg, tel } = useSite();
  const am = lang === "am";
  const copy = t.pages.contact;

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        trail={trail(lang, am ? "ግንኙነት" : "Contact", "/contact")}
      />

      <section className="container-x pb-10">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <WhatsAppIcon width={16} height={16} />, label: "WhatsApp", value: contact.phoneDisplay, href: wa(), external: true },
            { icon: <TelegramIcon width={16} height={16} />, label: "Telegram", value: "@mahir_7219", href: tg(), external: true },
            { icon: <PhoneIcon width={16} height={16} />, label: am ? "ስልክ" : "Phone", value: contact.phoneDisplay, href: tel, external: false },
            { icon: <MapPin width={16} height={16} />, label: am ? "ስፍራ" : "Where", value: am ? "አዲስ አበባ" : "Addis Ababa", href: null, external: false },
          ].map((item) => (
            <li key={item.label}>
              <div className="flex h-full items-start gap-3 rounded-2xl border border-ink-900/8 bg-paper p-5 shadow-soft">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ink-900 shadow-soft">{item.icon}</span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold tracking-[0.14em] text-ink-400 uppercase">{item.label}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-0.5 block truncate text-[14px] font-medium text-ink-950 hover:text-accent-700"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="mt-0.5 block text-[14px] font-medium text-ink-950">{item.value}</span>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 inline-flex items-center gap-2 text-[12.5px] text-ink-400">
          <Clock width={13} height={13} />
          {copy.hours}
        </p>
      </section>

      <PrototypeForm />

      <section className="container-x pb-16">
        <h2 className="text-[1.6rem] font-semibold tracking-tight text-ink-950">{copy.heading}</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-3">
          {(copy.items ?? []).map((step, index) => (
            <li key={step} className="rounded-2xl border border-ink-900/8 bg-paper p-5 shadow-soft">
              <span className="text-[12px] font-semibold text-ink-400">0{index + 1}</span>
              <p className="mt-1.5 text-[14.5px] font-medium text-ink-900">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
