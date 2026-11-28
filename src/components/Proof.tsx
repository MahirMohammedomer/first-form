import { useLang } from "../context/LanguageContext";
import { Marquee } from "./magic/marquee";

export function Proof() {
  const { t } = useLang();

  return (
    <section aria-label={t.proof.title} className="rule-t rule-b bg-paper-2/50 py-6">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-10">
          <p className="max-w-[16rem] shrink-0 text-[11.5px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-ink-500">
            {t.proof.title}
          </p>
          <Marquee duration={54} className="min-w-0 flex-1">
            <ul className="flex items-center">
              {t.proof.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-6 whitespace-nowrap pr-6 text-[14.5px] font-medium text-ink-700"
                >
                  <span className="h-1 w-1 rounded-full bg-clay-500/70" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Marquee>
        </div>
        <ul className="sr-only">
          {t.proof.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
