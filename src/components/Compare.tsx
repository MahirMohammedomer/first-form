import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { Check, X, ArrowRight } from "./Icons";
import { cn } from "../utils/cn";

/** One value cell, shared by every screen size. */
function Value({ value, ours }: { value: string; ours: boolean }) {
  const empty = value === "—";
  return (
    <span
      className={cn(
        "inline-flex items-start justify-end gap-1.5 text-right text-[13.5px] leading-snug",
        ours ? "font-medium text-white" : empty ? "text-ink-300" : "text-ink-600",
      )}
    >
      {ours && !empty && <Check width={13} height={13} className="mt-[3px] shrink-0 text-emerald-400" />}
      {empty ? <X width={14} height={14} /> : value}
    </span>
  );
}

export function Compare() {
  const { t, lang } = useLang();
  const c = t.compare;
  const swipe = lang === "am" ? "ለማነጻጸር ወደ ጎን ያንሸራትቱ" : "Swipe to compare";

  return (
    <section id="compare" className="section-line scroll-mt-32 bg-cream py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
        </Reveal>

        {/* One real table at every width. On phones it scrolls sideways (our column
            stays pinned), so no option is ever dropped from a row. */}
        <Reveal delay={120} dir="scale" className="mt-10 sm:mt-14">
          <div className="overflow-hidden rounded-[28px] bg-white ring-1 ring-ink-900/8 shadow-soft">
            <div className="no-scrollbar overflow-x-auto overscroll-x-contain">
              <table className="w-full min-w-[600px] border-separate border-spacing-0">
                <colgroup>
                  <col className="w-[32%]" />
                  <col className="w-[24%]" />
                  <col className="w-[22%]" />
                  <col className="w-[22%]" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col" className="sticky left-0 z-20 bg-white px-5 py-5 sm:px-6" />
                    {c.cols.map((col, i) => (
                      <th
                        key={col}
                        scope="col"
                        className={cn(
                          "px-4 py-5 text-center text-[12px] font-semibold tracking-[0.1em] uppercase",
                          i === 0 ? "bg-night text-white" : "text-ink-500",
                        )}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.rows.map((row) => (
                    <tr key={row.label}>
                      <th
                        scope="row"
                        className="sticky left-0 z-20 border-t border-ink-100 bg-white px-5 py-4 text-left text-[14px] font-medium text-ink-950 sm:px-6 sm:text-[14.5px]"
                      >
                        {row.label}
                      </th>
                      {row.values.map((value, vi) => (
                        <td
                          key={vi}
                          className={cn(
                            "px-4 py-4 text-center",
                            vi === 0
                              ? "border-t border-night-700 bg-night"
                              : "border-t border-ink-100 bg-white",
                          )}
                        >
                          <Value value={value} ours={vi === 0} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>

        <p className="mt-3 flex items-center justify-center gap-1.5 text-[12px] text-ink-400 md:hidden">
          <ArrowRight width={13} height={13} />
          {swipe}
        </p>
      </div>
    </section>
  );
}
