import { useMemo, useState } from "react";
import { useLang } from "../context/LanguageContext";
import { useOffer } from "../context/OfferContext";
import { CONTACT } from "../i18n";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { Check, TelegramIcon, WhatsAppIcon, Sparkle, Clock, Shield } from "./Icons";
import { Input, Select } from "./shadcn/input";
import { Label } from "./shadcn/label";
import { cn } from "../utils/cn";

export function PrototypeForm() {
  const { t, lang } = useLang();
  const { offer } = useOffer();
  const f = t.form;
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [city, setCity] = useState("");
  const [hasSite, setHasSite] = useState(0);

  const message = useMemo(() => {
    const lines = [
      f.msgIntro,
      "",
      `${f.msgName}: ${name.trim() || f.msgNone}`,
      `${f.msgType}: ${type || f.msgNone}`,
      `${f.msgCity}: ${city.trim() || f.msgNone}`,
      `${f.msgSite}: ${f.hasSiteOptions[hasSite]}`,
    ];
    if (offer) lines.push(lang === "am" ? `የቅናሽ ኮድ፡ ${offer.code}` : `Offer code: ${offer.code}`);
    return lines.join("\n");
  }, [name, type, city, hasSite, f, offer, lang]);

  const encoded = encodeURIComponent(message);
  const waHref = `${CONTACT.whatsapp}?text=${encoded}`;
  const tgHref = `${CONTACT.telegram}?text=${encoded}`;

  const perks = [
    { icon: Sparkle, en: "Free custom prototype", am: "ነጻ ብጁ ናሙና" },
    { icon: Clock, en: "Reply within 24–48h", am: "በ24–48 ሰዓት ውስጥ መልስ" },
    { icon: Shield, en: "No obligation", am: "ምንም ግዴታ የለም" },
  ];

  return (
    <section id="prototype" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <SectionHeader eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
            </Reveal>
            <Reveal delay={110}>
              <ul className="mt-8 space-y-3">
                {perks.map((p) => (
                  <li key={p.en} className="flex items-center gap-3 text-[14.5px] text-ink-700">
                    <span className="grid h-8 w-8 place-items-center rounded-full border border-ink-950/10 bg-paper-2 text-ink-900">
                      <p.icon width={14} height={14} />
                    </span>
                    {lang === "am" ? p.am : p.en}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal dir="scale" delay={90}>
            <form
              className="relative overflow-hidden rounded-2xl border border-ink-950/10 bg-card p-5 shadow-lift sm:p-7"
              onSubmit={(e) => {
                e.preventDefault();
                window.open(waHref, "_blank", "noopener,noreferrer");
              }}
            >
              <div className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgb(247_226_217/0.8),transparent_70%)]" aria-hidden />

              <div className="relative grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Label htmlFor="pf-name">{f.name}</Label>
                  <Input
                    id="pf-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={f.namePh}
                    autoComplete="organization"
                  />
                </div>
                <div>
                  <Label htmlFor="pf-type">{f.type}</Label>
                  <Select
                    id="pf-type"
                    className={cn(!type && "text-ink-400")}
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                  >
                    <option value="">{f.typePh}</option>
                    {f.types.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <Label htmlFor="pf-city">{f.city}</Label>
                  <Input
                    id="pf-city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder={f.cityPh}
                    autoComplete="address-level2"
                  />
                </div>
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
                          "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 text-[13.5px] font-medium transition-all duration-300",
                          hasSite === i
                            ? "border-forest-800 bg-forest-800 text-paper"
                            : "border-ink-950/15 bg-white text-ink-700 hover:border-ink-950/30",
                        )}
                      >
                        {hasSite === i && <Check width={13} height={13} />}
                        <span className="truncate">{o}</span>
                      </button>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div className="relative mt-5 grid gap-2.5 sm:grid-cols-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[3.25rem] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#25d366] px-5 text-[14.5px] font-medium text-white transition-all duration-300 hover:bg-[#1fbf5b] active:scale-[0.985]"
                >
                  <WhatsAppIcon width={17} height={17} /> {f.sendWa}
                </a>
                <a
                  href={tgHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[3.25rem] cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#2aabee] px-5 text-[14.5px] font-medium text-white transition-all duration-300 hover:bg-[#1d9bdc] active:scale-[0.985]"
                >
                  <TelegramIcon width={17} height={17} /> {f.sendTg}
                </a>
              </div>
              <p className="relative mt-4 text-center text-[11.5px] leading-relaxed text-ink-400">{f.privacy}</p>
              <button type="submit" className="sr-only">
                {f.sendWa}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
