import { useEffect, useState } from "react";
import { useSite } from "../lib/useSite";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";
import { fill, holidayName } from "../lib/links";
import { Sparkle } from "./Icons";
import { HeroMock, GoogleG } from "./HeroMock";
import { useParallax } from "../lib/parallax";
import { WhatsAppIcon, TelegramIcon, PhoneIcon } from "./Icons";
import { useOffer } from "../context/OfferContext";
import { CountdownInline } from "./Countdown";
import { cn } from "../utils/cn";

/** Hero artwork pinned by the database is ignored once it is the stock render. */
const STOCK_ART = new Set(["", "/hero-devices.webp", "/hero-devices.png", "/hero-devices-800.webp"]);

export function Hero() {
  const { t, images, lang, wa, tg } = useSite();
  const { offer, endsAt } = useOffer();
  const heroImage = images.hero;
  // The slot usually still holds the stock devices render — that case keeps
  // the built-in sky scene instead. An uploaded image is used as-is.
  const heroUrl = heroImage?.url?.trim() || "";
  const customHero = STOCK_ART.has(heroUrl) ? "" : heroUrl;

  // Entrance: nothing is visible on the very first paint, then one frame later
  // the flag flips and every `.rise` element transitions in with its own delay.
  const [entered, setEntered] = useState(false);
  const sky = useParallax<HTMLDivElement>(52, "y");
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // The headline's last word rotates through the proof channels — the way
  // Meridian swaps its inline mark. Skipped entirely for reduced motion.
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = window.setInterval(() => setTick((n) => n + 1), 2600);
    return () => window.clearInterval(id);
  }, []);
  // Split a line into words and hand each one a staggered mask reveal.
  const words = (text: string, base: number) =>
    text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word, i) => (
        <span key={`${i}-${word}`}>
          <span className="word-mask">
            <span className="hero-word" style={{ ["--d" as string]: `${base + i * 72}ms` }}>
              {word}
            </span>
          </span>{" "}
        </span>
      ));

  const rotate = t.hero.rotate;
  const pair = rotate[tick % rotate.length];
  const tile =
    pair.icon === "google"
      ? { bg: "#ffffff", node: <GoogleG className="h-[0.46em] w-[0.46em]" /> }
      : pair.icon === "whatsapp"
        ? { bg: "#25d366", node: <WhatsAppIcon className="h-[0.44em] w-[0.44em] text-white" /> }
        : pair.icon === "telegram"
          ? { bg: "#2aabee", node: <TelegramIcon className="h-[0.44em] w-[0.44em] text-white" /> }
          : { bg: "#101a30", node: <PhoneIcon className="h-[0.44em] w-[0.44em] text-white" /> };

  return (
    <section id="top" className={cn("relative overflow-hidden bg-cream pt-[4.75rem] pb-10 sm:pt-24 sm:pb-14 lg:pt-28", entered && "hero-ready")}>
      <div className="container-x">
        {/* ------------------------------------------------ sky band */}
        <div
          className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-[#b9c3e4] px-4 pt-10 text-center shadow-band sm:rounded-[2.5rem] sm:px-8 sm:pt-14 lg:pt-[4.5rem]"
        >
          {/* the sky itself drifts a little slower than the page — scroll parallax */}
          <div
            ref={sky}
            aria-hidden
            className="absolute inset-x-0 -inset-y-[10%] bg-cover bg-[50%_28%]"
            style={{
              backgroundImage:
                "linear-gradient(to bottom, rgba(255,255,255,0) 42%, rgba(255,244,226,0.38) 100%), url(/art/sky-sunset.webp)",
            }}
          />
          <div className="relative">
          <p className="rise mx-auto inline-flex max-w-full items-center gap-2 rounded-full border border-white/70 bg-white/60 py-1.5 pr-4 pl-1.5 text-[12px] font-medium text-ink-900 shadow-soft backdrop-blur-md sm:text-[13px]" style={{ ["--d" as string]: "0ms" }}>
            {offer ? (
              <>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-950">
                  <Sparkle width={11} height={11} /> {t.offer.off}
                </span>
                <span className="truncate">{fill(t.offer.heroBadge, { holiday: holidayName(t, offer.holiday.id) })}</span>
                <span className="hidden shrink-0 items-center gap-1 text-ink-500 sm:inline-flex">
                  · <CountdownInline endsAt={endsAt} className="font-semibold text-ink-900" />
                </span>
              </>
            ) : (
              <>
                <span className="grid h-6 w-6 shrink-0 place-items-center overflow-hidden rounded-full ring-1 ring-ink-900/10">
                  <svg viewBox="0 0 72 72" className="h-6 w-6" aria-hidden>
                    <defs>
                      <linearGradient id="ff-hero-badge-upper" x1="0" y1="0" x2="0.9" y2="1">
                        <stop stopColor="#50c8ff" />
                        <stop offset="1" stopColor="#0878ed" />
                      </linearGradient>
                      <linearGradient id="ff-hero-badge-lower" x1="0.75" y1="0" x2="0.15" y2="1">
                        <stop stopColor="#0878ff" />
                        <stop offset="1" stopColor="#1511d8" />
                      </linearGradient>
                    </defs>
                    <rect width="72" height="72" rx="16" fill="#ffffff" />
                    <path fill="url(#ff-hero-badge-upper)" d="M5 29 C6 16 12 7 23 6 C30 5 43 8 64 8 C62 15 58 20 51 21 L24 20 C19 20 18 22 17 26 C12 25 8 27 5 29 Z" />
                    <path fill="url(#ff-hero-badge-lower)" d="M5 43 C7 34 14 28 23 28 C32 28 43 30 56 30 C54 38 50 43 43 43 L25 42 C20 42 18 44 18 48 L18 51 C17 58 12 63 5 65 Z" />
                  </svg>
                </span>
                <span className="truncate">{t.hero.badge}</span>
              </>
            )}
          </p>

          <h1
            aria-label={`${t.hero.title1} ${t.hero.title2}`}
            className="mx-auto mt-6 max-w-5xl text-[clamp(2.9rem,10.4vw,7.4rem)] leading-[0.98] font-extrabold tracking-[-0.045em] text-balance text-ink-950 sm:mt-7"
          >
            <span aria-hidden="true">
              <span className="block">{words(t.hero.title1, 140)}</span>
              <span className="block pb-[0.16em]">
                {words(t.hero.title2, 360)}
                <span key={tick} className="token-morph inline-flex items-center gap-[0.13em] align-baseline whitespace-nowrap">
                <span
                  className="grid h-[0.78em] w-[0.78em] place-items-center rounded-[0.2em]"
                  style={{ backgroundColor: tile.bg }}
                >
                  {tile.node}
                </span>
                <span>
                  {pair.word}
                  {t.hero.dot}
                </span>
              </span>
            </span>
            </span>
          </h1>

          <p className="rise-blur mx-auto mt-5 max-w-2xl text-balance text-[16px] leading-snug font-medium text-ink-800/90 sm:mt-6 sm:text-[19px]" style={{ ["--d" as string]: "560ms" }}>
            {t.hero.subtitle}
          </p>

          <div className="rise mt-7 flex flex-col items-center justify-center gap-2.5 sm:mt-9 sm:flex-row sm:gap-3" style={{ ["--d" as string]: "520ms" }}>
            <a
              href={wa(offer?.code)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-night px-7 text-base font-semibold tracking-tight text-white shadow-[0_1px_0_rgba(255,255,255,0.14)_inset,0_14px_34px_-12px_rgba(13,21,38,0.65)] transition-all duration-300 hover:bg-night-800 active:scale-[0.98] sm:w-auto"
            >
              <WhatsAppIcon width={19} height={19} className="text-[#4ade80]" />
              {t.hero.whatsapp}
            </a>
            <a
              href={tg(offer?.code)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full border border-ink-950/15 bg-white/80 px-7 text-base font-semibold tracking-tight text-ink-950 backdrop-blur-md transition-all duration-300 hover:border-ink-950/30 hover:bg-white active:scale-[0.98] sm:w-auto"
            >
              <TelegramIcon width={18} height={18} className="text-[#2aabee]" />
              {t.hero.telegram}
            </a>
          </div>
          <p className="rise mt-4 text-[12.5px] font-medium text-ink-800/75 sm:text-[13px]" style={{ ["--d" as string]: "600ms" }}>
            {t.hero.note}{" "}
            <Link to={withLang("/work", lang)} className="link-underline font-semibold text-ink-950 hover:text-accent-700">
              {t.nav.work} →
            </Link>
          </p>

          {/* ---------------------------------- browser mock artwork */}
          <div className="rise mx-auto mt-9 max-w-[880px] sm:mt-12" style={{ ["--d" as string]: "700ms" }}>
            {customHero ? (
              <img
                src={customHero}
                alt={heroImage?.alt_en || t.images.heroAlt || ""}
                width={2880}
                height={1920}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="mx-auto block h-auto w-full max-w-full select-none rounded-2xl"
              />
            ) : (
              <div className="px-1 pb-2 sm:px-6 lg:px-10">
                <HeroMock />
              </div>
            )}
          </div>
          <p className="relative z-10 mx-auto -mt-1 mb-4 w-fit max-w-full rounded-full border border-white/50 bg-[#131c33]/55 px-4 py-1.5 text-center text-[10.5px] font-medium text-white/90 backdrop-blur-md sm:text-[11.5px]">
            {lang === "am"
              ? "ይህ ምሳሌ ብቻ ነው። የእርስዎ ድረ-ገጽ ረቂቅ ከእርስዎ አጭር መልዕክት ይገነባል፣ በሊቭ ላይ ከመውጣቱ በፊት እርስዎ ያፀድቃሉ።"
              : "Example with made-up data. Your draft is built from your real brief — you approve before anything goes live."}
          </p>
          </div>
        </div>

        {/* -------------------------------------------- stats strip */}
        <dl className="mx-auto mt-6 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink-900/10 bg-ink-900/10 shadow-soft sm:mt-8 lg:grid-cols-4">
          {t.hero.stats.map((s, i) => (
            <div
              key={s.label}
              className="rise flex flex-col bg-paper px-5 py-5 text-center sm:py-6"
              style={{ ["--d" as string]: `${760 + i * 80}ms` }}
            >
              <dt className="order-2 mt-1.5 text-[11.5px] leading-snug text-ink-500 sm:text-[12.5px]">{s.label}</dt>
              <dd className="order-1 flex items-baseline justify-center gap-1.5">
                <span className="text-[1.9rem] font-semibold tracking-tightest text-ink-950 sm:text-4xl">{s.value}</span>
                {s.unit && <span className="text-[13px] font-semibold text-accent-600">{s.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
