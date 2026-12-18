import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";

/**
 * The "works with the tools you already use" strip: every kind of Ethiopian
 * business we build for, drifting past. Same mechanics as the Freefall
 * logo rail, rebuilt for the studio.
 */
export function Proof() {
  const { t } = useLang();
  const items = [...t.proof.items, ...t.proof.items];

  return (
    <section aria-label={t.proof.title} className="section-line border-b border-ink-900/10 py-8 sm:py-12">
      <div className="container-x">
        <Reveal>
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-ink-400">{t.proof.title}</p>
        </Reveal>
      </div>
      <Reveal className="mask-fade-x mt-6 overflow-hidden" delay={100}>
        <ul className="marquee flex w-max items-center gap-10 pr-10" aria-hidden>
          {items.map((item, i) => (
            <li key={`${item}-${i}`} className="flex items-center gap-2.5 whitespace-nowrap text-[16px] font-semibold tracking-tight text-ink-400 sm:text-lg">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent-500/80" />
              {item}
            </li>
          ))}
        </ul>
        <ul className="sr-only">
          {t.proof.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
