import { useSite } from "../lib/useSite";
import { fill, holidayName } from "../lib/links";
import { Sparkle } from "./Icons";
import { CallButton, TelegramButton, WhatsAppButton } from "./ui";
import { useOffer } from "../context/OfferContext";
import { CountdownInline } from "./Countdown";
import { cn } from "../utils/cn";
import { useParallax } from "../lib/parallax";

export function Hero() {
  const { t, images } = useSite();
  const { offer, remaining } = useOffer();
  const heroImage = images.hero;
  const glowRef = useParallax<HTMLDivElement>(30);
  const deviceRef = useParallax<HTMLDivElement>(46);

  return (
    <section id="top" className={cn("relative overflow-hidden pb-8", offer ? "pt-44 sm:pt-52 lg:pt-56" : "pt-32 sm:pt-40 lg:pt-44")}>
      {/* Ambient background */}
      <div ref={glowRef} className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="grid-bg absolute inset-0" />
        <div className="drift absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-accent-100/70 blur-[120px]" />
        <div className="drift-slow absolute top-40 -left-40 h-[420px] w-[420px] rounded-full bg-emerald-100/60 blur-[110px]" />
        <div className="drift absolute top-60 -right-40 h-[420px] w-[520px] rounded-full bg-amber-100/60 blur-[120px]" style={{ animationDelay: "-8s" }} />
      </div>

      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          {offer ? (
            <a
              href="#pricing"
              className="rise inline-flex max-w-full items-center gap-2 rounded-full border border-amber-300/60 bg-gradient-to-r from-amber-50 to-orange-50 py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-ink-800 shadow-soft transition-transform hover:scale-[1.02]"
              style={{ ["--d" as string]: "0ms" }}
            >
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">
                <Sparkle width={11} height={11} /> {t.offer.off}
              </span>
              <span className="truncate">{fill(t.offer.heroBadge, { holiday: holidayName(t, offer.holiday.id) })}</span>
              <span className="hidden shrink-0 items-center gap-1 text-ink-500 sm:inline-flex">
                · <CountdownInline ms={remaining} className="font-semibold text-ink-900" />
              </span>
            </a>
          ) : (
            <div className="rise inline-flex items-center gap-2 rounded-full border border-ink-900/8 bg-white/70 py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-ink-700 shadow-soft backdrop-blur" style={{ ["--d" as string]: "0ms" }}>
              <span className="inline-flex items-center gap-1 rounded-full bg-ink-950 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                <Sparkle width={11} height={11} /> {t.hero.newBadge}
              </span>
              {t.hero.badge}
            </div>
          )}

          <h1 className="mt-7 text-balance text-[2.75rem] font-semibold leading-[1.02] tracking-tightest text-ink-950 sm:text-6xl lg:text-[5.25rem]">
            <span className="rise inline-block" style={{ ["--d" as string]: "120ms" }}>
              {t.hero.title1}
            </span>{" "}
            <span className="rise inline-block" style={{ ["--d" as string]: "220ms" }}>
              {t.hero.title2}
            </span>{" "}
            <span className="rise text-gradient inline-block" style={{ ["--d" as string]: "320ms" }}>
              {t.hero.title3}
            </span>
          </h1>

          <p className="rise mx-auto mt-6 max-w-2xl text-balance text-[17px] leading-relaxed text-ink-500 sm:text-xl" style={{ ["--d" as string]: "420ms" }}>
            {t.hero.subtitle}
          </p>

          <div className="rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ ["--d" as string]: "520ms" }}>
            <WhatsAppButton size="lg" className="w-full sm:w-auto" />
            <TelegramButton size="lg" className="w-full sm:w-auto" />
            <CallButton size="lg" className="w-full sm:w-auto" />
          </div>
          <p className="rise mt-4 text-[13px] text-ink-400" style={{ ["--d" as string]: "620ms" }}>
            {t.hero.note}{" "}
            <a href="#work" className="link-underline font-medium text-ink-700 hover:text-ink-950">
              {t.nav.work} ↓
            </a>
          </p>
        </div>

        {/* Hero image: devices showing the Firstform website */}
        <div className="rise mx-auto mt-14 w-full max-w-5xl sm:mt-20" style={{ ["--d" as string]: "700ms" }}>
          <div ref={deviceRef} className="mx-auto w-full max-w-4xl">
            <img
              src={heroImage?.url || "/hero-devices.png"}
              alt={heroImage?.alt_en || t.images.heroAlt || ""}
              width={2880}
              height={1920}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="mx-auto block h-auto w-full max-w-full select-none"
            />
          </div>
        </div>

        {/* Stats */}
        <dl className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink-900/8 bg-ink-900/8 sm:mt-20 lg:grid-cols-4">
          {t.hero.stats.map((s, i) => (
            <div
              key={s.label}
              className="rise flex flex-col bg-white px-6 py-6 sm:py-7"
              style={{ ["--d" as string]: `${900 + i * 80}ms` }}
            >
              <dt className="order-2 mt-1.5 text-[13px] text-ink-500">{s.label}</dt>
              <dd className="order-1 flex items-baseline gap-1.5">
                <span className="text-[2rem] font-semibold tracking-tightest text-ink-950 sm:text-4xl">{s.value}</span>
                {s.unit && <span className="text-sm font-medium text-ink-400">{s.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
