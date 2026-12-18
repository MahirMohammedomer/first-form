import { useSite } from "../lib/useSite";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";
import { ArrowRight, Check, PhoneIcon } from "./Icons";

/**
 * The deployment timeline, made to feel like a launch sequence: one night-navy
 * panel, the four steps strung along a light rail, each numbered in a bold
 * gradient numeral. Built for contrast — the section before it is bright, the
 * section after it is paper, so this one carries the page's gravity.
 */
export function Process() {
  const { t, lang, contact, wa, tel } = useSite();
  const am = lang === "am";

  return (
    <section id="process" className="section-line scroll-mt-32 bg-cream py-16 sm:py-24">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-night text-white shadow-band sm:rounded-[2.5rem]">
          {/* ambient light + engineering-grid backdrop */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(46% 60% at 8% -5%, rgba(47,107,255,0.4), transparent 65%), radial-gradient(42% 55% at 96% 108%, rgba(110,160,255,0.22), transparent 62%), radial-gradient(120% 90% at 50% 145%, rgba(48,36,92,0.5), transparent 55%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
              WebkitMaskImage: "radial-gradient(ellipse 90% 80% at 20% 0%, #000 35%, transparent 75%)",
              maskImage: "radial-gradient(ellipse 90% 80% at 20% 0%, #000 35%, transparent 75%)",
            }}
          />

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-14">
            {/* ------------------------------------------------ left rail */}
            <div className="flex flex-col">
              <Eyebrow light className="text-accent-300">{t.process.eyebrow}</Eyebrow>
              <h2 className="mt-4 max-w-[16ch] text-balance text-[2.15rem] leading-[1.02] font-semibold tracking-tightest text-white sm:text-5xl">
                {t.process.title}
              </h2>
              <p className="mt-4 max-w-md text-[15.5px] leading-relaxed text-white/60 sm:text-[17px]">{t.process.subtitle}</p>

              <ul className="mt-6 space-y-2.5">
                {(am
                  ? ["ስብሰባ የለም — በዋትስአፕ ወይም በቴሌግራም ብቻ", "ከመክፈልዎ በፊት ነጻ ናሙና ይመልከቱ", "አማርኛ + እንግሊዝኛ በሁለቱም"]
                  : ["No meetings — just WhatsApp or Telegram", "See your prototype before you pay", "Amharic + English, both built in"]
                ).map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-[13.5px] font-medium text-white/75">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-400/15 text-emerald-300">
                      <Check width={11} height={11} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:mt-auto sm:pt-10">
                <a
                  href={wa()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-arrow inline-flex h-13 w-fit items-center justify-center gap-2 rounded-full bg-white px-7 text-base font-semibold tracking-tight text-ink-950 transition-all duration-300 hover:bg-accent-50 active:scale-[0.98]"
                >
                  {am ? "በዋትስአፕ ይጀምሩ" : "Start on WhatsApp"}
                  <ArrowRight width={17} height={17} />
                </a>
                <a
                  href={tel}
                  className="inline-flex w-fit items-center gap-2 pl-1 text-[13px] font-medium text-white/55 transition-colors hover:text-white"
                >
                  <PhoneIcon width={14} height={14} />
                  {am ? "ይደውሉልን" : "Or call"} · {contact.phoneDisplay}
                </a>
              </div>
            </div>

            {/* --------------------------------------------- step rail */}
            <ol className="relative list-none p-0">
              {/* the rail the steps hang off */}
              <span aria-hidden className="absolute top-6 bottom-6 left-[26px] w-px bg-gradient-to-b from-accent-400/80 via-white/20 to-transparent sm:left-[30px]" />

              {t.process.steps.map((s, i) => (
                <Reveal key={s.title} as="li" dir="up" delay={i * 110} className="relative flex gap-4 pb-4 last:pb-0 sm:gap-5 sm:pb-5">
                  {/* numeral node */}
                  <div className="relative z-10 flex w-[54px] shrink-0 flex-col items-center sm:w-[62px]">
                    <span className="grid h-11 w-[54px] place-items-center rounded-2xl border border-accent-400/30 bg-accent-500/12 font-sans text-[17px] font-extrabold tracking-tight text-accent-300 shadow-[0_0_24px_rgba(47,107,255,0.35)] sm:h-12 sm:w-[62px] sm:text-[19px]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* step card */}
                  <article className="group flex-1 rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-sm transition-all duration-300 hover:border-accent-400/30 hover:bg-white/[0.08] sm:p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-accent-400/25 bg-accent-400/10 px-2.5 py-0.5 text-[9.5px] font-bold uppercase tracking-[0.2em] text-accent-200">
                        {s.day}
                      </span>
                    </div>
                    <h3 className="mt-2 text-[16px] leading-snug font-semibold tracking-tight text-white sm:text-[17.5px]">{s.title}</h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-white/55">{s.desc}</p>
                  </article>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
