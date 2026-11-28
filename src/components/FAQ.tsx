import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader, TelegramButton, WhatsAppButton } from "./ui";
import { Plus } from "./Icons";
import { cn } from "../utils/cn";

export function FAQ() {
  const { t } = useLang();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 border-y border-ink-950/10 bg-paper-2/50 py-20 sm:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <SectionHeader eyebrow={t.faq.eyebrow} title={t.faq.title} />
            </Reveal>
            <Reveal delay={120} className="mt-8 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
              <WhatsAppButton />
              <TelegramButton variant="outline" />
            </Reveal>
          </div>

          <ul className="divide-y divide-ink-950/10 border-y border-ink-950/10">
            {t.faq.items.map((item, i) => {
              const isOpen = open === i;
              const id = `faq-${i}`;
              return (
                <Reveal as="li" key={item.q} delay={i * 45}>
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={`${id}-panel`}
                      id={`${id}-button`}
                      className="group flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left"
                    >
                      <span
                        className={cn(
                          "font-display text-[19px] leading-snug transition-colors sm:text-[21px]",
                          isOpen ? "text-ink-950" : "text-ink-800 group-hover:text-ink-950",
                        )}
                      >
                        {item.q}
                      </span>
                      <span
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500",
                          isOpen
                            ? "rotate-45 border-ink-950 bg-ink-950 text-paper"
                            : "border-ink-950/15 text-ink-500 group-hover:border-ink-950/40",
                        )}
                      >
                        <Plus width={15} height={15} />
                      </span>
                    </button>
                  </h3>
                  <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`} className="faq-panel" data-open={isOpen}>
                    <div>
                      <p className="max-w-2xl pb-6 pr-10 text-[14.5px] leading-relaxed text-ink-500">{item.a}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
