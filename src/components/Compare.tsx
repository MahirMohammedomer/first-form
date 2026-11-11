import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { Check, X } from "./Icons";
import { cn } from "../utils/cn";

/** One value cell, shared by the table and the phone layout. */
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
  const { t } = useLang();
  const c = t.compare;

  return (
    <section id="compare" className="cv-auto scroll-mt-32 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
        </Reveal>

        {/* Phones: one card per row, our answer first. No sideways scrolling. */}
        <div className="mt-10 grid gap-2.5 md:hidden">
          {c.rows.map((row, ri) => (
            <Reveal key={row.label} delay={Math.min(ri, 4) * 45}>
              <div className="rounded-2xl border border-ink-900/8 bg-white px-4 py-3.5 shadow-soft">
                <p className="text-[13.5px] font-semibold text-ink-950">{row.label}</p>
                <div className="mt-2.5 space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <span className="pt-0.5 text-[10.5px] font-semibold tracking-[0.1em] text-ink-300 uppercase">
                      {c.cols[1]}
                    </span>
                    <span className="text-right">
                      <Value value={row.values[1] ?? "—"} ours={false} />
                    </span>
                  </div>
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-ink-950 px-3 py-2">
                    <span className="pt-0.5 text-[10.5px] font-semibold tracking-[0.1em] text-white/55 uppercase">
                      {c.cols[0]}
                    </span>
                    <span className="text-right">
                      <Value value={row.values[0] ?? "—"} ours />
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Tablet and up: the table. */}
        <Reveal delay={120} dir="scale" className="mt-14 hidden md:block">
          <div className="overflow-hidden rounded-[28px] border border-ink-900/8 bg-white shadow-soft">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-ink-100">
                  <th scope="col" className="px-6 py-5" />
                  {c.cols.map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={cn(
                        "px-5 py-5 text-center text-[13px] font-semibold tracking-[0.12em] uppercase",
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
                    {row.values.map((v, vi) => (
                      <td key={vi} className={cn("px-5 py-5 text-center", vi === 0 ? "bg-ink-950" : undefined)}>
                        <Value value={v} ours={vi === 0} />
                      </td>
                    ))}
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
