import { useLang } from "../context/LanguageContext";
import { CONTACT, waLink } from "../i18n";
import { Reveal } from "./Reveal";
import { Button, SectionHeader } from "./ui";
import { Eye, Link, User, Tag, Shield, Check, WhatsAppIcon, TelegramIcon } from "./Icons";
import { SpotlightCard } from "./aceternity/spotlight-card";

const icons = [Eye, Link, User, Tag, Shield, Check];

export function Trust() {
  const { t, lang } = useLang();

  return (
    <section id="trust" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionHeader eyebrow={t.trust.eyebrow} title={t.trust.title} subtitle={t.trust.subtitle} />
            </Reveal>

            <Reveal delay={140} className="mt-10">
              <figure className="relative overflow-hidden rounded-2xl border border-ink-950/10 bg-card p-6 sm:p-8">
                <span
                  className="pointer-events-none absolute -top-8 right-2 font-display text-[150px] leading-none text-clay-500/15 select-none"
                  aria-hidden
                >
                  “
                </span>
                <figcaption className="text-[11px] font-semibold uppercase tracking-[0.18em] text-clay-600">
                  {t.trust.quoteLabel}
                </figcaption>
                <blockquote className="font-display mt-4 text-[20px] leading-[1.45] text-ink-800 sm:text-[22px]">
                  {t.trust.quote}
                </blockquote>
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-ink-950/10 pt-5">
                  <a
                    href={waLink(lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink-950/12 bg-white px-3.5 py-2 text-[13px] font-medium text-ink-900 transition hover:border-[#25d366]"
                  >
                    <WhatsAppIcon width={15} height={15} className="text-[#25d366]" /> {CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={CONTACT.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-ink-950/12 bg-white px-3.5 py-2 text-[13px] font-medium text-ink-900 transition hover:border-[#2aabee]"
                  >
                    <TelegramIcon width={15} height={15} className="text-[#2aabee]" /> {CONTACT.telegramHandle}
                  </a>
                </div>
              </figure>
            </Reveal>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {t.trust.points.map((p, i) => {
              const Icon = icons[i];
              return (
                <Reveal as="li" key={p.title} delay={i * 80} className="h-full">
                  <SpotlightCard
                    as="article"
                    className="card-lift flex h-full flex-col rounded-2xl border border-ink-950/10 bg-card p-5 sm:p-6"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-ink-950/10 bg-paper-2 text-ink-900">
                      <Icon width={18} height={18} />
                    </span>
                    <h3 className="mt-4 text-[16px] font-medium tracking-tight text-ink-950">{p.title}</h3>
                    <p className="mt-2 text-pretty text-[14px] leading-relaxed text-ink-500">{p.desc}</p>
                  </SpotlightCard>
                </Reveal>
              );
            })}
            <Reveal as="li" delay={480} className="sm:col-span-2">
              <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink-950 p-5 text-paper sm:flex-row sm:items-center sm:p-6">
                <p className="text-[14.5px] text-paper/70">{t.trust.ctaLine}</p>
                <Button
                  variant="white"
                  size="md"
                  href={CONTACT.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  arrow
                  className="shrink-0"
                >
                  {t.trust.cta}
                </Button>
              </div>
            </Reveal>
          </ul>
        </div>
      </div>
    </section>
  );
}
