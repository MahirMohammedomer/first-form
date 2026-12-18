import { useEffect, useRef, useState } from "react";
import { useLang } from "../context/LanguageContext";
import { useSite } from "../lib/useSite";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { FeatureArt } from "./FeatureArt";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Pen,
  Smartphone,
  MessageCircle,
  Search,
  Languages,
  Zap,
  Globe,
  RefreshCw,
} from "./Icons";
import type { ComponentType } from "react";
import type { SiteImage } from "../lib/cms";
import { cn } from "../utils/cn";
import { useParallax } from "../lib/parallax";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";

type Slot = {
  Icon: ComponentType<{ width?: number; height?: number; className?: string }>;
  href: string;
  external?: boolean;
};

/** The eight promises, in the order the copy lists them. */
const slots: Slot[] = [
  { Icon: Pen, href: "/contact" },
  { Icon: Smartphone, href: "/work" },
  { Icon: MessageCircle, href: "whatsapp", external: true },
  { Icon: Search, href: "/services" },
  { Icon: Languages, href: "/contact" },
  { Icon: Zap, href: "/pricing" },
  { Icon: Globe, href: "/pricing" },
  { Icon: RefreshCw, href: "/contact" },
];

/**
 * Vertical drift per card, in px. Neighbours move against each other, so the
 * row opens into layers as it crosses the viewport. The first card stays put
 * so it keeps lining up with the section heading.
 */
const CARD_DRIFT = [0, 24, -16, 30, -24, 16, -30, 20];
const MEDIA_DRIFT = [8, -10, 12, -8, 10, -12, 8, -10];

/**
 * Built-in clay scenes for the slots that have them (generated, one palette,
 * same family as the service tiles). An upload from the dashboard still wins;
 * slots without a scene fall back to the code drawings in FeatureArt.
 */
const SCENES: Record<number, string> = {
  0: "/art/features/design-made-for-you.webp",
  1: "/art/features/phones-first.webp",
  2: "/art/features/one-tap-chat.webp",
};

/**
 * Card artwork: an upload from the dashboard (image or video) wins; otherwise
 * the built-in clay scene or code drawing for that slot is shown. The artwork
 * drifts in the opposite direction to its card, at roughly a third of the
 * speed — the classic two-layer parallax, without a scroll library.
 */
function FeatureMedia({ index, media, Icon }: { index: number; media?: SiteImage; Icon: Slot["Icon"] }) {
  const uploaded = media?.url?.trim();
  const drift = useParallax<HTMLDivElement>(MEDIA_DRIFT[index % MEDIA_DRIFT.length]);

  return (
    <div className="media-frame relative aspect-[4/3] w-full rounded-[20px]">
      {/* The bleed is bigger than the largest drift, so the drawing can never
          slide far enough to expose the frame's own edge. */}
      <div ref={drift} className="absolute inset-[-14%]">
        {uploaded ? (
          media?.kind === "video" ? (
            <video
              src={uploaded}
              className="h-full w-full object-cover"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            <img
              src={uploaded}
              alt={media?.alt_en ?? ""}
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              loading="lazy"
              decoding="async"
            />
          )
        ) : SCENES[index] ? (
          <img
            src={SCENES[index]}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="h-full w-full object-cover object-[50%_40%] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
          />
        ) : (
          <FeatureArt index={index} />
        )}
      </div>

      <span className="absolute top-3 left-3 grid h-9 w-9 place-items-center rounded-xl bg-white/80 text-ink-900 shadow-soft ring-1 ring-white/60 backdrop-blur transition-colors duration-500 group-hover:bg-ink-950 group-hover:text-white">
        <Icon width={16} height={16} />
      </span>
    </div>
  );
}

function FeatureCard({
  index,
  title,
  desc,
  tag,
  label,
  href,
  external,
  Icon,
  media,
}: {
  index: number;
  title: string;
  desc: string;
  tag: string;
  label: string;
  href: string;
  external?: boolean;
  Icon: Slot["Icon"];
  media?: SiteImage;
}) {
  // The card itself is a parallax layer too: the row becomes a slow fan of
  // cards that slide past each other while you scroll.
  const drift = useParallax<HTMLDivElement>(CARD_DRIFT[index % CARD_DRIFT.length]);

  return (
    <Reveal
      as="li"
      delay={Math.min(index, 3) * 70}
      className="w-[82vw] max-w-[340px] shrink-0 snap-start sm:w-[19rem] lg:w-[18rem]"
    >
      <div ref={drift} className="h-full">
        <article
          data-feature-card
          className="dot-grid group flex h-full flex-col rounded-[26px] border border-ink-900/8 bg-[#faf6ec] p-2.5 transition-[transform,background-color] duration-500 ease-out hover:-translate-y-1 hover:bg-[#f4efe1] motion-reduce:transform-none"
        >
          <FeatureMedia index={index} media={media} Icon={Icon} />

          <div className="flex flex-1 flex-col px-3 pt-4 pb-2.5">
            <span className="mb-2 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-ink-400">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
              {String(index + 1).padStart(2, "0")} · {tag}
            </span>
            <h3 className="text-[17px] leading-snug font-semibold tracking-tight text-balance text-ink-950">{title}</h3>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink-500">{desc}</p>

            <div className="mt-auto pt-5">
              <Link
                to={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border border-ink-900/10 px-3.5 py-2",
                  "text-[13px] font-medium text-ink-800 transition-all duration-300",
                  "hover:border-ink-950 hover:bg-ink-950 hover:text-white",
                )}
              >
                {label}
                <ArrowUpRight
                  width={14}
                  height={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </Reveal>
  );
}

