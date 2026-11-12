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
    <section id="compare" className="scroll-mt-32 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={c.eyebrow} title={c.title} subtitle={c.subtitle} />
        </Reveal>

        {/* Phones: the same three options, one card per row, so nothing is
            dropped just because the screen is narrow. Our answer stays last and
            highlighted, like the last column of the table. */}
        <div className="mt-10 grid gap-2.5 md:hidden">
          {c.rows.map((row, ri) => (
            <Reveal key={row.label} delay={Math.min(ri, 4) * 45}>
              <div className="rounded-2xl border border-ink-900/8 bg-white p-4 shadow-soft">
                <p className="text-[13.5px] font-semibold text-ink-950">{row.label}</p>
                <div className="mt-3 space-y-1.5">
                  {c.cols.slice(1).map((_, index) => {
                    const column = index + 1;
                    return (
                      <div key={column} className="flex items-start justify-between gap-3 px-1">
                        <span className="pt-0.5 text-[10.5px] font-semibold tracking-[0.08em] text-ink-300 uppercase">
                          {c.cols[column]}
                        </span>
                        <span className="text-right">
                          <Value value={row.values[column] ?? "—"} ours={false} />
                        </span>
                      </div>
                    );
                  })}
                  <div className="flex items-start justify-between gap-3 rounded-xl bg-ink-950 px-3 py-2.5">
                    <span className="pt-0.5 text-[10.5px] font-semibold tracking-[0.08em] text-white/55 uppercase">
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

        {/* Tablet and up: the table, on one continuous dark column. It keeps a
            minimum width and scrolls inside its frame rather than squeezing the
            cells into unreadable slivers. */}
        <Reveal delay={120} dir="scale" className="mt-14 hidden md:block">
          <div className="overflow-hidden rounded-[28px] bg-white ring-1 ring-ink-900/8 shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-separate border-spacing-0">
                <colgroup>
                  <col className="w-[32%]" />
                  <col className="w-[24%]" />
                  <col className="w-[22%]" />
                  <col className="w-[22%]" />
                </colgroup>
                <thead>
                  <tr>
                    <th scope="col" className="px-6 py-5" />
                    {c.cols.map((col, i) => (
                      <th
                        key={col}
                        scope="col"
                        className={cn(
                          "px-4 py-5 text-center text-[12px] font-semibold tracking-[0.1em] uppercase",
                          i === 0 ? "bg-ink-950 text-white" : "text-ink-500",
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
                        className="border-t border-ink-100 px-6 py-4 text-left text-[14.5px] font-medium text-ink-950"
                      >
                        {row.label}
                      </th>
                      {row.values.map((value, vi) => (
                        <td
                          key={vi}
                          className={cn(
                            "px-4 py-4 text-center",
                            vi === 0
                              ? "border-t border-white/10 bg-ink-950"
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
      </div>
    </section>
  );
}
