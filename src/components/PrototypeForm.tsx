import { useMemo, useState, type FormEvent } from "react";
import { useOffer } from "../context/OfferContext";
import { useSite } from "../lib/useSite";
import { useParallax } from "../lib/parallax";
import { fill } from "../lib/links";
import { functionsUrl } from "../lib/env";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { ArrowRight, Check, TelegramIcon, WhatsAppIcon, Sparkle, Clock, Shield } from "./Icons";
import { cn } from "../utils/cn";

const inputCls =
  "h-12 w-full rounded-2xl border border-ink-200 bg-white px-4 text-[15px] text-ink-900 placeholder:text-ink-400 transition-all duration-300 hover:border-ink-300 focus:border-ink-950 focus:ring-4 focus:ring-ink-950/8 focus:outline-none";

type SubmitStatus = "idle" | "sending" | "sent" | "error";

const perkIcons = [Sparkle, Clock, Shield];

export function PrototypeForm() {
  const { t, lang, waWith, tgWith } = useSite();
  const glowRef = useParallax<HTMLDivElement>(20);
  const { offer } = useOffer();
  const f = t.form;

  const [businessName, setBusinessName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [type, setType] = useState("");
  const [city, setCity] = useState("");
  const [hasSite, setHasSite] = useState(0);
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const message = useMemo(() => {
    const lines = [
      f.msgIntro,
      "",
      `${f.msgName}: ${businessName.trim() || f.msgNone}`,
      `${f.msgSender}: ${senderName.trim() || f.msgNone}`,
      `${f.msgPhone}: ${phone.trim() || f.msgNone}`,
      `${f.msgEmail}: ${email.trim() || f.msgNone}`,
      `${f.msgType}: ${type || f.msgNone}`,
      `${f.msgCity}: ${city.trim() || f.msgNone}`,
      `${f.msgSite}: ${f.hasSiteOptions[hasSite]}`,
    ];
    if (notes.trim()) lines.push(`${f.msgNotes}: ${notes.trim()}`);
    if (offer) lines.push(fill(t.share.offerCode, { code: offer.code }));
    return lines.join("\n");
  }, [businessName, senderName, phone, email, type, city, hasSite, notes, f, offer, t.share.offerCode]);


  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot) return;
    if (status === "sending") return;

    const contactMethod = phone.trim() ? "phone" : "email";
    const contactValue = phone.trim() || email.trim();
    if (!contactValue) return;

    setStatus("sending");
    try {
      const response = await fetch(functionsUrl("studio-submit"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "inquiry",
          name: senderName.trim(),
          business: businessName.trim(),
          business_type: type,
          existing_site: hasSite === 0 ? "none" : "needs_update",
          contact_method: contactMethod,
          contact_value: contactValue,
          city: city.trim(),
          message: notes.trim(),
          lang,
          offer_code: offer?.code ?? "",
          consent: true,
          website: honeypot,
        }),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setStatus("idle");
    setNotes("");
  }

  return (
    <section id="prototype" className="section-line scroll-mt-32 bg-cream py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <Reveal dir="left">
              <SectionHeader align="left" eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
            </Reveal>
            <Reveal dir="left" delay={120}>
              <ul className="mt-8 space-y-3">
                {f.perks.map((perk, i) => {
                  const Icon = perkIcons[i % perkIcons.length];
                  return (
                    <li key={perk} className="flex items-center gap-3 text-[15px] text-ink-700">
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-950 text-white">
                        <Icon width={15} height={15} />
                      </span>
                      {perk}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </div>

          <Reveal dir="scale" delay={100}>
            {status === "sent" ? (
              <div className="relative overflow-hidden rounded-[28px] border border-emerald-200 bg-emerald-50/60 p-8 shadow-lift sm:p-10" role="status" aria-live="polite">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-emerald-600 text-white">
                  <Check width={22} height={22} />
                </span>
                <h3 className="mt-6 text-[24px] font-semibold tracking-tight text-ink-950">{f.successTitle}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{f.successBody}</p>
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={waWith(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 text-[14px] font-medium text-white transition hover:bg-[#1fbf5b]"
                  >
                    <WhatsAppIcon width={17} height={17} /> {f.sendWa}
                  </a>
                  <button
                    type="button"
                    onClick={reset}
                    className="inline-flex h-11 items-center justify-center rounded-full border border-ink-200 bg-white px-5 text-[14px] font-medium text-ink-700 transition hover:border-ink-400"
                  >
                    {f.eyebrow}
                  </button>
                </div>
              </div>
            ) : (
              <form
                className="relative rounded-[28px] border border-ink-900/8 bg-paper p-5 shadow-lift sm:p-8"
                onSubmit={handleSubmit}
              >
                <div
                  ref={glowRef}
                  className="pointer-events-none absolute inset-0"
                  aria-hidden
                  style={{ background: "radial-gradient(36% 46% at 100% 0%, rgba(251,220,190,0.8), transparent 70%)" }}
                />
                <p className="relative mb-4 text-[12px] leading-relaxed text-ink-400">{f.requiredHint}</p>

                <div className="relative grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{f.name}</span>
                    <input
                      required
                      name="business"
                      className={inputCls}
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder={f.namePh}
                      autoComplete="organization"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{f.senderName}</span>
                    <input
                      required
                      name="sender_name"
                      className={inputCls}
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder={f.senderNamePh}
                      autoComplete="name"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{f.phone}</span>
                    <input
                      required
                      type="tel"
                      inputMode="tel"
                      name="phone"
                      className={inputCls}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={f.phonePh}
                      autoComplete="tel"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{f.email}</span>
                    <input
                      type="email"
                      name="email"
                      className={inputCls}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={f.emailPh}
                      autoComplete="email"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{f.type}</span>
                    <span className="relative block">
                      <select
                        name="business_type"
                        className={cn(inputCls, "appearance-none pr-10", !type && "text-ink-400")}
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                      >
                        <option value="">{f.typePh}</option>
                        {f.types.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                      <svg className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-ink-400" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{f.city}</span>
                    <input
                      name="city"
                      className={inputCls}
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder={f.cityPh}
                      autoComplete="address-level2"
                    />
                  </label>
                  <fieldset className="sm:col-span-2">
                    <legend className="mb-1.5 block text-[13px] font-medium text-ink-700">{f.hasSite}</legend>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {f.hasSiteOptions.map((o, i) => (
                        <button
                          type="button"
                          key={o}
                          onClick={() => setHasSite(i)}
                          aria-pressed={hasSite === i}
                          className={cn(
                            "flex h-12 items-center justify-center gap-2 rounded-2xl border px-3 text-[14px] font-medium transition-all duration-300",
                            hasSite === i ? "border-ink-950 bg-ink-950 text-white" : "border-ink-200 bg-white text-ink-700 hover:border-ink-400",
                          )}
                        >
                          {hasSite === i && <Check width={14} height={14} />}
                          <span className="truncate">{o}</span>
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{f.notes}</span>
                    <textarea
                      name="notes"
                      rows={3}
                      className={cn(inputCls, "h-auto min-h-[92px] resize-y py-3 leading-relaxed")}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={f.notesPh}
                    />
                  </label>
                </div>

                {/* Honeypot: real people never fill this in. */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                <label className="relative mt-4 flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-500">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-ink-300 text-ink-950 focus:ring-ink-950"
                  />
                  <span>{f.consent}</span>
                </label>

                <div className="relative mt-5 space-y-2.5">
                  <button
                    type="submit"
                    disabled={status === "sending" || !consent}
                    className={cn(
                      "inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-ink-950 px-6 text-[15px] font-medium text-white shadow-soft transition-all duration-300 hover:bg-ink-800 active:scale-[0.98]",
                      (status === "sending" || !consent) && "cursor-not-allowed opacity-60 hover:bg-ink-950",
                    )}
                  >
                    {status === "sending" ? f.sending : f.send}
                    <ArrowRight width={16} height={16} />
                  </button>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <a
                      href={tgWith(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 text-[13px] font-medium text-ink-700 transition-all duration-300 hover:border-ink-400 hover:bg-ink-50 active:scale-[0.98]"
                    >
                      <TelegramIcon width={15} height={15} className="text-[#2aabee]" />
                      <span className="truncate">{f.sendTg}</span>
                    </a>
                    <a
                      href={waWith(message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 text-[13px] font-medium text-ink-700 transition-all duration-300 hover:border-ink-400 hover:bg-ink-50 active:scale-[0.98]"
                    >
                      <WhatsAppIcon width={15} height={15} className="text-[#25d366]" />
                      <span className="truncate">{f.sendWa}</span>
                    </a>
                  </div>

                  {status === "error" && (
                    <div role="alert" className="relative rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] leading-relaxed text-rose-800">
                      <p className="font-semibold">{f.errorTitle}</p>
                      <p className="mt-0.5">{f.errorBody}</p>
                    </div>
                  )}

                  <p className="relative mt-1.5 text-center text-[12px] leading-relaxed text-ink-400">{f.privacy}</p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
