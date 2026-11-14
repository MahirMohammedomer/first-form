import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useSite } from "../lib/useSite";
import { fill } from "../lib/links";
import { localized } from "../lib/cms";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { ArrowLeft, ArrowRight, ArrowUpRight, Smartphone } from "./Icons";
import { cn } from "../utils/cn";
import { useParallax } from "../lib/parallax";
import { useLiveShot } from "../lib/liveShot";

/** Shown only if the picture itself cannot be decoded. */
function Fallback({ name, host }: { name: string; host: string }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-950 text-xl font-semibold text-white shadow-lift">
        {name.charAt(0)}
      </span>
      <span className="text-lg font-semibold tracking-tight text-ink-900">{name}</span>
      <span className="text-[13px] text-ink-500">{host}</span>
    </div>
  );
}

/**
 * The project picture.
 *
 * Three layers, best first: a screenshot the owner uploaded in the dashboard,
 * then the live capture of the site taken right now, then the compressed WebP
 * poster that is already on disk. The poster paints on the first frame so the
 * carousel never looks empty, and the live capture fades over it once the
 * capture service answers.
 */
function ProjectShot({
  project,
  alt,
  name,
  host,
}: {
  project: { id: string; url: string; image_url?: string; accent: string };
  alt: string;
  name: string;
  host: string;
}) {
  const uploaded = project.image_url?.trim();
  const [posterFailed, setPosterFailed] = useState(false);
  const { src: liveSrc, status, onLoad, onError } = useLiveShot(project.url, 600);

  return (
    <div className={cn("relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-br", project.accent)}>
      {posterFailed ? (
        <Fallback name={name} host={host} />
      ) : (
        <img
          src={uploaded || `/shots/${project.id}-tall.webp`}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={720}
          height={900}
          onError={() => setPosterFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-top"
        />
      )}

      {!uploaded && liveSrc && status !== "failed" && (
        <img
          src={liveSrc}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={onLoad}
          onError={onError}
          data-live-shot
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700",
            status === "ready" ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </div>
  );
}

export function Showcase() {
  const { t, lang, projects } = useSite();
  const scroller = useRef<HTMLDivElement>(null);
  const rowRef = useParallax<HTMLDivElement>(16);
  const [edges, setEdges] = useState({ start: true, end: false });
  const visible = projects.filter((p) => p.visible).sort((a, b) => a.sort_order - b.sort_order);

  // Show / hide the arrows depending on where the row is scrolled to.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      setEdges({ start: el.scrollLeft <= 8, end: max <= 8 || el.scrollLeft >= max - 8 });
    };
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(read);
    };
    read();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [visible.length]);

  const page = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-project-card]");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: step * direction, behavior: "smooth" });
  };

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
  }, [visible.length]);

  if (!visible.length) return null;

  const mid = (visible.length - 1) / 2;

  return (
    <section id="work" className="group/work relative scroll-mt-32 bg-gradient-to-b from-white via-ink-50/70 to-white py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={t.showcase.eyebrow} title={t.showcase.title} subtitle={t.showcase.subtitle} />
        </Reveal>
        <Reveal delay={80}>
          <p className="mt-4 text-center text-[13px] text-ink-400">{t.showcase.scrollHint}</p>
        </Reveal>

      </div>

      <Reveal delay={120} dir="scale" className="relative mt-10 sm:mt-12">
          <div ref={rowRef} className="relative">
            <div
              ref={scroller}
              tabIndex={0}
              role="region"
              aria-label={t.showcase.title}
              className="no-scrollbar edge-rail flex snap-x snap-mandatory items-end gap-4 overflow-x-auto overscroll-x-contain pt-10 pb-16 touch-pan-x outline-none focus-visible:ring-2 focus-visible:ring-ink-900/15 sm:gap-5"
            >
              {visible.map((p, i) => {
                const name = localized(p, "name", lang);
                const category = localized(p, "category", lang);
                const desc = localized(p, "description", lang);
                const host = p.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
                const offset = i - mid;
                const angle = offset * 1.8;
                const lift = Math.max(0, Math.abs(offset) - 0.5) * 7;
                const z = Math.round(30 - Math.abs(offset) * 4);
                const shotAlt = fill(t.showcase.shotAlt, { name }) || name;

                return (
                  <a
                    key={p.id}
                    data-project-card
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.showcase.visit}: ${name}`}
                    style={
                      {
                        "--angle": `${angle}deg`,
                        "--lift": `${lift}px`,
                        "--z": z,
                        transformOrigin: "bottom center",
                      } as CSSProperties
                    }
                    className={cn(
                      "group relative z-[var(--z)] block w-[78vw] max-w-[300px] shrink-0 snap-center overflow-hidden rounded-[24px] border border-white/70 bg-white shadow-soft ring-1 ring-ink-900/8 sm:w-[46vw] sm:max-w-[320px] lg:w-[268px]",
                      "rotate-[var(--angle)] translate-y-[var(--lift)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      "hover:z-30 hover:rotate-0 hover:-translate-y-1 hover:shadow-lift",
                    )}
                  >
                    <ProjectShot project={p} alt={shotAlt} name={name} host={host} />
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
                      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/70">{category}</p>
                      <h3 className="mt-1.5 text-[20px] font-semibold leading-tight tracking-tight sm:text-[22px]">{name}</h3>
                      <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-white/80">{desc}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-white">
                        {t.showcase.visit}
                        <ArrowUpRight width={15} height={15} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => page(-1)}
              disabled={edges.start}
              aria-label={t.showcase.prev}
              className={cn(
                "absolute top-1/2 left-1 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-lift ring-1 ring-ink-900/8 transition-all duration-300",
                "hover:bg-ink-950 hover:text-white focus-visible:opacity-100",
                "pointer-coarse:hidden opacity-0 group-hover/work:opacity-100 focus-visible:opacity-100",
                edges.start ? "pointer-events-none opacity-0" : "",
              )}
            >
              <ArrowLeft width={18} height={18} />
            </button>
            <button
              type="button"
              onClick={() => page(1)}
              disabled={edges.end}
              aria-label={t.showcase.next}
              className={cn(
                "absolute top-1/2 right-1 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-lift ring-1 ring-ink-900/8 transition-all duration-300",
                "hover:bg-ink-950 hover:text-white focus-visible:opacity-100",
                "pointer-coarse:hidden opacity-0 group-hover/work:opacity-100 focus-visible:opacity-100",
                edges.end ? "pointer-events-none opacity-0" : "",
              )}
            >
              <ArrowRight width={18} height={18} />
            </button>
          </div>
      </Reveal>

      <div className="container-x">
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
