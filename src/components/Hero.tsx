import { useEffect, useState } from "react";
import { useSite } from "../lib/useSite";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";
import { fill, holidayName } from "../lib/links";
import { Sparkle } from "./Icons";
import { DropletMark } from "./Droplet";
import { HeroMock } from "./HeroMock";
import { WhatsAppIcon, TelegramIcon } from "./Icons";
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
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setEntered(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <section id="top" className={cn("relative overflow-hidden bg-cream pt-[4.75rem] pb-10 sm:pt-24 sm:pb-14 lg:pt-28", entered && "hero-ready")}>
      <div className="container-x">
        {/* ------------------------------------------------ sky band */}
        <div
          className="relative overflow-hidden rounded-[2rem] border border-white/60 px-4 pt-10 text-center shadow-band sm:rounded-[2.5rem] sm:px-8 sm:pt-14 lg:pt-[4.5rem]"
          style={{
            backgroundColor: "#b9c3e4",
            backgroundImage:
              "linear-gradient(to bottom, rgba(255,255,255,0) 42%, rgba(255,244,226,0.38) 100%), url(/art/sky-sunset.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center 30%",
          }}
        >
          {/* floating droplet — the quiet mascot of the page */}
          <DropletMark
            className="bob absolute top-[8.5%] right-[3.5%] z-10 hidden h-28 w-28 drop-shadow-[0_26px_28px_rgb(13_21_38/0.4)] lg:block xl:right-[5%] xl:h-36 xl:w-36"
            title="Firstform droplet"
          />
          <DropletMark
            className="bob absolute top-[26%] left-[3.5%] hidden h-16 w-16 opacity-90 drop-shadow-[0_16px_18px_rgb(13_21_38/0.35)] xl:block"
            title="Firstform droplet"
          />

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
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-night">
                  <DropletMark className="h-4 w-4" />
                </span>
                <span className="truncate">{t.hero.badge}</span>
              </>
            )}
          </p>

          <h1 className="mx-auto mt-6 max-w-4xl text-balance text-[2.6rem] font-semibold leading-[1.0] tracking-tightest text-ink-950 sm:mt-7 sm:text-6xl lg:text-[5rem]">
            <span className="rise inline-block" style={{ ["--d" as string]: "120ms" }}>
              {t.hero.title1}
            </span>{" "}
            <span className="rise inline-block" style={{ ["--d" as string]: "220ms" }}>
              {t.hero.title2}
            </span>
            <br />
            <span className="rise text-gradient inline-block" style={{ ["--d" as string]: "320ms" }}>
              {t.hero.title3}
            </span>
          </h1>

          <p className="rise mx-auto mt-5 max-w-2xl text-balance text-[16px] leading-snug font-medium text-ink-800/90 sm:mt-6 sm:text-[19px]" style={{ ["--d" as string]: "420ms" }}>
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