export function Features() {
  const { t, lang } = useLang();
  const { wa, images } = useSite();
  const ghost = useParallax<HTMLDivElement>(64);
  const orbA = useParallax<HTMLDivElement>(52, "x");
  const orbB = useParallax<HTMLDivElement>(-38, "x");
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  // Arrows follow the rail; the row itself fades at both edges so it reads as
  // one continuous strip rather than a box that stops.
  useEffect(() => {
    const el = rail.current;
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
  }, []);

  const page = (direction: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-feature-card]");
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: step * direction, behavior: "smooth" });
  };

  return (
    <section id="features" className="group/features relative isolate scroll-mt-32 overflow-hidden py-20 sm:py-28">
      {/* Depth layers: two soft lights drifting sideways, one ghost wordmark behind the cards. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          ref={orbA}
          className="absolute -top-24 -left-32 h-[420px] w-[420px] rounded-full opacity-70 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(158,190,255,0.55), transparent 68%)" }}
        />
        <div
          ref={orbB}
          className="absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full opacity-60 blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(255,205,150,0.6), transparent 68%)" }}
        />
        <div ref={ghost} className="absolute inset-x-0 top-[38%] flex justify-center">
          <span className="text-[clamp(4.5rem,17vw,15rem)] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap text-ink-950/[0.035] select-none">
            {lang === "am" ? "ፈርስትፎርም" : "FIRSTFORM"}
          </span>
        </div>
      </div>

      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={t.features.eyebrow} title={t.features.title} subtitle={t.features.subtitle} />
        </Reveal>
      </div>

      <div className="relative mt-11 sm:mt-14">
        <ul
          ref={rail}
          tabIndex={0}
          aria-label={t.features.title}
          className="no-scrollbar edge-rail flex snap-x snap-mandatory items-stretch gap-4 overflow-x-auto overscroll-x-contain py-9 outline-none focus-visible:ring-2 focus-visible:ring-ink-900/15 sm:gap-5"
        >
          {t.features.items.map((f, i) => {
            const slot = slots[i % slots.length];
            const href = slot.href === "whatsapp" ? wa() : withLang(slot.href, lang);
            const label = t.features.cardCta?.[i] ?? t.features.items[i].title;
            const media = images[`feature-${i + 1}`];

            return (
              <FeatureCard
                key={f.title}
                index={i}
                title={f.title}
                desc={f.desc}
                tag={t.features.eyebrow}
                label={label}
                href={href}
                external={slot.external}
                Icon={slot.Icon}
                media={media}
              />
            );
          })}
        </ul>

        <button
          type="button"
          onClick={() => page(-1)}
          disabled={edges.start}
          aria-label={t.features.prev}
          className={cn(
            "absolute top-1/2 left-1 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-lift ring-1 ring-ink-900/8 transition-all duration-300 sm:left-3",
            "hover:bg-ink-950 hover:text-white",
            "pointer-coarse:hidden opacity-0 group-hover/features:opacity-100 focus-visible:opacity-100",
            edges.start && "pointer-events-none opacity-0",
          )}
        >
          <ArrowLeft width={18} height={18} />
        </button>
        <button
          type="button"
          onClick={() => page(1)}
          disabled={edges.end}
          aria-label={t.features.next}
          className={cn(
            "absolute top-1/2 right-1 z-40 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white text-ink-900 shadow-lift ring-1 ring-ink-900/8 transition-all duration-300 sm:right-3",
            "hover:bg-ink-950 hover:text-white",
            "pointer-coarse:hidden opacity-0 group-hover/features:opacity-100 focus-visible:opacity-100",
            edges.end && "pointer-events-none opacity-0",
          )}
        >
          <ArrowRight width={18} height={18} />
        </button>
      </div>
    </section>
  );
}
