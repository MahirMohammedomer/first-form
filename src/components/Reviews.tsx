import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useSite } from "../lib/useSite";
import { functionsUrl } from "../lib/env";
import { db } from "../lib/db";
import type { Review } from "../lib/cms";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { Check, Plus, Star, X } from "./Icons";
import { cn } from "../utils/cn";

const inputCls =
  "h-12 w-full rounded-2xl border border-ink-200 bg-white px-4 text-[15px] text-ink-900 placeholder:text-ink-400 transition-all duration-300 hover:border-ink-300 focus:border-ink-950 focus:ring-4 focus:ring-ink-950/8 focus:outline-none";

type Status = "idle" | "sending" | "sent" | "error";

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5 text-amber-500", className)} aria-hidden>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} width={15} height={15} filled={n <= Math.round(value)} className={n <= Math.round(value) ? "" : "text-ink-300"} />
      ))}
    </span>
  );
}

export function Reviews() {
  const { t, lang, waWith } = useSite();
  const r = t.reviews;

  const [list, setList] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);

  const [status, setStatus] = useState<Status>("idle");
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [rating, setRating] = useState(5);
  const [body, setBody] = useState("");
  const [honeypot, setHoneypot] = useState("");

  useEffect(() => {
    let alive = true;
    db().then((supabase) => {
      if (!alive) return;
      if (!supabase) {
        setLoading(false);
        return;
      }
      supabase
        .from("reviews")
        .select("id, name, business, rating, body, lang, status, created_at, approved_at")
        .eq("status", "approved")
        .order("created_at", { ascending: false })
        .limit(24)
        .then(({ data, error }) => {
          if (!alive) return;
          if (!error && data) setList(data as Review[]);
          setLoading(false);
        });
    });
    return () => {
      alive = false;
    };
  }, []);

  const stats = useMemo(() => {
    if (!list.length) return null;
    const total = list.reduce((sum, item) => sum + (item.rating || 0), 0);
    return { count: list.length, average: Math.round((total / list.length) * 10) / 10 };
  }, [list]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot) return;
    if (!name.trim() || !body.trim() || status === "sending") return;

    setStatus("sending");
    try {
      const response = await fetch(functionsUrl("studio-submit"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "review",
          name: name.trim(),
          business: business.trim(),
          rating,
          body: body.trim(),
          lang,
          consent: true,
          website: honeypot,
        }),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      setStatus("sent");
      setName("");
      setBusiness("");
      setBody("");
      setRating(5);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="reviews" className="section-line scroll-mt-32 bg-cream py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={r.eyebrow} title={r.title} subtitle={r.subtitle} />
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          {stats && (
            <span className="inline-flex items-center gap-2 rounded-full border border-ink-900/8 bg-white px-4 py-2 text-[13px] font-medium text-ink-700 shadow-soft">
              <Stars value={stats.average} />
              <span className="font-semibold text-ink-950">{stats.average}</span>
              <span className="text-ink-400">
                {r.average} · {stats.count} {stats.count === 1 ? r.countOne : r.countMany}
              </span>
            </span>
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-ink-950 px-5 text-[14px] font-medium text-white shadow-soft transition hover:bg-ink-800 active:scale-[0.98]"
          >
            {open ? <X width={15} height={15} /> : <Plus width={15} height={15} />}
            {open ? r.close : r.cta}
          </button>
        </div>

        {/* Approved reviews */}
        {loading ? (
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
            {[0, 1, 2].map((i) => (
              <div key={i} className="shimmer h-52 rounded-[24px] border border-ink-900/8 bg-white" />
            ))}
          </div>
        ) : list.length ? (
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((item, i) => (
              <Reveal as="li" key={item.id} delay={i * 60}>
                <article className="card-lift flex h-full flex-col rounded-[24px] border border-ink-900/8 bg-white p-6 sm:p-7">
                  <Stars value={item.rating} />
                  <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-700">“{item.body}”</blockquote>
                  <footer className="mt-5 flex items-center gap-3 border-t border-ink-900/8 pt-4">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#ffb25c] via-accent-500 to-accent-700 text-[13px] font-semibold text-white shadow-sm">
                      {item.name.trim().charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-ink-950">{item.name}</p>
                      <p className="truncate text-[12.5px] text-ink-500">
                        {item.business ? item.business : r.verified}
                      </p>
                    </div>
                  </footer>
                </article>
              </Reveal>
            ))}
          </ul>
        ) : (
          <div className="mt-12 grid gap-5 rounded-[26px] border border-ink-900/8 bg-white p-6 shadow-soft sm:flex sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-ink-950 text-amber-300">
                <Star width={18} height={18} />
              </span>
              <div>
                <p className="text-[16.5px] font-semibold text-ink-950">{r.emptyTitle}</p>
                <p className="mt-1.5 max-w-md text-[14px] leading-relaxed text-ink-500">{r.emptyBody}</p>
              </div>
            </div>
            {!open && (
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-full border border-ink-900/12 px-4 text-[13.5px] font-medium text-ink-900 transition hover:border-ink-950 hover:bg-ink-950 hover:text-white sm:self-auto"
              >
                <Plus width={14} height={14} />
                {r.cta}
              </button>
            )}
          </div>
        )}

        {/* Write a review */}
        {open && (
          <div className="mt-12 grid gap-8 rounded-[28px] border border-ink-900/8 bg-ink-50/70 p-6 sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div>
              <h3 className="text-[24px] font-semibold tracking-tight text-ink-950">{r.formTitle}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-600">{r.formSubtitle}</p>
              <p className="mt-4 inline-flex items-center gap-2 text-[12.5px] text-ink-500">
                <Check width={14} height={14} className="text-emerald-600" /> {r.pendingNote}
              </p>
            </div>

            {status === "sent" ? (
              <div role="status" aria-live="polite" className="rounded-[22px] border border-emerald-200 bg-emerald-50/70 p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-600 text-white">
                  <Check width={18} height={18} />
                </span>
                <p className="mt-4 text-[18px] font-semibold text-ink-950">{r.thanksTitle}</p>
                <p className="mt-1.5 text-[14px] leading-relaxed text-ink-600">{r.thanksBody}</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-5 inline-flex h-10 items-center rounded-full border border-ink-200 bg-white px-4 text-[13.5px] font-medium text-ink-700 transition hover:border-ink-400"
                >
                  {r.cta}
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="rounded-[22px] border border-ink-900/8 bg-white p-5 shadow-soft sm:p-6">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{r.name}</span>
                    <input
                      required
                      className={inputCls}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={r.namePh}
                      autoComplete="name"
                      maxLength={80}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{r.business}</span>
                    <input
                      className={inputCls}
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder={r.businessPh}
                      autoComplete="organization"
                      maxLength={120}
                    />
                  </label>
                </div>

                <fieldset className="mt-4">
                  <legend className="mb-1.5 block text-[13px] font-medium text-ink-700">{r.rating}</legend>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRating(n)}
                        aria-pressed={rating === n}
                        aria-label={r.ratingLabels[n - 1]}
                        title={r.ratingLabels[n - 1]}
                        className={cn("rounded-lg p-1 transition-transform hover:scale-110", n <= rating ? "text-amber-500" : "text-ink-300")}
                      >
                        <Star width={26} height={26} filled={n <= rating} />
                      </button>
                    ))}
                    <span className="ml-2 text-[13px] font-medium text-ink-600">{r.ratingLabels[rating - 1]}</span>
                  </div>
                </fieldset>

                <label className="mt-4 block">
                  <span className="mb-1.5 block text-[13px] font-medium text-ink-700">{r.body}</span>
                  <textarea
                    required
                    rows={4}
                    minLength={4}
                    maxLength={2000}
                    className={cn(inputCls, "h-auto min-h-[110px] resize-y py-3 leading-relaxed")}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder={r.bodyPh}
                  />
                </label>

                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="pointer-events-none absolute -left-[9999px] h-0 w-0 opacity-0"
                />

                {status === "error" && (
                  <div role="alert" className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] leading-relaxed text-rose-800">
                    <p className="font-semibold">{r.errorTitle}</p>
                    <p className="mt-0.5">{r.errorBody}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={cn(
                    "mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-ink-950 px-6 text-[15px] font-medium text-white shadow-soft transition-all hover:bg-ink-800 active:scale-[0.98]",
                    status === "sending" && "cursor-not-allowed opacity-60",
                  )}
                >
                  {status === "sending" ? r.sending : r.submit}
                </button>
              </form>
            )}
          </div>
        )}

        {status === "error" && !open && (
          <p className="mt-6 text-center text-[13px] text-rose-700">
            {r.errorBody}{" "}
            <a href={waWith(t.share.waIntro)} target="_blank" rel="noopener noreferrer" className="font-medium underline">
              WhatsApp
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
