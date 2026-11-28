import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { Pen, Smartphone, MessageCircle, Search, Languages, Zap, Globe, RefreshCw } from "./Icons";
import { SpotlightCard } from "./aceternity/spotlight-card";
import { cn } from "../utils/cn";

const icons = [Pen, Smartphone, MessageCircle, Search, Languages, Zap, Globe, RefreshCw];

/* Bento spans — 12 cells across 4 columns. */
const spans = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-1",
  "lg:col-span-2",
  "lg:col-span-1",
  "lg:col-span-1",
];

export function Features() {
  const { t } = useLang();

  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader eyebrow={t.features.eyebrow} title={t.features.title} />
            <p className="max-w-sm text-pretty text-[15px] leading-relaxed text-ink-500 md:pb-2 md:text-right">
              {t.features.subtitle}
            </p>
          </div>
        </Reveal>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {t.features.items.map((f, i) => {
            const Icon = icons[i % icons.length];
            const feature = i === 0;
            return (
              <Reveal as="li" key={f.title} delay={(i % 4) * 70} className={cn("h-full", spans[i])}>
                <SpotlightCard
                  as="article"
                  className={cn(
                    "card-lift flex h-full flex-col justify-between rounded-2xl border border-ink-950/10 bg-card p-5 sm:p-6",
                    feature && "sm:p-8",
                  )}
                >
                  <div>
                    <span
                      className={cn(
                        "grid place-items-center rounded-xl border border-ink-950/10 bg-paper-2 text-ink-900",
                        feature ? "h-12 w-12" : "h-10 w-10",
                      )}
                    >
                      <Icon width={feature ? 22 : 18} height={feature ? 22 : 18} />
                    </span>
                    <h3
                      className={cn(
                        "mt-5 font-medium tracking-tight text-ink-950",
                        feature ? "font-display text-[26px] leading-[1.1] sm:text-[30px]" : "text-[16px] leading-snug",
                      )}
                    >
                      {f.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-pretty leading-relaxed text-ink-500",
                        feature ? "text-[15px] sm:max-w-sm sm:text-[15.5px]" : "text-[14px]",
                      )}
                    >
                      {f.desc}
                    </p>
                  </div>
                  {feature && (
                    <div className="mt-8 flex items-end gap-1.5" aria-hidden>
                      {[0, 1, 2, 3].map((n) => (
                        <span
                          key={n}
                          className="h-10 flex-1 rounded-md border border-ink-950/10"
                          style={{
                            background:
                              n === 3
                                ? "linear-gradient(160deg, #f7e2d9, #f5f1e9)"
                                : n === 2
                                  ? "linear-gradient(160deg, #fbeccd, #f5f1e9)"
                                  : "#efe8db",
                            height: `${28 + n * 10}px`,
                          }}
                        />
                      ))}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
