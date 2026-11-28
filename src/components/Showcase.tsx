import { useEffect, useRef, useState } from "react";
import { useLang } from "../context/LanguageContext";
import { PROJECTS } from "../i18n";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { ArrowUpRight, Smartphone } from "./Icons";
import { Badge } from "./shadcn/badge";
import { cn } from "../utils/cn";

/* -------------------------------------------------------------------------
 * Live screenshots
 * Captured on demand from each real website via WordPress' mshots service
 * (primary) with thum.io as a fallback. mshots may return a small "generating"
 * placeholder on first request, so we detect that and retry a few times.
 * ---------------------------------------------------------------------- */
type Shot = { kind: "desktop" | "phone" };

const mshots = (url: string, w: number, vpw: number, vph: number, bust: number) =>
  `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=${w}&vpw=${vpw}&vph=${vph}${bust ? `&r=${bust}` : ""}`;

const thum = (url: string, w: number) =>
  `https://image.thum.io/get/width/${w}/crop/${Math.round(w * 0.75)}/noanimate/${url}`;

function useLiveShot(url: string, kind: Shot["kind"]) {
  const cfg = kind === "desktop" ? { w: 1200, vpw: 1280, vph: 960, min: 900 } : { w: 420, vpw: 390, vph: 844, min: 300 };
  const sources = [
    (b: number) => mshots(url, cfg.w, cfg.vpw, cfg.vph, b),
    () => thum(url, cfg.w),
  ];
  const [srcIdx, setSrcIdx] = useState(0);
  const [bust, setBust] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const retries = useRef(0);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  const src = srcIdx < sources.length ? sources[srcIdx](bust) : null;

  const onLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    // mshots placeholder while generating is small — retry shortly.
    if (srcIdx === 0 && img.naturalWidth < cfg.min && retries.current < 6) {
      retries.current += 1;
      timer.current = window.setTimeout(() => setBust(Date.now()), 3500);
      return;
    }
    if (img.naturalWidth < 200) {
      onError();
      return;
    }
    setStatus("ready");
  };

  const onError = () => {
    if (srcIdx + 1 < sources.length) {
      setSrcIdx((i) => i + 1);
      setStatus("loading");
    } else {
      setStatus("failed");
    }
  };

  return { src, status, onLoad, onError };
}

function DesktopShot({ url, name, accent }: { url: string; name: string; accent: string }) {
  const { src, status, onLoad, onError } = useLiveShot(url, "desktop");
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className={cn("relative aspect-[16/11] w-full overflow-hidden bg-gradient-to-br sm:aspect-[16/10]", accent)}>
      {status !== "ready" && status !== "failed" && <div className="shimmer absolute inset-0" aria-hidden />}
      {src && status !== "failed" && (
        <img
          src={src}
          alt={`Screenshot of the ${name} website, designed and built by Firstform`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          width={1200}
          height={900}
          onLoad={onLoad}
          onError={onError}
          className={cn(
            "screenshot-scroll absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700",
            status === "ready" ? "opacity-100" : "opacity-0",
          )}
        />
      )}
      {status === "failed" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-xl bg-ink-950 font-display text-2xl text-paper shadow-lift">
            {name.charAt(0)}
          </span>
          <p className="font-display text-xl text-ink-900">{name}</p>
          <p className="text-[13px] text-ink-500">{host}</p>
        </div>
      )}
    </div>
  );
}

function PhoneShot({ url, name }: { url: string; name: string }) {
  const { src, status, onLoad, onError } = useLiveShot(url, "phone");
  if (status !== "ready" || !src) return null;
  return (
    <div
      className={cn(
        "absolute right-3 -bottom-3 z-10 w-[26%] max-w-[118px] min-w-[84px] rounded-[18px] border-[3px] border-ink-950 bg-ink-950 shadow-lift transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:rotate-[-2deg] sm:right-5 sm:-bottom-4 sm:rounded-[20px] sm:border-4",
      )}
      aria-hidden
    >
      <div className="relative aspect-[9/19] overflow-hidden rounded-[15px] bg-white sm:rounded-[16px]">
        <span className="absolute top-1.5 left-1/2 z-10 h-1.5 w-8 -translate-x-1/2 rounded-full bg-ink-950" />
        <img
          src={src}
          alt={`${name} on mobile`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={onLoad}
          onError={onError}
          className="h-full w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

export function Showcase() {
  const { t } = useLang();

  return (
    <section id="work" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader eyebrow={t.showcase.eyebrow} title={t.showcase.title} />
            <p className="max-w-sm text-pretty text-[15px] leading-relaxed text-ink-500 md:pb-2 md:text-right">
              {t.showcase.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:gap-6 lg:grid-cols-2">
          {PROJECTS.map((p, i) => {
            const copy = t.showcase.projects[i];
            const host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
            return (
              <Reveal key={p.id} delay={(i % 2) * 110} className="h-full">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col rounded-2xl border border-ink-950/10 bg-card p-1.5 shadow-soft transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-lift sm:p-2"
                  aria-label={`${t.showcase.visit}: ${p.name}`}
                >
                  <div className="relative">
                    <div className="overflow-hidden rounded-xl ring-1 ring-ink-950/[0.06]">
                      <div className="flex items-center gap-1.5 border-b border-ink-950/8 bg-paper-2/60 px-3 py-2">
                        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                        <div className="mx-2 flex h-6 min-w-0 flex-1 items-center justify-center rounded bg-white/70 px-2 text-[10.5px] text-ink-500 sm:mx-auto sm:max-w-[65%]">
                          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mr-1 shrink-0 text-forest-600" aria-hidden>
                            <rect x="3" y="11" width="18" height="11" rx="2" />
                            <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                          </svg>
                          <span className="truncate">{host}</span>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-forest-100 px-2 py-0.5 text-[10px] font-semibold text-forest-700">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-forest-600" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-forest-600" />
                          </span>
                          {t.showcase.previewNote}
                        </span>
                      </div>
                      <DesktopShot url={p.url} name={p.name} accent={p.accent} />
                    </div>
                    <PhoneShot url={p.url} name={p.name} />
                  </div>

                  <div className="flex flex-1 flex-col px-2.5 pt-5 pb-2.5 sm:px-3 sm:pt-6 sm:pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-clay-600">
                          {copy.category}
                        </p>
                        <h3 className="font-display mt-1.5 text-[24px] leading-tight text-ink-950 sm:text-[26px]">
                          {p.name}
                        </h3>
                      </div>
                      <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink-950/15 text-ink-900 transition-all duration-500 group-hover:border-forest-800 group-hover:bg-forest-800 group-hover:text-paper">
                        <ArrowUpRight className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                    <p className="mt-2 text-pretty text-[14.5px] leading-relaxed text-ink-500">{copy.desc}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Included features">
                      {copy.tags.map((tag) => (
                        <li key={tag}>
                          <Badge variant="outline" className="normal-case tracking-normal text-[11.5px] font-medium">
                            {tag}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-950">
                      {t.showcase.visit}
                      <ArrowUpRight width={14} height={14} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={150} className="mt-10 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-6">
          <p className="inline-flex items-center gap-2 text-[13px] text-ink-500">
            <Smartphone width={15} height={15} className="text-ink-400" /> {t.showcase.openPhone}
          </p>
          <span className="hidden h-1 w-1 rounded-full bg-ink-300 sm:block" aria-hidden />
          <p className="text-[13px] text-ink-400">{t.showcase.liveNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
