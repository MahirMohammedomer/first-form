import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { Clock, Shield, Award, Plane, Search, TrendingUp } from "./Icons";
import { SpotlightCard } from "./aceternity/spotlight-card";

const icons = [Clock, Shield, Award, Plane, Search, TrendingUp];

export function Why() {
  const { t } = useLang();

  return (
    <section id="why" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader align="center" eyebrow={t.why.eyebrow} title={t.why.title} subtitle={t.why.subtitle} />
        </Reveal>

        <ul className="mt-12 grid gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {t.why.reasons.map((r, i) => {
            const Icon = icons[i];
            return (
              <Reveal as="li" key={r.title} delay={(i % 3) * 90} className="h-full">
                <SpotlightCard
                  as="article"
                  className="card-lift relative flex h-full flex-col rounded-2xl border border-ink-950/10 bg-card p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-ink-950/10 bg-paper-2 text-ink-900">
                      <Icon width={18} height={18} />
                    </span>
                    <span className="font-display text-[30px] leading-none text-ink-200" aria-hidden>
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-[17px] font-medium tracking-tight text-ink-950">{r.title}</h3>
                  <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-ink-500">{r.desc}</p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
