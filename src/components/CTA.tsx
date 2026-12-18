import { useSite } from "../lib/useSite";
import { Reveal } from "./Reveal";
import { DropletHalo } from "./Droplet";
import { PhoneIcon, Sparkle, TelegramIcon, WhatsAppIcon, Check } from "./Icons";

/**
 * The closing band — the Freefall "Your Mac, by voice. Free." moment,
 * pointed at a WhatsApp chat instead of a download. A dusk sky, the droplet
 * emblem, one headline, then three ways to reach us.
 */
export function CTA() {
  const { t, contact, wa, tg, tel } = useSite();

  return (
    <section id="contact" className="scroll-mt-32 bg-cream px-3 pb-6 sm:px-6 sm:pb-10">
      <Reveal dir="scale">
        <div className="sky-dusk relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/25 px-6 py-16 text-center shadow-band sm:rounded-[2.5rem] sm:px-12 sm:py-24">
          {/* extra scrim so white type stays honest on the bright horizon */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(90% 65% at 50% 38%, rgba(19,10,30,0.42), rgba(19,10,30,0.08) 70%, transparent 100%)" }}
          />

          <div className="relative flex flex-col items-center">
            <DropletHalo icon={<Check width={26} height={26} className="text-emerald-400" />} />

            <p className="mt-6 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-accent-200">
              <Sparkle width={12} height={12} />
              {t.cta.eyebrow}
            </p>
            <h2 className="mt-4 max-w-3xl text-balance text-[2.5rem] leading-[1.02] font-semibold tracking-tightest text-white drop-shadow-[0_2px_18px_rgb(19_10_30/0.35)] sm:text-6xl lg:text-[4.5rem]">
              {t.cta.title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-balance text-[16px] leading-snug font-medium text-white/85 sm:text-xl">
              {t.cta.subtitle}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={wa()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-white px-7 text-base font-semibold text-ink-950 shadow-lift transition-all duration-300 hover:bg-ink-100 active:scale-[0.98] sm:w-auto"
              >
                <WhatsAppIcon width={19} height={19} className="text-[#1fbf5b]" />
                {t.cta.whatsapp}
              </a>
              <a
                href={tg()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full border border-white/35 bg-white/12 px-7 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/55 hover:bg-white/18 active:scale-[0.98] sm:w-auto"
              >
                <TelegramIcon width={18} height={18} className="text-[#7ed0ff]" />
                {t.cta.telegram}
              </a>
              <a
                href={tel}
                className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full border border-white/35 bg-white/12 px-7 text-base font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/55 hover:bg-white/18 active:scale-[0.98] sm:w-auto"
              >
                <PhoneIcon width={17} height={17} />
                {contact.phoneDisplay}
              </a>
            </div>
            <p className="mt-6 text-[12.5px] font-medium text-white/65">{t.cta.micro}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
