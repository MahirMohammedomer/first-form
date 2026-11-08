import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader, WhatsAppButton, TelegramButton } from "./ui";
import { MessageCircle, Eye, Check, Zap } from "./Icons";
import { cn } from "../utils/cn";

const icons = [MessageCircle, Eye, Check, Zap];

export function Process() {
  const { t } = useLang();

  return (
    <section id="process" className="relative scroll-mt-24 overflow-hidden bg-ink-950 py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="drift absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-accent-500/20 blur-[140px]" />
        <div className="drift-slow absolute bottom-0 -left-20 h-[420px] w-[420px] rounded-full bg-emerald-400/10 blur-[120px]" />
      </div>

      <div className="container-x relative">
        <Reveal>
          <SectionHeader light eyebrow={t.process.eyebrow} title={t.process.title} subtitle={t.process.subtitle} />
        </Reveal>

        <ol className="relative mt-14 space-y-10 sm:mt-20 sm:space-y-14">
          <div
            className="pointer-events-none absolute top-3 bottom-3 left-1/2 hidden w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/15 to-transparent lg:block"
            aria-hidden
          />

          {t.process.steps.map((s, i) => {
            const Icon = icons[i];
            const textOnLeft = i % 2 === 0;

            return (
              <Reveal as="li" key={s.title} dir={textOnLeft ? "left" : "right"} delay={i * 90} className="relative">
                <span
                  className="absolute left-1/2 top-1/2 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-500 ring-4 ring-ink-950 lg:block"
                  aria-hidden
                />

                <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div
                    className={cn(
                      "max-w-lg",
                      textOnLeft ? "lg:order-1 lg:ml-auto lg:text-right" : "lg:order-2",
                    )}
                  >
                    <div className={cn("flex items-center gap-3", textOnLeft && "lg:justify-end")}>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-white">
                        <Icon width={18} height={18} />
                      </span>
                      <span className="rounded-full border border-white/15 px-3 py-1 text-[12px] font-semibold text-white/70">
                        {s.day}
                      </span>
                      <span className="text-[12px] font-bold tracking-[0.18em] text-white/40">0{i + 1}</span>
                    </div>
                    <h3 className="mt-5 text-[24px] font-semibold tracking-tight sm:text-[28px]">{s.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-white/60">{s.desc}</p>
                  </div>

                  <div className={cn("hidden lg:block", textOnLeft ? "lg:order-2" : "lg:order-1")} aria-hidden />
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
