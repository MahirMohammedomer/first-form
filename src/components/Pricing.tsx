import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import { useOffer } from "../context/OfferContext";
import { fmtETB, tgLink, waLink } from "../i18n";
import { Reveal } from "./Reveal";
import { Button, SectionHeader } from "./ui";
import { Check, Sparkle, Gift, Copy, WhatsAppIcon, TelegramIcon, Shield } from "./Icons";
import { CountdownBoxes } from "./Countdown";
import { Badge } from "./shadcn/badge";
import { BorderBeam } from "./magic/border-beam";
import { cn } from "../utils/cn";

function OfferStrip() {
  const { t, lang } = useLang();
  const { offer, remaining } = useOffer();
  const [copied, setCopied] = useState(false);
  if (!offer) return null;
  const h = offer.holiday;
  const headline = offer.phase === "pre" ? t.offer.preTitle(h.name[lang]) : h.greeting[lang];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(offer.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — the code is still visible */
    }
  };

  return (
    <Reveal dir="scale" className="mt-10 sm:mt-12">
      <div className="relative overflow-hidden rounded-2xl bg-forest-900 p-6 text-paper shadow-lift sm:p-8 lg:p-10">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="wash-forest absolute inset-0" />
        </div>

        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <Badge variant="ochre" className="border-transparent bg-ochre-400 text-ink-950">
              <Sparkle width={11} height={11} /> {t.offer.label} · {t.offer.off}
            </Badge>
            <h3 className="display-xl mt-4 text-[1.9rem] sm:text-[2.5rem]">{headline}</h3>
            <p className="mt-2 text-[16px] text-paper/65">{t.offer.offAll}</p>

            <div className="mt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-paper/45">{t.offer.endsIn}</p>
              <CountdownBoxes ms={remaining} light className="mt-3" />
            </div>

            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={waLink(lang, offer.code)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 text-[14.5px] font-medium text-white transition-all hover:bg-[#1fbf5b] active:scale-[0.985]"
              >
                <WhatsAppIcon width={17} height={17} /> {t.offer.claimWa}
              </a>
              <a
                href={tgLink(lang, offer.code)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-[14.5px] font-medium text-paper transition-all hover:bg-white/10 active:scale-[0.985]"
              >
                <TelegramIcon width={17} height={17} /> {t.offer.claimTg}
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.05] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-paper text-ink-950">
                <Shield width={18} height={18} />
              </span>
              <div>
                <p className="text-[16px] font-medium leading-snug">{t.offer.lockTitle}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed text-paper/60">{t.offer.lockBody}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5">
              {t.offer.urgency.map((u) => (
                <li key={u} className="flex items-start gap-2.5 text-[13.5px] text-paper/85">
                  <span className="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-forest-600/40 text-forest-100">
                    <Check width={10} height={10} />
                  </span>
                  {u}
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-lg border border-white/10 bg-white/[0.05] p-3.5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-paper/45">{t.offer.codeLabel}</p>
              <div className="mt-1.5 flex items-center justify-between gap-3">
                <span className="font-mono text-lg font-semibold tracking-[0.12em]">{offer.code}</span>
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-paper px-3 text-[12px] font-medium text-ink-950 transition hover:bg-white"
                >
                  {copied ? <Check width={13} height={13} /> : <Copy width={13} height={13} />}
                  {copied ? "✓" : "Copy"}
                </button>
              </div>
              <p className="mt-2 text-[11.5px] text-paper/45">{t.offer.codeHint}</p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

export function Pricing() {
  const { t, lang } = useLang();
  const { offer, price, saving } = useOffer();
  const h = offer?.holiday;

  return (
    <section id="pricing" className="relative scroll-mt-24 overflow-hidden border-y border-ink-950/10 bg-paper-2/50 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="paper-dots absolute inset-0 opacity-40" />
      </div>

      <div className="container-x relative">
        <Reveal>
          <SectionHeader
            align="center"
            eyebrow={offer ? `${t.offer.label} · ${t.offer.off}` : t.pricing.eyebrow}
            title={offer ? t.offer.pricingTitle : t.pricing.title}
            subtitle={offer && h ? t.offer.pricingSubtitle(h.name[lang]) : t.pricing.subtitle}
          />
        </Reveal>

        <OfferStrip />

        <div className={cn("grid gap-4 lg:grid-cols-3 lg:items-stretch", offer ? "mt-8" : "mt-12")}>
          {t.pricing.plans.map((plan, i) => {
            const popular = i === 0;
            const custom = i === 2;
            const discounted = offer && plan.amount > 0 ? price(plan.amount) : null;
            const saved = offer && plan.amount > 0 ? saving(plan.amount) : 0;
            const bonuses = offer ? t.offer.bonuses[i] : [];
            return (
              <Reveal key={plan.name} delay={i * 100} dir="scale" className="h-full">
                <article
                  className={cn(
                    "relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] sm:p-7",
                    popular
                      ? "bg-forest-900 text-paper shadow-lift ring-1 ring-forest-800 lg:-my-2"
                      : "border border-ink-950/10 bg-card text-ink-950 hover:-translate-y-1 hover:shadow-lift",
                  )}
                >
                  {popular && <BorderBeam size={280} duration={11} />}

                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.18em] opacity-60">{plan.name}</h3>
                    <div className="flex gap-1.5">
                      {popular && (
                        <Badge variant="clay" className="border-transparent bg-clay-500 text-white">
                          {t.pricing.popular}
                        </Badge>
                      )}
                      {offer && (
                        <Badge variant="ochre" className="border-transparent bg-ochre-400 text-ink-950">
                          {t.offer.off}
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    {discounted !== null && (
                      <p className={cn("text-[13px]", popular ? "text-paper/45" : "text-ink-400")}>
                        <span className="sr-only">{t.offer.was}: </span>
                        <s className="decoration-2">{fmtETB(plan.amount)} {plan.currency}</s>
                      </p>
                    )}
                    <div className="flex flex-wrap items-baseline gap-x-2">
                      <span className={cn("display-xl", custom ? "text-[2rem] sm:text-[2.25rem]" : "text-[2.75rem] sm:text-[3.1rem]")}>
                        {discounted !== null ? fmtETB(discounted) : plan.price}
                      </span>
                      <span className={cn("text-[12.5px] font-medium", popular ? "text-paper/50" : "text-ink-400")}>
                        {plan.currency}
                        {!custom && ` · ${t.pricing.perProject}`}
                      </span>
                    </div>
                    {saved > 0 && (
                      <span
                        className={cn(
                          "mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold",
                          popular ? "bg-forest-600/40 text-forest-100" : "bg-forest-100 text-forest-700",
                        )}
                      >
                        <Sparkle width={10} height={10} /> {t.offer.save} {fmtETB(saved)} {plan.currency}
                      </span>
                    )}
                  </div>

                  <p className={cn("mt-3 text-pretty text-[14px] leading-relaxed", popular ? "text-paper/60" : "text-ink-500")}>
                    {plan.desc}
                  </p>

                  <Button
                    href={custom ? tgLink(lang, offer?.code) : waLink(lang, offer?.code)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant={popular ? "white" : "outline"}
                    size="lg"
                    arrow
                    className="mt-6 w-full"
                  >
                    {offer ? t.offer.claim : plan.cta}
                  </Button>

                  <ul
                    className="mt-7 space-y-2.5 border-t pt-6"
                    style={{ borderColor: popular ? "rgb(255 255 255 / 0.1)" : "rgb(20 17 14 / 0.1)" }}
                  >
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[14px]">
                        <span
                          className={cn(
                            "mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full",
                            popular ? "bg-white/10 text-paper" : "bg-forest-100 text-forest-700",
                          )}
                        >
                          <Check width={11} height={11} />
                        </span>
                        <span className={popular ? "text-paper/85" : "text-ink-700"}>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {bonuses.length > 0 && (
                    <div
                      className={cn(
                        "mt-6 rounded-xl border p-4",
                        popular ? "border-ochre-400/25 bg-ochre-400/10" : "border-ochre-600/25 bg-ochre-100/50",
                      )}
                    >
                      <p
                        className={cn(
                          "flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.16em]",
                          popular ? "text-ochre-400" : "text-ochre-600",
                        )}
                      >
                        <Gift width={12} height={12} /> {t.offer.bonusLabel}
                      </p>
                      <ul className="mt-2.5 space-y-2">
                        {bonuses.map((b) => (
                          <li
                            key={b}
                            className={cn("flex items-start gap-2 text-[13px] leading-snug", popular ? "text-paper/85" : "text-ink-700")}
                          >
                            <span
                              className={cn(
                                "mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full",
                                popular ? "bg-ochre-400 text-ink-950" : "bg-ochre-500 text-ink-950",
                              )}
                            >
                              <Check width={9} height={9} />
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

        <Reveal delay={260}>
          <p className="mx-auto mt-9 max-w-2xl text-center text-[12.5px] leading-relaxed text-ink-400">{t.pricing.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
