import { useState } from "react";
import { useOffer } from "../context/OfferContext";
import { useSite } from "../lib/useSite";
import { useParallax } from "../lib/parallax";
import { fill, holidayGreeting, holidayName } from "../lib/links";
import { fmtETB, localized, localizedList } from "../lib/cms";
import { Reveal } from "./Reveal";
import { Button, SectionHeader } from "./ui";
import { ArrowRight, Check, Sparkle, Gift, Copy, WhatsAppIcon, TelegramIcon, Shield } from "./Icons";
import { CountdownBoxes } from "./Countdown";
import { cn } from "../utils/cn";

function OfferStrip() {
  const { t, wa, tg } = useSite();
  const { offer, endsAt } = useOffer();
  const [copied, setCopied] = useState(false);
  if (!offer) return null;

  const headline =
    offer.phase === "pre"
      ? fill(t.offer.preTitle, { holiday: holidayName(t, offer.holiday.id) })
      : fill(t.offer.duringTitle, { greeting: holidayGreeting(t, offer.holiday.id) });

  const glowRef = useParallax<HTMLDivElement>(24);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(offer.code);
    } catch {
      // Older browsers / iframes without clipboard permission: select the text
      // so the visitor can copy it, and still confirm the button responded.
      const range = document.createRange();
      const node = document.getElementById("offer-code");
      if (node) {
        range.selectNodeContents(node);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Reveal dir="scale" className="mt-12 sm:mt-14">
      <div className="relative overflow-hidden rounded-[28px] bg-night p-6 text-white shadow-band sm:p-8 lg:p-10">
        <div
          ref={glowRef}
          className="pointer-events-none absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(40% 62% at 100% 0%, rgba(91,143,251,0.28), transparent 70%), radial-gradient(38% 54% at 0% 100%, rgba(47,107,255,0.22), transparent 70%)",
          }}
        />

        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-ink-950">
              <Sparkle width={12} height={12} /> {t.offer.label} · {t.offer.off}
            </span>
            <h3 className="mt-4 text-[1.75rem] font-semibold leading-tight tracking-tightest sm:text-4xl">{headline}</h3>
            <p className="mt-2 text-lg text-white/70">{t.offer.offAll}</p>

            <div className="mt-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/50">{t.offer.endsIn}</p>
              <CountdownBoxes endsAt={endsAt} light className="mt-3" />
            </div>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={wa(offer.code)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 text-[15px] font-medium text-white shadow-[0_8px_24px_-8px_rgba(37,211,102,0.6)] transition-all hover:bg-[#1fbf5b] active:scale-[0.98]"
              >
                <WhatsAppIcon width={18} height={18} /> {t.offer.claimWa}
              </a>
              <a
                href={tg(offer.code)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white/10 px-6 text-[15px] font-medium text-white ring-1 ring-white/20 transition-all hover:bg-white/15 active:scale-[0.98]"
              >
                <TelegramIcon width={18} height={18} /> {t.offer.claimTg}
              </a>
            </div>
          </div>

          <div className="rounded-[22px] bg-white/[0.06] p-5 ring-1 ring-white/10 backdrop-blur-sm sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white text-ink-950">
                <Shield width={18} height={18} />
              </span>
              <div>
                <p className="text-[17px] font-semibold leading-snug">{t.offer.lockTitle}</p>
                <p className="mt-2 text-[14px] leading-relaxed text-white/65">{t.offer.lockBody}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
              {t.offer.urgency.map((u) => (
                <li key={u} className="flex items-start gap-2.5 text-[14px] text-white/85">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-500/20 text-emerald-300">
                    <Check width={11} height={11} />
                  </span>
                  {u}
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-2xl bg-white/[0.06] p-3.5 ring-1 ring-white/10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/50">{t.offer.codeLabel}</p>
              <div className="mt-1.5 flex items-center justify-between gap-3">
                <span id="offer-code" className="font-mono text-xl font-semibold tracking-wider">{offer.code}</span>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white px-3.5 text-[13px] font-medium text-ink-950 transition hover:bg-ink-100"
                >
                  {copied ? <Check width={14} height={14} /> : <Copy width={14} height={14} />}
                  {copied ? t.offer.copied : t.offer.copy}
                </button>
              </div>
              <p className="mt-2 text-[12px] text-white/50">{t.offer.codeHint}</p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Pricing() {
  const { t, lang, packages, wa, tg } = useSite();
  const { offer, price, saving } = useOffer();

  const plans = packages
    .filter((p) => p.visible)
    .sort((a, b) => a.sort_order - b.sort_order)
    .map((p) => ({
      id: p.id,
      name: localized(p, "name", lang),
      amount: p.amount ?? 0,
      price: localized(p, "price", lang) || (p.amount ? fmtETB(p.amount) : ""),
      currency: localized(p, "currency", lang),
      desc: localized(p, "description", lang),
      cta: localized(p, "cta", lang),
      features: localizedList(p, "features", lang),
      popular: p.featured,
      custom: p.amount === null || p.amount === 0,
    }));

  if (!plans.length) return null;

  return (
    <section id="pricing" className="relative scroll-mt-32 section-line bg-cream py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader
            eyebrow={offer ? `${t.offer.label} · ${t.offer.off}` : t.pricing.eyebrow}
            title={offer ? t.offer.pricingTitle : t.pricing.title}
            subtitle={
              offer
                ? fill(t.offer.pricingSubtitle, { holiday: holidayName(t, offer.holiday.id) })
                : t.pricing.subtitle
            }
          />
        </Reveal>

        <OfferStrip />

        {/* Phones: the three plans swipe sideways in a snap rail — with
            enough headroom that the featured badge never clips. From `sm` up,
            the familiar grid. */}
        <div
          className={cn(
            "no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pt-5 pb-2",
            "sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pt-0 sm:pb-0 lg:grid-cols-3 lg:items-stretch",
            offer ? "mt-6 sm:mt-8" : "mt-10 sm:mt-16",
          )}
        >
          {plans.map((plan, i) => {
            const popular = plan.popular;
            const custom = plan.custom;
            const discounted = offer && plan.amount > 0 ? price(plan.amount) : null;
            const saved = offer && plan.amount > 0 ? saving(plan.amount) : 0;
            const bonuses = offer ? (t.offer.bonuses[i] ?? []) : [];
            return (
              <Reveal
                key={plan.id}
                delay={i * 110}
                dir="scale"
                className="h-full w-[84vw] max-w-[340px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:last:odd:col-span-2 lg:last:odd:col-span-1"
              >
                <article
                  className={cn(
                    "relative flex h-full flex-col rounded-[28px] p-7 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-8",
                    popular
                      ? "bg-night text-white shadow-band ring-1 ring-night hover:-translate-y-1.5"
                      : "border border-ink-900/8 bg-white text-ink-950 shadow-soft hover:-translate-y-1.5 hover:shadow-lift",
                  )}
                >
                  <div className="absolute -top-3.5 left-7 flex gap-2">
                    {popular && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-500 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-lg shadow-accent-500/30">
                        <Sparkle width={12} height={12} /> {t.pricing.popular}
                      </span>
                    )}
                    {offer && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-950 shadow-lg shadow-amber-400/30">
                        {t.offer.off}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[15px] font-semibold uppercase tracking-[0.14em] opacity-70">{plan.name}</h3>

                  {/* Price */}
                  <div className="mt-4">
                    {discounted !== null && (
                      <p className={cn("text-[14px]", popular ? "text-white/50" : "text-ink-400")}>
                        <span className="sr-only">{t.offer.was}: </span>
                        <s className="decoration-2">{fmtETB(plan.amount)} {plan.currency}</s>
                      </p>
                    )}
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className={cn("font-semibold tracking-tightest", custom ? "text-[2rem] sm:text-[2.25rem]" : "text-[2.75rem] sm:text-5xl")}>
                        {discounted !== null ? fmtETB(discounted) : plan.price}
                      </span>
                      {plan.currency && <span className="text-lg font-medium opacity-60">{plan.currency}</span>}
                      {!custom && <span className="text-[13px] opacity-50">· {t.pricing.perProject}</span>}
                    </div>
                    {saved > 0 && (
                      <span className={cn("mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold", popular ? "bg-emerald-400/15 text-emerald-300" : "bg-emerald-50 text-emerald-700")}>
                        <Sparkle width={11} height={11} /> {t.offer.save} {fmtETB(saved)} {plan.currency}
                      </span>
                    )}
                    {custom && offer && (
                      <span className={cn("mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-semibold", "bg-emerald-50 text-emerald-700")}>
                        <Sparkle width={11} height={11} /> {t.offer.off}
                      </span>
                    )}
                  </div>

                  <p className={cn("mt-3 text-[15px] leading-relaxed", popular ? "text-white/60" : "text-ink-500")}>{plan.desc}</p>

                  <Button
                    href={custom ? tg(offer?.code) : wa(offer?.code)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant={popular ? "white" : "primary"}
                    size="lg"
                    arrow
                    className="mt-7 w-full"
                  >
                    {offer ? t.offer.claim : plan.cta}
                  </Button>

                  <ul className="mt-8 space-y-3 border-t pt-7" style={{ borderColor: popular ? "rgba(255,255,255,0.1)" : "rgba(10,10,11,0.08)" }}>
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-[15px]">
                        <span className={cn("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full", popular ? "bg-white/10 text-white" : "bg-emerald-50 text-emerald-600")}>
                          <Check width={12} height={12} />
                        </span>
                        <span className={popular ? "text-white/85" : "text-ink-700"}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {bonuses.length > 0 && (
                    <div className={cn("mt-6 rounded-2xl p-4 ring-1", popular ? "bg-amber-400/10 ring-amber-300/20" : "bg-amber-50 ring-amber-200/60")}>
                      <p className={cn("flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em]", popular ? "text-amber-300" : "text-amber-700")}>
                        <Gift width={13} height={13} /> {t.offer.bonusLabel}
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {bonuses.map((b) => (
                          <li key={b} className={cn("flex items-start gap-2.5 text-[14px] leading-snug", popular ? "text-white/85" : "text-ink-700")}>
                            <span className={cn("mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full", popular ? "bg-amber-300 text-ink-950" : "bg-amber-400 text-white")}>
                              <Check width={10} height={10} />
                            </span>
                            {b}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-ink-400 sm:hidden">
          <ArrowRight width={13} height={13} />
          {lang === "am" ? "ሁሉንም እቅዶች ለማየት ወደ ጎን ያንሸራትቱ" : "Swipe to see all three plans"}
        </p>

        <Reveal delay={300}>
          <p className="mx-auto mt-8 max-w-2xl text-center text-[13px] leading-relaxed text-ink-400">{t.pricing.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
