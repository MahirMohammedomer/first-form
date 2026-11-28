import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader, TelegramButton, WhatsAppButton } from "./ui";

export function Process() {
  const { t } = useLang();

  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden bg-forest-900 py-20 text-paper sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="wash-forest absolute inset-0" />
        <div className="paper-dots absolute inset-0 opacity-[0.18]" />
      </div>

      <div className="container-x relative">
        <Reveal>
          <SectionHeader light eyebrow={t.process.eyebrow} title={t.process.title} subtitle={t.process.subtitle} />
        </Reveal>

        <ol className="relative mt-14 grid gap-9 sm:mt-16 lg:grid-cols-4 lg:gap-6">
          <span
            aria-hidden
            className="absolute top-1 bottom-1 left-[6px] w-px bg-white/15 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
          />
          {t.process.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 100} className="relative pl-8 lg:pl-0 lg:pt-9">
              <span
                aria-hidden
                className="absolute top-1 left-0 h-[13px] w-[13px] rounded-full border-2 border-forest-900 bg-ochre-400 ring-2 ring-ochre-400/25 lg:top-0"
              />
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-[15px] text-ochre-400">0{i + 1}</span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/45">{s.day}</span>
              </div>
              <h3 className="font-display mt-2 text-[24px] leading-[1.15] text-paper sm:text-[26px]">{s.title}</h3>
              <p className="mt-2.5 text-pretty text-[14.5px] leading-relaxed text-paper/60">{s.desc}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={200} className="mt-12 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
          <WhatsAppButton size="lg" className="w-full sm:w-auto" />
          <TelegramButton size="lg" variant="white" className="w-full sm:w-auto" />
        </Reveal>
      </div>
    </section>
  );
}
