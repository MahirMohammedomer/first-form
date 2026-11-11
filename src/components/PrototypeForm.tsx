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

const SUPABASE_BASE = (import.meta.env.VITE_SUPABASE_URL || "").replace(/\/$/, "");

const STUDIO_SUBMIT_URL =
  import.meta.env.VITE_STUDIO_SUBMIT_URL ||
  (SUPABASE_BASE
    ? `${SUPABASE_BASE}/functions/v1/studio-submit`
    : "https://skfyemnimbghfmtmkxwe.supabase.co/functions/v1/studio-submit");

type SubmitStatus = "idle" | "pending" | "ok" | "error";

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
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [error, setError] = useState<string | null>(null);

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

  useEffect(() => {
    setStatus("idle");
    setError(null);
  }, [businessName, senderName, phone, email, type, city, hasSite, notes, consent]);

  const existingSiteMap = ["none", "needs_update"];

  /** The edge function accepts phone/email/whatsapp/telegram; pick what the visitor actually gave us. */
  function contactChannel(): { method: string; value: string } | null {
    const digits = phone.replace(/\D/g, "");
    if (digits.length >= 7) return { method: "phone", value: phone.trim() };
    const mail = email.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail)) return { method: "email", value: mail };
    return null;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!consent) {
      setError(f.privacy);
      return;
    }
    const channel = contactChannel();
    if (!channel) {
      setError(f.contactRequired);
      return;
    }
    setStatus("pending");
    setError(null);

    try {
      const response = await fetch(STUDIO_SUBMIT_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "inquiry",
          name: senderName.trim(),
          business: businessName.trim(),
          consent: "on",
          contact_method: channel.method,
          contact_value: channel.value,
          city: city.trim(),
          business_type: type,
          existing_site: existingSiteMap[hasSite] ?? "none",
          package_slug: null,
          message,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "Submission failed");
      }

      setStatus("ok");
      // Reset form
      setBusinessName("");
      setSenderName("");
      setPhone("");
      setEmail("");
      setType("");
      setCity("");
      setHasSite(0);
      setNotes("");
      setConsent(false);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    }
  }

  const perks = [
    { icon: Sparkle, en: "Free custom prototype", am: "ነጻ ብጁ ናሙና" },
    { icon: Clock, en: "Reply within 24–48h", am: "በ24–48 ሰዓት ውስጥ መልስ" },
    { icon: Shield, en: "No obligation", am: "ምንም ግዴታ የለም" },
  ];

  const statusMsg =
    status === "ok"
      ? lang === "am"
        ? "ጥያቄዎ ተላክቷል። ደስታ እንደምንቀርጥን።"
        : "Your request has been sent. We'll be in touch soon."
      : status === "error"
        ? error || "Something went wrong"
        : null;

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

              {statusMsg && (
                <p
                  className={`mb-4 text-center text-[13px] leading-relaxed rounded-lg p-3 ${
                    status === "ok"
                      ? "bg-green-50 text-green-700 border border-green-100"
                      : "bg-ink-50 text-ink-700 border border-ink-100"
                  }`}
                >
                  {statusMsg}
                </p>
              )}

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
                    disabled={status === "pending"}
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
                    disabled={status === "pending"}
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
                    disabled={status === "pending"}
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
                    disabled={status === "pending"}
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
                      disabled={status === "pending"}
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
                    disabled={status === "pending"}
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
                        disabled={status === "pending"}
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
                    disabled={status === "pending"}
                  />
                </label>
                <label className="block sm:col-span-2 flex items-start gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    disabled={status === "pending"}
                    className="mt-1 rounded border-ink-300 text-ink-950 focus:ring-ink-950"
                  />
                  <span className="text-[13px] leading-relaxed text-ink-700">
                    {f.consent}
                  </span>
                </label>
              </div>

              <div className="relative mt-6 space-y-2.5">
                <button
                  type="submit"
                  disabled={status === "pending"}
                  className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-ink-950 px-6 text-[15px] font-medium text-white shadow-soft transition-all duration-300 hover:bg-ink-800 active:scale-[0.98] opacity-70 cursor-not-allowed"
                >
                  {status === "pending" ? "Sending…" : f.send}
                  <ArrowRight width={16} height={16} />
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={tgHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 text-[13px] font-medium text-ink-700 transition-all duration-300 hover:border-ink-400 hover:bg-ink-50 active:scale-[0.98]"
                  >
                    <TelegramIcon width={15} height={15} className="text-[#2aabee]" />
                    <span className="truncate">{f.sendTg}</span>
                  </a>
                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-ink-200 bg-white px-3 text-[13px] font-medium text-ink-700 transition-all duration-300 hover:border-ink-400 hover:bg-ink-50 active:scale-[0.98]"
                  >
                    <WhatsAppIcon width={15} height={15} className="text-[#25d366]" />
                    <span className="truncate">{f.sendWa}</span>
                  </a>
                </div>

                {status === "pending" && (
                  <p role="status" aria-live="polite" className="relative text-center text-[13px] leading-relaxed text-ink-600">
                    {f.formPending}
                  </p>
                )}
                {!status && (
                  <p className="relative mt-1.5 text-center text-[12px] leading-relaxed text-ink-400">{f.privacy}</p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
