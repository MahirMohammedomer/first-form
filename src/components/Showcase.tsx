import { useEffect, useMemo, useRef, useState, type CSSProperties, type SyntheticEvent } from "react";
import { useLang } from "../context/LanguageContext";
import { useCMS } from "../context/CMSContext";
import { PROJECTS as FALLBACK_PROJECTS } from "../i18n";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { ArrowUpRight, Smartphone } from "./Icons";
import { cn } from "../utils/cn";

/* Live screenshots, with a lightweight fallback if the capture service fails. */
const mshots = (url: string, bust: number) =>
  `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=900&vpw=1280&vph=900${bust ? `&r=${bust}` : ""}`;

const thum = (url: string) => `https://image.thum.io/get/width/900/crop/1100/noanimate/${url}`;

interface ShowcaseItem {
  id: string;
  url: string;
  name: string;
  accent: string;
}

function useLiveShot(url: string) {
  const sources = [(b: number) => mshots(url, b), () => thum(url)];
  const [srcIdx, setSrcIdx] = useState(0);
  const [bust, setBust] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const retries = useRef(0);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) window.clearTimeout(timer.current); }, []);

  const src = srcIdx < sources.length ? sources[srcIdx](bust) : null;

  const onLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    if (srcIdx === 0 && img.naturalWidth < 600 && retries.current < 6) {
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

function LiveShot({ url, name, accent }: { url: string; name: string; accent: string }) {
  const { src, status, onLoad, onError } = useLiveShot(url);
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div className={cn("relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br", accent)}>
      {status === "loading" && <div className="shimmer absolute inset-0" aria-hidden />}
      {src && status !== "failed" && (
        <img
          src={src}
          alt={`Screenshot of the ${name} website`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          width={900}
          height={1125}
          onLoad={onLoad}
          onError={onError}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700",
            status === "ready" ? "opacity-100" : "opacity-0",
          )}
        />
      )}
      {status === "failed" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-950 text-xl font-semibold text-white shadow-lift">
            {name.charAt(0)}
          </span>
          <p className="text-lg font-semibold tracking-tight text-ink-900">{name}</p>
          <p className="text-[13px] text-ink-500">{host}</p>
        </div>
      )}
    </div>
  );
}

export function Showcase() {
  const { t } = useLang();
  const scroller = useRef<HTMLDivElement>(null);
  const { projects: cmsProjects } = useCMS();

  // The `projects` table drives this section when it has rows; the bundled
  // list is only a fallback for a fresh or unreachable CMS.
  const items = useMemo<ShowcaseItem[]>(() => {
    if (cmsProjects.length) {
      return cmsProjects.map((p, i) => ({
        id: p.id,
        url: p.url,
        name: p.title,
        accent: p.accent || FALLBACK_PROJECTS[i % FALLBACK_PROJECTS.length]?.accent || "from-sky-100 via-blue-50 to-white",
      }));
    }
    return FALLBACK_PROJECTS.map((p) => ({ id: p.id, url: p.url, name: p.name, accent: p.accent }));
  }, [cmsProjects]);

  const mid = (items.length - 1) / 2;

  // Open on the two centre projects instead of the far-left card.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;

    const center = () => {
      const cards = Array.from(el.querySelectorAll<HTMLElement>("[data-project-card]"));
      if (cards.length < 2) return;
      const left = cards[Math.floor((cards.length - 1) / 2)];
      const right = cards[Math.ceil((cards.length - 1) / 2)];
      if (!left || !right) return;
      const l = left.getBoundingClientRect();
      const r = right.getBoundingClientRect();
      const view = el.getBoundingClientRect();
      const pairCenter = (l.left + r.right) / 2;
      el.scrollLeft += pairCenter - (view.left + view.width / 2);
    };

    raf = window.requestAnimationFrame(center);
    window.addEventListener("resize", center);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("resize", center);
    };
  }, []);

  return (
    <section id="work" className="scroll-mt-24 bg-ink-50/70 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={t.showcase.eyebrow} title={t.showcase.title} subtitle={t.showcase.subtitle} />
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-4 text-center text-[13px] text-ink-400">{t.showcase.scrollHint}</p>
        </Reveal>

        <Reveal delay={120} dir="scale" className="mt-10 sm:mt-12">
          <div className="relative -mx-5 sm:-mx-8">
            <div
              ref={scroller}
              className="no-scrollbar flex snap-x items-end gap-0 overflow-x-auto overscroll-x-contain px-5 pt-10 pb-16 touch-pan-x scroll-px-5 sm:px-8 sm:scroll-px-8"
            >
              {items.map((p, i) => {
                const copy = t.showcase.projects[i % t.showcase.projects.length];
                const offset = i - mid;
                const angle = offset * 3;
                const lift = Math.max(0, Math.abs(offset) - 0.5) * 10;
                const z = Math.round(30 - Math.abs(offset) * 4);

                return (
                  <a
                    key={p.id}
                    data-project-card
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.showcase.visit}: ${p.name}`}
                    style={
                      {
                        "--angle": `${angle}deg`,
                        "--lift": `${lift}px`,
                        "--z": z,
                        transformOrigin: "bottom center",
                      } as CSSProperties
                    }
                    className={cn(
                      "group relative z-[var(--z)] block w-[72vw] max-w-[300px] shrink-0 -ml-6 snap-center overflow-hidden rounded-[24px] border border-white/70 bg-white shadow-soft ring-1 ring-ink-900/8 first:ml-0 sm:w-[46vw] sm:max-w-[320px] sm:-ml-8 lg:w-[264px] lg:-ml-7",
                      "rotate-[var(--angle)] translate-y-[var(--lift)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      "hover:z-30 hover:rotate-0 hover:-translate-y-1 hover:shadow-lift",
                    )}
                  >
                    <LiveShot url={p.url} name={p.name} accent={p.accent} />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/20 to-transparent" aria-hidden />

                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-900 shadow-soft backdrop-blur-sm">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-500" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        </span>
                        {t.showcase.previewNote}
                      </span>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">{copy.category}</p>
                      <h3 className="mt-1.5 text-[20px] font-semibold leading-tight tracking-tight sm:text-[22px]">{p.name}</h3>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-white/80">{copy.desc}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-white">
                        {t.showcase.visit}
                        <ArrowUpRight width={15} height={15} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            <div className="pointer-events-none absolute inset-y-0 left-0 z-40 w-10 bg-gradient-to-r from-ink-50/70 to-transparent sm:w-16" aria-hidden />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-40 w-10 bg-gradient-to-l from-ink-50/70 to-transparent sm:w-16" aria-hidden />
          </div>
        </Reveal>

        <Reveal delay={180} className="mt-2 flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:gap-6">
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
