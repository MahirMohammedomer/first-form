import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useLang } from "../context/LanguageContext";
import { useOffer } from "../context/OfferContext";
import { CONTACT } from "../i18n";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { ArrowRight, Check, TelegramIcon, WhatsAppIcon, Sparkle, Clock, Shield } from "./Icons";
import { cn } from "../utils/cn";

const inputCls =
  "h-12 w-full rounded-2xl border border-ink-200 bg-white px-4 text-[15px] text-ink-900 placeholder:text-ink-400 transition-all duration-300 hover:border-ink-300 focus:border-ink-950 focus:ring-4 focus:ring-ink-950/8 focus:outline-none";

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
const SUPABASE_URL = env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = env.VITE_SUPABASE_ANON_KEY;

type Channel = "form" | "whatsapp" | "telegram";
type SubmitStatus = "idle" | "sending" | "success" | "fallback";

export function PrototypeForm() {
  const { t, lang } = useLang();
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
  const [channel, setChannel] = useState<Channel>("form");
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
    if (offer) lines.push(lang === "am" ? `የቅናሽ ኮድ፡ ${offer.code}` : `Offer code: ${offer.code}`);
    return lines.join("\n");
  }, [businessName, senderName, phone, email, type, city, hasSite, notes, f, offer, lang]);

  const encoded = encodeURIComponent(message);
  const waHref = `${CONTACT.whatsapp}?text=${encoded}`;
  const tgHref = `${CONTACT.telegram}?text=${encoded}`;
  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(f.mailSubject)}&body=${encoded}`;

  useEffect(() => {
    setStatus("idle");
  }, [channel, businessName, senderName, phone, email, type, city, hasSite, notes]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (channel === "whatsapp") {
      window.open(waHref, "_blank", "noopener,noreferrer");
      return;
    }
    if (channel === "telegram") {
      window.open(tgHref, "_blank", "noopener,noreferrer");
      return;
    }

    setStatus("sending");
    const payload = {
      name: senderName.trim() || f.msgNone,
      business: businessName.trim() || f.msgNone,
      business_type: type || f.msgNone,
      city: city.trim() || f.msgNone,
      message,
    };

    try {
      if (SUPABASE_URL && SUPABASE_ANON_KEY) {
        const res = await fetch(`${SUPABASE_URL.replace(/\/$/, "")}/rest/v1/inquiries`, {
          method: "POST",
          headers: {
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
            "Content-Type": "application/json",
            Accept: "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`Submission failed with status ${res.status}`);
        setStatus("success");
        return;
      }
      setStatus("fallback");
      window.location.href = mailtoHref;
    } catch {
      setStatus("fallback");
      window.location.href = mailtoHref;
    }
  }

  const perks = [
    { icon: Sparkle, en: "Free custom prototype", am: "ነጻ ብጁ ናሙና" },
    { icon: Clock, en: "Reply within 24–48h", am: "በ24–48 ሰዓት ውስጥ መልስ" },
    { icon: Shield, en: "No obligation", am: "ምንም ግዴታ የለም" },
  ];

  const cardCls = (active: boolean) =>
    cn(
      "relative flex h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border px-3 text-[14px] font-medium transition-all duration-300",
      active
        ? "border-ink-950 bg-ink-950 text-white shadow-soft"
        : "border-ink-200 bg-white text-ink-700 hover:border-ink-400",
    );

  return (
    <section id="prototype" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <Reveal dir="left">
              <SectionHeader align="left" eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
            </Reveal>
            <Reveal dir="left" delay={120}>
              <ul className="mt-8 space-y-3">
                {perks.map((p) => (
                  <li key={p.en} className="flex items-center gap-3 text-[15px] text-ink-700">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-ink-950 text-white">
                      <p.icon width={15} height={15} />
                    </span>
                    {lang === "am" ? p.am : p.en}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal dir="scale" delay={100}>
            <form
              className="relative rounded-[28px] border border-ink-900/8 bg-white p-5 shadow-lift sm:p-8"
              onSubmit={handleSubmit}
            >
              <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-accent-100/60 blur-3xl" aria-hidden />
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
                  <div className="grid grid-cols-2 gap-2">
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

                <fieldset className="sm:col-span-2">
                  <legend className="mb-1.5 block text-[13px] font-medium text-ink-700">{f.channelLabel}</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <label data-channel="form" className={cn(cardCls(channel === "form"), "h-13 justify-start px-4 sm:col-span-2")}>
                      <input
                        type="radio"
                        name="submit-channel"
                        value="form"
                        checked={channel === "form"}
                        onChange={() => setChannel("form")}
                        className="sr-only"
                      />
                      <Sparkle width={16} height={16} />
                      <span>{f.channelForm}</span>
                      <span
                        className={cn(
                          "ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide",
                          channel === "form" ? "bg-white/15 text-white/90" : "bg-ink-100 text-ink-500",
                        )}
                      >
                        {f.defaultBadge}
                      </span>
                    </label>
                    <label data-channel="whatsapp" className={cardCls(channel === "whatsapp")}>
                      <input
                        type="radio"
                        name="submit-channel"
                        value="whatsapp"
                        checked={channel === "whatsapp"}
                        onChange={() => setChannel("whatsapp")}
                        className="sr-only"
                      />
                      <WhatsAppIcon width={16} height={16} />
                      <span>{f.channelWa}</span>
                    </label>
                    <label data-channel="telegram" className={cardCls(channel === "telegram")}>
                      <input
                        type="radio"
                        name="submit-channel"
                        value="telegram"
                        checked={channel === "telegram"}
                        onChange={() => setChannel("telegram")}
                        className="sr-only"
                      />
                      <TelegramIcon width={16} height={16} />
                      <span>{f.channelTg}</span>
                    </label>
                  </div>
                </fieldset>
              </div>

              <div className="relative mt-6">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={cn(
                    "inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full px-6 text-[15px] font-medium text-white shadow-soft transition-all duration-300 hover:brightness-95 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70",
                    channel === "form" ? "bg-ink-950" : channel === "whatsapp" ? "bg-[#25d366]" : "bg-[#2aabee]",
                  )}
                >
                  {status === "sending"
                    ? f.sending
                    : channel === "form"
                      ? f.sendForm
                      : channel === "whatsapp"
                        ? f.sendWa
                        : f.sendTg}
                  <ArrowRight width={16} height={16} />
                </button>
                {status !== "idle" && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={cn(
                      "relative mt-3 text-center text-[13px] leading-relaxed",
                      status === "success" ? "text-emerald-700" : "text-ink-600",
                    )}
                  >
                    {status === "sending" ? f.sending : status === "success" ? f.success : f.fallback}
                  </p>
                )}
                <p className="relative mt-4 text-center text-[12px] leading-relaxed text-ink-400">{f.privacy}</p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
