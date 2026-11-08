import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { Check, X } from "./Icons";
import { cn } from "../utils/cn";

export function Compare() {
  const { t } = useLang();
  const c = t.compare;

  return (
    <section id="compare" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
        </Reveal>

        {/* Same table on every screen size; narrow screens scroll horizontally. */}
        <Reveal delay={120} dir="scale" className="mt-10 md:mt-16">
          <div className="overflow-hidden rounded-[28px] border border-ink-900/8 bg-white shadow-soft">
            <div className="no-scrollbar overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-ink-100">
                    <th scope="col" className="px-6 py-5" />
                    {c.cols.map((col, i) => (
                      <th
                        key={col}
                        scope="col"
                        className={cn(
                          "px-5 py-5 text-center text-[13px] font-semibold uppercase tracking-[0.12em]",
                          i === 0 ? "bg-ink-950 text-white" : "text-ink-500",
                        )}
                      >
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {c.rows.map((row, ri) => (
                    <tr key={row.label} className={cn(ri !== c.rows.length - 1 && "border-b border-ink-100")}>
                      <th scope="row" className="px-6 py-5 text-[15px] font-medium text-ink-950">
                        {row.label}
                      </th>
                      {row.values.map((v, vi) => {
                        const empty = v === "—";
                        return (
                          <td
                            key={vi}
                            className={cn(
                              "px-5 py-5 text-center text-[14px]",
                              vi === 0 ? "bg-ink-950 font-medium text-white" : empty ? "text-ink-300" : "text-ink-600",
                            )}
                          >
                            <span className="inline-flex items-center justify-center gap-1.5">
                              {vi === 0 && <Check width={14} height={14} className="text-emerald-400" />}
                              {empty ? <X width={15} height={15} /> : v}
                            </span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
