import { useLang } from "../context/LanguageContext";
import { CONTACT } from "../i18n";
import { Reveal } from "./Reveal";
import { Button, Eyebrow, TelegramButton, WhatsAppButton } from "./ui";
import { PhoneIcon } from "./Icons";
import { Spotlight } from "./aceternity/spotlight";
import { Meteors } from "./aceternity/meteors";

export function CTA() {
  const { t } = useLang();

  return (
    <section id="contact" className="scroll-mt-24 px-4 py-8 sm:px-6 sm:py-12">
      <Reveal dir="scale">
        <div className="relative mx-auto max-w-[84rem] overflow-hidden rounded-[28px] bg-ink-950 px-6 py-20 text-center text-paper sm:rounded-[36px] sm:px-12 sm:py-28">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="paper-grid paper-grid-fade absolute inset-0 opacity-[0.35] invert" />
            <div className="wash-forest absolute inset-0" />
            <Meteors className="absolute inset-x-0 top-0 h-[420px] overflow-hidden" />
            <Spotlight className="-top-40 left-0 text-ochre-400 md:left-1/2 md:-translate-x-1/2" />
          </div>

          <div className="relative mx-auto max-w-3xl">
            <Eyebrow light className="justify-center">
              {t.cta.eyebrow}
            </Eyebrow>
            <h2 className="display-xl mt-5 text-[2.6rem] sm:text-[4rem] lg:text-[4.6rem]">{t.cta.title}</h2>
            <p className="mx-auto mt-5 max-w-lg text-pretty text-[16px] leading-relaxed text-paper/60 sm:text-[17px]">
              {t.cta.subtitle}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
              <WhatsAppButton size="lg" className="w-full sm:w-auto">
                {t.cta.whatsapp}
              </WhatsAppButton>
              <TelegramButton size="lg" variant="outline" className="w-full border-white/25 text-paper hover:bg-white/10 sm:w-auto">
                {t.cta.telegram}
              </TelegramButton>
              <Button variant="white" size="lg" href={`tel:${CONTACT.phoneIntl}`} className="w-full sm:w-auto">
                <PhoneIcon width={16} height={16} />
                {CONTACT.phoneDisplay}
              </Button>
            </div>
            <p className="mt-6 text-[12.5px] text-paper/40">{t.cta.micro}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
