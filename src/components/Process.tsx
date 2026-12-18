import { useLang } from "../context/LanguageContext";
import { useSite } from "../lib/useSite";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";
import { DropletMark } from "./Droplet";
import { ArrowRight } from "./Icons";

/**
 * Pastel hills + a droplet per step — the Freefall step-card system, rebuilt
 * for the studio. Each card is pure vector: soft rounded hill silhouettes on
 * a warm wash, then a droplet in the state that matches the step.
 */
function HillArt({ variant, accent }: { variant: 0 | 1 | 2 | 3; accent: [string, string, string] }) {
  const id = `hill-${variant}`;
  return (
    <div aria-hidden className="relative mt-auto h-40 w-full overflow-hidden rounded-b-[26px] sm:h-44">
      <svg viewBox="0 0 300 170" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={accent[0]} />
            <stop offset="1" stopColor={accent[1]} />
          </linearGradient>
          <linearGradient id={`${id}-back`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={accent[2]} stopOpacity="0.95" />
            <stop offset="1" stopColor={accent[2]} stopOpacity="0.35" />
          </linearGradient>
        </defs>
        <rect width="300" height="170" fill={`url(#${id}-sky)`} />
        <ellipse cx="238" cy="150" rx="150" ry="92" fill={`url(#${id}-back)`} />
        <ellipse cx="28" cy="165" rx="170" ry="105" fill="#ffffff" opacity="0.88" />
        <ellipse cx="285" cy="172" rx="150" ry="88" fill="#ffffff" opacity="0.7" />
      </svg>

      {variant === 0 && (
        <div className="absolute inset-0 grid place-items-center">
          <span className="relative grid place-items-center">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="ping-soft absolute rounded-full border border-accent-500/60"
                style={{ width: 34 + i * 26, height: 34 + i * 26, animationDelay: `${i * 0.5}s` }}
              />
            ))}
            <DropletMark className="relative h-16 w-16 drop-shadow-[0_10px_14px_rgb(194_65_12/0.45)]" />
          </span>
        </div>
      )}
      {variant === 1 && (
        <div className="absolute inset-0 grid place-items-center">
          <DropletMark className="float h-16 w-16 drop-shadow-[0_10px_14px_rgb(194_65_12/0.45)]" />
        </div>
      )}
      {variant === 2 && (
        <div className="absolute inset-x-4 bottom-3 rounded-2xl bg-white/95 p-2.5 text-left shadow-lg ring-1 ring-ink-900/10 backdrop-blur sm:inset-x-5 sm:p-3">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-ink-400">Building</span>
            <span className="inline-flex h-3.5 items-center gap-1 rounded-full bg-red-600 px-1.5 text-[7px] font-bold text-white">
              <span className="h-1 w-1 rounded-[1px] bg-white" /> Stop
            </span>
          </div>
          <ul className="mt-1.5 space-y-1">
            {[
              ["Drafted 4 pages", true],
              ["Amharic + English copy", true],
              ["Waiting for your OK", false],
            ].map(([label, done]) => (
              <li key={label as string} className="flex items-center gap-1.5 text-[9px] font-medium text-ink-800">
                {done ? (
                  <span className="grid h-3 w-3 place-items-center rounded-full bg-emerald-500 text-white">
                    <svg viewBox="0 0 8 7" className="h-2 w-2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M0.8 3.6 3 5.8 7.2 0.9" /></svg>
                  </span>
                ) : (
                  <span className="h-3 w-3 rounded-full border border-ink-300" />
                )}
                {label as string}
              </li>
            ))}
          </ul>
          <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-ink-950/10">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#ffb25c] to-accent-600" />
          </div>
        </div>
      )}
      {variant === 3 && (
        <div className="absolute inset-0 grid place-items-center">
          <span className="relative grid h-16 w-16 place-items-center">
            <DropletMark className="h-16 w-16 drop-shadow-[0_10px_16px_rgb(194_65_12/0.5)]" />
            <span className="absolute grid h-6 w-6 place-items-center rounded-full bg-night ring-2 ring-white/70">
              <svg viewBox="0 0 12 10" className="h-3 w-3 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M1 5.2 4.4 8.6 11 1.3" /></svg>
            </span>
          </span>
        </div>
      )}
    </div>
  );
}

const STEP_ART: { variant: 0 | 1 | 2 | 3; accent: [string, string, string] }[] = [
  { variant: 0, accent: ["#e8dcf0", "#f4e6dd", "#d2c6e8"] },
  { variant: 1, accent: ["#e3d9f8", "#f6e6da", "#cfc2ef"] },
  { variant: 2, accent: ["#e2d9ef", "#f8dfd2", "#cbbfe2"] },
  { variant: 3, accent: ["#f6dfe4", "#fbe3c6", "#efc9b8"] },
];

export function Process() {
  const { t, lang } = useLang();
  const { wa } = useSite();
  const am = lang === "am";

  return (
    <section id="process" className="section-line scroll-mt-32 bg-cream py-16 sm:py-24">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow>{t.process.eyebrow}</Eyebrow>
          <h2 className="mt-4 text-balance text-[2.1rem] leading-[1.06] font-semibold tracking-tightest text-ink-950 sm:text-[2.9rem] lg:text-[3.4rem]">
            {t.process.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[16.5px] leading-relaxed text-ink-500 sm:text-[18px]">{t.process.subtitle}</p>
          <a
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-arrow mt-7 inline-flex h-13 items-center justify-center gap-2 rounded-full bg-night px-7 text-base font-semibold tracking-tight text-white shadow-[0_1px_0_rgba(255,255,255,0.14)_inset,0_14px_34px_-12px_rgba(13,21,38,0.6)] transition-all duration-300 hover:bg-night-800 active:scale-[0.98]"
          >
            {am ? "WhatsApp ላይ ይጀምሩ" : "Start on WhatsApp"}
            <ArrowRight width={17} height={17} />
          </a>
        </Reveal>

        <ol className="mx-auto mt-12 grid max-w-6xl list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-4">
          {t.process.steps.map((s, i) => {
            const art = STEP_ART[i % STEP_ART.length];
            return (
              <Reveal as="li" key={s.title} dir="up" delay={i * 90} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-ink-900/8 bg-paper shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="px-5 pt-5 sm:px-6 sm:pt-6">
                    <span className="inline-flex items-center gap-2 rounded-full bg-cream-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-ink-600">
                      {s.day}
                    </span>
                    <h3 className="mt-3 text-[19px] leading-snug font-semibold tracking-tight text-balance text-ink-950 sm:text-[20px]">{s.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-ink-500">{s.desc}</p>
                  </div>
                  <HillArt variant={art.variant} accent={art.accent} />
                </article>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
