import { useSite } from "../lib/useSite";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";
import { Eye, Link, User, Tag, TelegramIcon, Shield, Check, ArrowRight } from "./Icons";

const icons = [Eye, Link, User, Tag, Shield, Check];

/**
 * The "WHO IT'S FOR" moment, rebuilt for the studio: one big warm gradient
 * band that carries the whole argument — no review theatre, just things you
 * can check. Every point is a frosted tile on the gradient.
 */
export function Trust() {
  const { t, tg } = useSite();

  return (
    <section
      id="trust"
      className="relative scroll-mt-32 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #9aa8de 0%, #b3aede 22%, #cfb4d4 44%, #eec1ac 66%, #f9dcc0 82%, #faf8f0 100%)",
      }}
    >
      {/* soft cloud glows drifting behind the tiles */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-8%] h-[420px] w-[420px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,236,205,0.9), transparent 68%)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-[38%] left-[-10%] h-[460px] w-[460px] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,255,255,0.75), transparent 70%)" }}
      />

      <div className="container-x relative py-16 text-center sm:py-24">
        <Reveal>
          <Eyebrow className="justify-center">{t.trust.eyebrow}</Eyebrow>
          <h2 className="mx-auto mt-5 max-w-4xl text-balance text-[2.3rem] leading-[1.02] font-semibold tracking-tightest text-ink-950 sm:text-6xl lg:text-[4.2rem]">
            {t.trust.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-[16px] leading-snug font-medium text-ink-800/90 sm:text-[19px]">
            {t.trust.subtitle}
          </p>
        </Reveal>

        <ul className="mx-auto mt-12 grid max-w-6xl gap-3 text-left sm:grid-cols-2 sm:gap-4 lg:mt-14 lg:grid-cols-3">
          {t.trust.points.map((p, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal as="li" key={p.title} delay={i * 70}>
                <article className="group h-full rounded-[24px] border border-white/60 bg-white/70 p-5 shadow-soft backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:bg-white/85 hover:shadow-lift sm:p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-night text-accent-300 transition-transform duration-500 group-hover:scale-110">
                    <Icon width={20} height={20} />
                  </span>
                  <h3 className="mt-4 text-[16.5px] leading-snug font-semibold tracking-tight text-ink-950 sm:text-[17.5px]">{p.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-600">{p.desc}</p>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={200} className="mx-auto mt-12 max-w-3xl sm:mt-14">
          <figure className="rounded-[28px] border border-white/60 bg-night/85 px-6 py-8 shadow-band backdrop-blur-md sm:px-12 sm:py-10">
            <figcaption className="text-[11px] font-bold uppercase tracking-[0.24em] text-accent-300">{t.trust.quoteLabel}</figcaption>
            <blockquote className="font-accent mt-4 text-[19px] leading-snug text-[#eef2ff] sm:text-[24px]">{t.trust.quote}</blockquote>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={tg()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-arrow inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[15px] font-semibold text-ink-950 transition-all hover:bg-ink-100"
              >
                <TelegramIcon width={17} height={17} className="text-[#2aabee]" />
                {t.trust.cta}
                <ArrowRight width={16} height={16} />
              </a>
              <p className="max-w-xs text-left text-[12px] leading-snug text-white/55">{t.trust.ctaLine}</p>
            </div>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
