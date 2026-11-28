import { useState } from "react";
import { useLang } from "../context/LanguageContext";
import { useOffer } from "../context/OfferContext";
import { Reveal } from "./Reveal";
import { SectionHeader, WhatsAppButton } from "./ui";
import { Check, X } from "./Icons";
import { cn } from "../utils/cn";

export function Compare() {
  const { t, lang } = useLang();
  const c = t.compare;
  const { offer } = useOffer();
  const [vs, setVs] = useState(1); // 1 = typical agency, 2 = social media only

  const vsLabel = lang === "am" ? "ከማን ጋር ያወዳድሩ" : "Compare with";

  return (
    <section id="compare" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader align="center" eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
        </Reveal>

        {/* ------------------------- Mobile ------------------------- */}
        <div className="mt-10 md:hidden">
          <Reveal>
            <p className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
              {vsLabel}
            </p>
            <div role="tablist" aria-label={vsLabel} className="relative grid grid-cols-2 rounded-full border border-ink-950/12 bg-paper-2 p-1">
              <span
                aria-hidden
                className={cn(
                  "absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-card shadow-soft transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  vs === 2 ? "translate-x-full" : "translate-x-0",
                )}
                style={{ left: 4 }}
              />
              {[1, 2].map((i) => (
                <button
                  key={i}
                  role="tab"
                  type="button"
                  aria-selected={vs === i}
                  onClick={() => setVs(i)}
                  className={cn(
                    "relative z-10 h-9 cursor-pointer rounded-full px-3 text-[13px] font-medium transition-colors",
                    vs === i ? "text-ink-950" : "text-ink-500",
                  )}
                >
                  {c.cols[i]}
                </button>
              ))}
            </div>
          </Reveal>

          <div
            className={cn(
              "sticky z-20 mt-5 grid grid-cols-2 gap-2 rounded-xl border border-ink-950/10 bg-paper/90 p-1.5 shadow-soft backdrop-blur-xl",
              offer ? "top-[122px]" : "top-[76px]",
            )}
          >
            <div className="flex h-10 items-center justify-center gap-1.5 rounded-lg bg-forest-900 text-[12.5px] font-semibold text-paper">
              <Check width={13} height={13} className="text-ochre-400" /> {c.cols[0]}
            </div>
            <div className="flex h-10 items-center justify-center rounded-lg bg-paper-2 text-[12.5px] font-semibold text-ink-600">
              {c.cols[vs]}
            </div>
          </div>

          <ul className="mt-3 space-y-2">
            {c.rows.map((row, ri) => {
              const other = row.values[vs];
              const empty = other === "—";
              return (
                <Reveal as="li" key={row.label} delay={Math.min(ri, 4) * 45}>
                  <article className="rounded-xl border border-ink-950/10 bg-card p-2">
                    <h3 className="px-3 pt-1.5 pb-2.5 text-[13.5px] font-medium text-ink-950">{row.label}</h3>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="flex min-h-[60px] items-center gap-2 rounded-lg bg-forest-900 px-3 py-2.5 text-paper">
                        <span className="grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-ochre-400 text-ink-950">
                          <Check width={10} height={10} />
                        </span>
                        <span className="text-[13px] font-medium leading-snug">{row.values[0]}</span>
                      </div>
                      <div className={cn("flex min-h-[60px] items-center gap-2 rounded-lg bg-paper-2 px-3 py-2.5", empty ? "text-ink-300" : "text-ink-600")}>
                        {empty ? (
                          <>
                            <span className="grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-ink-200 text-ink-500">
                              <X width={10} height={10} />
                            </span>
                            <span className="text-[13px]">{lang === "am" ? "የለም" : "Not available"}</span>
                          </>
                        ) : (
                          <span className="text-[13px] leading-snug">{other}</span>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={100} className="mt-6 flex justify-center">
            <WhatsAppButton size="lg" className="w-full" />
          </Reveal>
        </div>

        {/* ------------------------- Desktop ------------------------- */}
        <Reveal delay={110} dir="scale" className="mt-12 hidden md:block">
          <div className="overflow-hidden rounded-2xl border border-ink-950/10 bg-card">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-ink-950/10">
                  <th scope="col" className="px-6 py-4" />
                  {c.cols.map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={cn(
                        "px-5 py-4 text-center text-[11px] font-semibold uppercase tracking-[0.14em]",
                        i === 0 ? "bg-forest-900 text-paper" : "text-ink-500",
                      )}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {c.rows.map((row, ri) => (
                  <tr key={row.label} className={cn(ri !== c.rows.length - 1 && "border-b border-ink-950/8")}>
                    <th scope="row" className="px-6 py-4 text-[14px] font-medium text-ink-950">
                      {row.label}
                    </th>
                    {row.values.map((v, vi) => {
                      const empty = v === "—";
                      return (
                        <td
                          key={vi}
                          className={cn(
                            "px-5 py-4 text-center text-[13.5px]",
                            vi === 0 ? "bg-forest-900 font-medium text-paper" : empty ? "text-ink-300" : "text-ink-600",
                          )}
                        >
                          <span className="inline-flex items-center justify-center gap-1.5">
                            {vi === 0 && <Check width={13} height={13} className="text-ochre-400" />}
                            {empty ? <X width={14} height={14} /> : v}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
