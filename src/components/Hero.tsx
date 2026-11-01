import { useLang } from "../context/LanguageContext";
import { CONTACT } from "../i18n";
import { Check, PhoneIcon, Sparkle, WhatsAppIcon, TelegramIcon, MapPin } from "./Icons";
import { CallButton, TelegramButton, WhatsAppButton } from "./ui";
import { useOffer } from "../context/OfferContext";
import { CountdownInline } from "./Countdown";
import { cn } from "../utils/cn";

function DeviceMock() {
  const { t } = useLang();
  const m = t.hero.mock;
  return (
    <div className="relative mx-auto mt-16 w-full max-w-5xl sm:mt-20">
      {/* Floating chips */}
      <div
        className="rise absolute -top-6 left-2 z-20 hidden items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-[13px] font-medium text-ink-900 shadow-lift backdrop-blur-xl sm:flex md:-left-6"
        style={{ ["--d" as string]: "900ms" }}
      >
        <span className="grid h-6 w-6 place-items-center rounded-full bg-accent-500 text-white">
          <Sparkle width={13} height={13} />
        </span>
        {m.prototype}
        <span className="ml-1 rounded-full bg-accent-50 px-2 py-0.5 text-[11px] font-semibold text-accent-600">0 ETB</span>
      </div>
      <div className="rise absolute -right-2 top-16 z-20 hidden sm:block md:-right-8" style={{ ["--d" as string]: "1100ms" }}>
        <div className="float flex items-center gap-2 rounded-full border border-white/60 bg-white/80 px-4 py-2 text-[13px] font-medium text-ink-900 shadow-lift backdrop-blur-xl">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-white">
            <Check width={13} height={13} />
          </span>
          {m.delivered}
        </div>
      </div>

      {/* Browser frame */}
      <div className="rise relative rounded-[22px] border border-ink-900/10 bg-white/70 p-2 shadow-lift backdrop-blur-xl sm:rounded-[28px] sm:p-3" style={{ ["--d" as string]: "700ms" }}>
        <div className="overflow-hidden rounded-[16px] bg-white ring-1 ring-ink-900/5 sm:rounded-[20px]">
          {/* Toolbar */}
          <div className="flex items-center gap-2 border-b border-ink-100 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-200" />
            <div className="mx-auto flex h-6 w-full max-w-xs items-center justify-center rounded-md bg-ink-50 text-[11px] text-ink-400">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mr-1.5">
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              yourbusiness.com
            </div>
          </div>

          {/* Site body */}
          <div className="relative grid gap-6 bg-gradient-to-b from-white to-ink-50/60 p-5 sm:grid-cols-[1.15fr_1fr] sm:gap-10 sm:p-10">
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-2">
                <span className="h-7 w-7 rounded-lg bg-ink-950" />
                <div className="h-2.5 w-24 rounded-full bg-ink-200" />
                <div className="ml-auto hidden gap-2 sm:flex">
                  <span className="h-2 w-10 rounded-full bg-ink-200" />
                  <span className="h-2 w-10 rounded-full bg-ink-200" />
                  <span className="h-2 w-10 rounded-full bg-ink-200" />
                </div>
              </div>
              <span className="mt-7 inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                {m.tag}
              </span>
              <p className="mt-3 text-[26px] font-semibold leading-tight tracking-tightest text-ink-950 sm:text-[34px]">{m.title}</p>
              <div className="mt-4 space-y-2">
                <div className="h-2.5 w-full max-w-[280px] rounded-full bg-ink-200/80" />
                <div className="h-2.5 w-full max-w-[220px] rounded-full bg-ink-200/80" />
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25d366] px-3.5 py-2 text-[12px] font-medium text-white">
                  <WhatsAppIcon width={13} height={13} /> {m.cta}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-[12px] font-medium text-ink-900 ring-1 ring-ink-200">
                  <PhoneIcon width={13} height={13} /> {CONTACT.phoneDisplay}
                </span>
              </div>
            </div>

            <div className="relative hidden sm:block">
              <div className="grid grid-cols-2 gap-3">
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-accent-100 via-accent-50 to-white ring-1 ring-ink-900/5" />
                <div className="mt-6 aspect-[4/5] rounded-2xl bg-gradient-to-br from-amber-100 via-orange-50 to-white ring-1 ring-ink-900/5" />
              </div>
              <div className="absolute -bottom-3 left-1/2 flex w-[85%] -translate-x-1/2 items-center gap-3 rounded-2xl border border-white bg-white/90 p-3 shadow-lift backdrop-blur">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-950 text-white">
                  <MapPin width={16} height={16} />
                </span>
                <div className="flex-1 space-y-1.5">
                  <div className="h-2 w-2/3 rounded-full bg-ink-200" />
                  <div className="h-2 w-1/2 rounded-full bg-ink-100" />
                </div>
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2aabee] text-white">
                  <TelegramIcon width={14} height={14} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reflection glow */}
      <div className="pointer-events-none absolute -inset-x-10 -bottom-10 h-40 bg-gradient-to-t from-white via-white/70 to-transparent" />
    </div>
  );
}

export function Hero() {
  const { t, lang } = useLang();
  const { offer, remaining } = useOffer();

  return (
    <section id="top" className={cn("relative overflow-hidden pb-8", offer ? "pt-44 sm:pt-52 lg:pt-56" : "pt-32 sm:pt-40 lg:pt-44")}>
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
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
              <span className="truncate">{t.offer.heroBadge(offer.holiday.name[lang])}</span>
              <span className="hidden shrink-0 items-center gap-1 text-ink-500 sm:inline-flex">
                · <CountdownInline ms={remaining} className="font-semibold text-ink-900" />
              </span>
            </a>
          ) : (
            <div className="rise inline-flex items-center gap-2 rounded-full border border-ink-900/8 bg-white/70 py-1.5 pr-4 pl-1.5 text-[13px] font-medium text-ink-700 shadow-soft backdrop-blur" style={{ ["--d" as string]: "0ms" }}>
              <span className="inline-flex items-center gap-1 rounded-full bg-ink-950 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                <Sparkle width={11} height={11} /> New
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

        <DeviceMock />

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
