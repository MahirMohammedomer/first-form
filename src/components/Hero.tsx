import { useLang } from "../context/LanguageContext";
import { CONTACT } from "../i18n";
import { Check, PhoneIcon, Sparkle, WhatsAppIcon, TelegramIcon, MapPin } from "./Icons";
import { CallButton, TelegramButton, WhatsAppButton } from "./ui";
import { useOffer } from "../context/OfferContext";
import { CountdownInline } from "./Countdown";
import { cn } from "../utils/cn";
import { NumberTicker } from "./magic/number-ticker";
import { AnimatedShinyText } from "./magic/animated-shiny-text";

function DeviceMock() {
  const { t } = useLang();
  const m = t.hero.mock;
  return (
    <div className="relative mx-auto w-full max-w-[34rem]">
      <div
        aria-hidden
        className="wash-paper absolute -inset-8 rounded-[36px] opacity-80"
      />

      {/* floating chips */}
      <div
        className="rise absolute -top-4 -left-3 z-20 hidden items-center gap-2 rounded-full border border-ink-950/10 bg-card px-3.5 py-2 text-[12.5px] font-medium text-ink-900 shadow-lift sm:flex"
        style={{ ["--d" as string]: "900ms" }}
      >
        <span className="grid h-5 w-5 place-items-center rounded-full bg-clay-500 text-white">
          <Sparkle width={11} height={11} />
        </span>
        {m.prototype}
        <span className="rounded-full bg-clay-50 px-2 py-0.5 text-[10.5px] font-semibold text-clay-600">0 ETB</span>
      </div>
      <div
        className="rise absolute -right-4 top-24 z-20 hidden sm:block"
        style={{ ["--d" as string]: "1100ms" }}
      >
        <div className="float flex items-center gap-2 rounded-full border border-ink-950/10 bg-card px-3.5 py-2 text-[12.5px] font-medium text-ink-900 shadow-lift">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-forest-700 text-white">
            <Check width={11} height={11} />
          </span>
          {m.delivered}
        </div>
      </div>

      {/* browser */}
      <div
        className="rise relative rounded-[20px] border border-ink-950/12 bg-card p-1.5 shadow-lift sm:p-2"
        style={{ ["--d" as string]: "700ms" }}
      >
        <div className="overflow-hidden rounded-[14px] ring-1 ring-ink-950/[0.06]">
          <div className="flex items-center gap-1.5 border-b border-ink-950/8 bg-paper-2/60 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-ink-300" />
            <span className="h-2 w-2 rounded-full bg-ink-200" />
            <span className="h-2 w-2 rounded-full bg-ink-200" />
            <div className="mx-auto flex h-5 w-full max-w-[13rem] items-center justify-center rounded bg-white/70 text-[10px] text-ink-400">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              yourbusiness.com
            </div>
          </div>

          <div className="bg-card p-4 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-ink-950 text-[10px] font-bold text-paper">
                B
              </span>
              <div className="h-1.5 w-16 rounded-full bg-ink-200" />
              <div className="ml-auto hidden gap-2 sm:flex">
                <span className="h-1.5 w-8 rounded-full bg-ink-200" />
                <span className="h-1.5 w-8 rounded-full bg-ink-200" />
                <span className="h-1.5 w-8 rounded-full bg-ink-200" />
              </div>
            </div>

            <span className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full bg-forest-100 px-2 py-0.5 text-[10px] font-medium text-forest-700">
              <span className="relative flex h-1.5 w-1.5">
                <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-forest-600" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest-600" />
              </span>
              {m.tag}
            </span>

            <p className="font-display mt-2.5 text-[26px] leading-[1.05] tracking-tight text-ink-950 sm:text-[32px]">
              {m.title}
            </p>

            <div className="mt-3 space-y-1.5">
              <div className="h-1.5 w-full max-w-[15rem] rounded-full bg-ink-100" />
              <div className="h-1.5 w-full max-w-[11rem] rounded-full bg-ink-100" />
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25d366] px-3 py-1.5 text-[11px] font-medium text-white">
                <WhatsAppIcon width={12} height={12} /> {m.cta}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-950/12 bg-white px-3 py-1.5 text-[11px] font-medium text-ink-800">
                <PhoneIcon width={12} height={12} /> {CONTACT.phoneDisplay}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <div className="aspect-[5/4] rounded-lg bg-gradient-to-br from-ochre-100 via-paper-2 to-paper ring-1 ring-ink-950/[0.05]" />
              <div className="aspect-[5/4] rounded-lg bg-gradient-to-br from-clay-100 via-paper-2 to-paper ring-1 ring-ink-950/[0.05]" />
            </div>

            <div className="mt-3 flex items-center gap-2 rounded-lg border border-ink-950/8 bg-paper-2/50 p-2">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-ink-950 text-paper">
                <MapPin width={11} height={11} />
              </span>
              <div className="flex-1 space-y-1">
                <div className="h-1.5 w-2/3 rounded-full bg-ink-200" />
                <div className="h-1.5 w-1/3 rounded-full bg-ink-100" />
              </div>
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[#2aabee] text-white">
                <TelegramIcon width={11} height={11} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatValue({ value }: { value: string }) {
  if (/^\d+$/.test(value)) {
    return <NumberTicker value={Number(value)} className="display-xl text-[2.5rem] sm:text-[3rem]" />;
  }
  return <span className="display-xl text-[2.5rem] sm:text-[3rem]">{value}</span>;
}

export function Hero() {
  const { t, lang } = useLang();
  const { offer, remaining } = useOffer();

  return (
    <section
      id="top"
      className={cn(
        "relative overflow-hidden pb-10",
        offer ? "pt-40 sm:pt-48 lg:pt-52" : "pt-28 sm:pt-36 lg:pt-40",
      )}
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="paper-grid paper-grid-fade absolute inset-0" />
        <div className="wash-paper absolute inset-0" />
      </div>

      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          <div>
            {offer ? (
              <a
                href="#pricing"
                className="rise inline-flex max-w-full items-center gap-2 rounded-full border border-ochre-600/30 bg-ochre-100/60 py-1 pr-3.5 pl-1 text-[12.5px] font-medium text-ink-800 transition-transform hover:scale-[1.015]"
                style={{ ["--d" as string]: "0ms" }}
              >
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ochre-400 px-2 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-ink-950">
                  <Sparkle width={10} height={10} /> {t.offer.off}
                </span>
                <span className="truncate">{t.offer.heroBadge(offer.holiday.name[lang])}</span>
                <span className="hidden shrink-0 items-center gap-1 text-ink-500 sm:inline-flex">
                  · <CountdownInline ms={remaining} className="font-semibold text-ink-900" />
                </span>
              </a>
            ) : (
              <div
                className="rise inline-flex items-center gap-2.5 rounded-full border border-ink-950/12 bg-card/70 py-1.5 pr-4 pl-1.5 text-[12.5px] font-medium text-ink-700 backdrop-blur"
                style={{ ["--d" as string]: "0ms" }}
              >
                <span className="inline-flex items-center gap-1 rounded-full bg-ink-950 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-paper">
                  <Sparkle width={10} height={10} /> New
                </span>
                <AnimatedShinyText>{t.hero.badge}</AnimatedShinyText>
              </div>
            )}

            <h1 className="mt-7 display-xl text-[3.1rem] text-ink-950 sm:text-[4.4rem] lg:text-[4.9rem] xl:text-[5.4rem]">
              <span className="rise block" style={{ ["--d" as string]: "120ms" }}>
                {t.hero.title1}
              </span>
              <span className="rise block" style={{ ["--d" as string]: "220ms" }}>
                {t.hero.title2}
              </span>
              <span
                className="rise block text-clay-500 italic"
                style={{ ["--d" as string]: "320ms" }}
              >
                {t.hero.title3}
              </span>
            </h1>

            <p
              className="rise mt-6 max-w-xl text-pretty text-[16px] leading-relaxed text-ink-500 sm:text-[17px]"
              style={{ ["--d" as string]: "420ms" }}
            >
              {t.hero.subtitle}
            </p>

            <div
              className="rise mt-8 flex flex-col items-start gap-2.5 sm:flex-row sm:items-center"
              style={{ ["--d" as string]: "520ms" }}
            >
              <WhatsAppButton size="lg" className="w-full sm:w-auto" />
              <TelegramButton size="lg" variant="outline" className="w-full sm:w-auto" />
            </div>

            <div
              className="rise mt-4 flex flex-wrap items-center gap-x-4 gap-y-2"
              style={{ ["--d" as string]: "620ms" }}
            >
              <CallButton size="sm" variant="ghost" className="-ml-3" />
              <span className="hidden h-3 w-px bg-ink-950/15 sm:block" aria-hidden />
              <p className="text-[13px] text-ink-400">
                {t.hero.note}{" "}
                <a href="#work" className="link-underline font-medium text-ink-700 hover:text-ink-950">
                  {t.nav.work} ↓
                </a>
              </p>
            </div>
          </div>

          <DeviceMock />
        </div>

        {/* Stats */}
        <dl className="mt-16 grid grid-cols-2 border-t border-ink-950/12 sm:mt-20 lg:grid-cols-4">
          {t.hero.stats.map((s, i) => (
            <div
              key={s.label}
              className={cn(
                "flex flex-col-reverse gap-1 py-6 sm:py-7",
                i !== 0 && "border-l border-ink-950/12 pl-5 sm:pl-6",
                i === 2 && "border-t border-ink-950/12 lg:border-t-0",
                i === 3 && "border-t border-ink-950/12 lg:border-t-0",
                i < 2 ? "lg:pl-0" : "lg:pl-6",
                i === 0 && "lg:border-l-0 lg:pl-0",
              )}
            >
              <dt className="text-[12.5px] leading-snug text-ink-500">{s.label}</dt>
              <dd className="flex items-baseline gap-1.5 text-ink-950">
                <StatValue value={s.value} />
                {s.unit && <span className="text-[13px] font-medium text-ink-400">{s.unit}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
