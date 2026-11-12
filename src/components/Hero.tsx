import { useEffect, useState } from "react";
import { useSite } from "../lib/useSite";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";
import { fill, holidayName } from "../lib/links";
import { Sparkle } from "./Icons";
import { CallButton, TelegramButton, WhatsAppButton } from "./ui";
import { useOffer } from "../context/OfferContext";
import { CountdownInline } from "./Countdown";
import { cn } from "../utils/cn";
import { useParallax } from "../lib/parallax";

export function Hero() {
  const { t, images, lang } = useSite();
  const { offer, endsAt } = useOffer();
  const heroImage = images.hero;
  // The slot usually still holds the bundled artwork — that case keeps the
  // responsive sources, so phones only fetch the 53 kB variant. An uploaded
  // image is used as-is.
  const heroUrl = heroImage?.url?.trim() || "";
  const customHero = heroUrl && heroUrl !== "/hero-devices.webp" && heroUrl !== "/hero-devices.png" ? heroUrl : "";
  const glowRef = useParallax<HTMLDivElement>(30);
  const deviceRef = useParallax<HTMLDivElement>(46);

  // Entrance: nothing is visible on the very first paint, then one frame later
  // the flag flips and every `.rise` element transitions in with its own delay.
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="top"
      className={cn(
        "relative overflow-hidden pb-8",
        entered && "hero-ready",
        offer ? "pt-44 sm:pt-52 lg:pt-56" : "pt-32 sm:pt-40 lg:pt-44",
      )}
    >
      {/* Ambient background */}
      <div
        ref={glowRef}
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            "radial-gradient(58% 42% at 50% -8%, rgba(214,228,255,0.85), transparent 72%), radial-gradient(34% 26% at 2% 34%, rgba(206,236,220,0.6), transparent 72%), radial-gradient(38% 28% at 100% 42%, rgba(255,236,206,0.55), transparent 72%)",
        }}
      >
        <div className="grid-bg absolute inset-0" />
      </div>

      <div className="container-x">
        <div className="mx-auto max-w-4xl text-center">
          {offer ? (
            <Link
              to={withLang("/pricing", lang)}
              className="rise inline-flex max-w-full items-center gap-2 rounded-full border border-amber-300/60 bg-gradient-to-r from-amber-50 to-orange-50 py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-ink-800 shadow-soft transition-transform hover:scale-[1.02]"
              style={{ ["--d" as string]: "0ms" }}
            >
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink-950">
                <Sparkle width={11} height={11} /> {t.offer.off}
              </span>
              <span className="truncate">{fill(t.offer.heroBadge, { holiday: holidayName(t, offer.holiday.id) })}</span>
              <span className="hidden shrink-0 items-center gap-1 text-ink-500 sm:inline-flex">
                · <CountdownInline endsAt={endsAt} className="font-semibold text-ink-900" />
              </span>
            </Link>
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
            <Link to={withLang("/work", lang)} className="link-underline font-medium text-ink-700 hover:text-ink-950">
              {t.nav.work} →
            </Link>
          </p>
        </div>

        {/* Hero image: devices showing the Firstform website */}
        <div className="rise mx-auto mt-14 w-full max-w-5xl sm:mt-20" style={{ ["--d" as string]: "700ms" }}>
          <div ref={deviceRef} className="mx-auto w-full max-w-4xl">
            <img
              src={customHero || "/hero-devices.webp"}
              {...(customHero
                ? {}
                : {
                    srcSet: "/hero-devices-800.webp 800w, /hero-devices.webp 1400w",
                    sizes: "(max-width: 640px) 92vw, (max-width: 1024px) 88vw, 880px",
                  })}
              alt={heroImage?.alt_en || t.images.heroAlt || ""}
              width={2880}
              height={1920}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              onError={(e) => {
                const img = e.currentTarget;
                if (!img.dataset.fallback) {
                  img.dataset.fallback = "1";
                  img.removeAttribute("srcset");
                  img.src = "/hero-devices.webp";
                }
              }}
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
