import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader, WhatsAppButton, TelegramButton } from "./ui";
import { MessageCircle, Eye, Check, Zap } from "./Icons";
import { useParallax } from "../lib/parallax";

const icons = [MessageCircle, Eye, Check, Zap];

export function Process() {
  const { t } = useLang();
  const glowRef = useParallax<HTMLDivElement>(30);

  return (
    <section id="process" className="relative scroll-mt-32 overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
      <div ref={glowRef} className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="drift absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-accent-500/20 blur-[140px]" />
        <div className="drift-slow absolute bottom-0 -left-20 h-[420px] w-[420px] rounded-full bg-emerald-400/10 blur-[120px]" />
      </div>

      <div className="container-x relative">
        <Reveal>
          <SectionHeader light eyebrow={t.process.eyebrow} title={t.process.title} subtitle={t.process.subtitle} />
        </Reveal>

        <ol className="relative mx-auto mt-14 max-w-2xl list-none space-y-5 p-0 sm:mt-16 sm:space-y-6">
          <div
            className="pointer-events-none absolute top-10 bottom-10 left-5 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent sm:left-6"
            aria-hidden
          />

          {t.process.steps.map((s, i) => {
            const Icon = icons[i];

            return (
              <Reveal as="li" key={s.title} dir="up" delay={i * 90} className="relative pl-14 sm:pl-16">
                <span
                  className="absolute left-5 top-6 z-10 grid h-10 w-10 -translate-x-1/2 place-items-center rounded-full border border-white/15 bg-ink-950 text-[11px] font-bold tracking-[0.12em] text-white/70 ring-4 ring-ink-950 sm:left-6"
                  aria-hidden
                >
                  0{i + 1}
                </span>

                <div className="rounded-[24px] border border-white/10 bg-white/5 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-white">
                      <Icon width={18} height={18} />
                    </span>
                    <span className="rounded-full border border-white/15 px-3 py-1 text-[12px] font-semibold text-white/70">
                      {s.day}
                    </span>
                  </div>
                  <h3 className="mt-4 text-[22px] font-semibold tracking-tight sm:text-[24px]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/60">{s.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        <Reveal delay={200} className="mt-14 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <WhatsAppButton size="lg" className="w-full sm:w-auto" />
          <TelegramButton size="lg" variant="white" className="w-full sm:w-auto" />
        </Reveal>
      </div>
    </section>
  );
}
