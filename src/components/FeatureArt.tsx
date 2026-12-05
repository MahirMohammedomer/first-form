import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "../utils/cn";

/**
 * The eight feature pictures, drawn in code.
 *
 * Each one is a small product screen — a page being edited, a phone storefront,
 * a WhatsApp thread, a Google result, a language switch, a speed reading, a
 * domain hand-over, a content update — sitting on a warm sand stage. They are
 * built from the same few pieces (a hairline card, an uppercase micro-label, a
 * status pill, a tabular figure) so the row reads as one product, not eight
 * illustrations.
 *
 * They are decorative: the card title and paragraph carry the meaning, so the
 * wrapper is aria-hidden and the text inside never reaches a screen reader.
 *
 * The owner can replace any of them with an uploaded image or video from the
 * dashboard; when that happens the site renders the upload instead.
 */

/* ------------------------------------------------------------------ pieces */

/** The white screen itself: hairline edge, paper shadow, 14px corners. */
const screen =
  "flex w-full max-w-[250px] flex-col rounded-[14px] border border-[rgba(23,21,15,0.09)] bg-[#fffdfa] p-[11px] " +
  "shadow-[0_1px_2px_rgba(23,21,15,0.05),0_18px_36px_-26px_rgba(23,21,15,0.45)]";

const micro = "text-[10px] font-medium tracking-[0.085em] uppercase";
const faint = "text-[#948d7d]";
const body = "text-[#3a372f]";
const hair = "border-[rgba(23,21,15,0.075)]";

const pillTones = {
  sand: "bg-[#f2ede0] text-[#7d7767]",
  green: "bg-[#e7f1e5] text-[#3d6b4c]",
  amber: "bg-[#fbf0d8] text-[#8b6420]",
  blue: "bg-[#e9eefc] text-[#2f56d6]",
} as const;

function Pill({ tone = "sand", children }: { tone?: keyof typeof pillTones; children: ReactNode }) {
  return (
    <span className={cn("shrink-0 rounded-full px-[7px] py-[3px] text-[9.5px] font-medium whitespace-nowrap", pillTones[tone])}>
      {children}
    </span>
  );
}

/** Label on the left, status pill on the right — the top row of every screen. */
function Head({ label, tag, tone }: { label: string; tag: string; tone?: keyof typeof pillTones }) {
  return (
    <div className="mb-[9px] flex items-center justify-between gap-2">
      <span className={cn(micro, faint)}>{label}</span>
      <Pill tone={tone}>{tag}</Pill>
    </div>
  );
}

function Screen({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn(screen, className)}>{children}</div>;
}

const scenes = [
  /* ---------------------------------------------------- 1 · a design for you */
  function SceneDesign() {
    return (
      <Screen>
        <Head label="Home · draft" tag="Editing" tone="amber" />

        <div className={cn("rounded-[9px] border bg-[#f8f4ea] p-[6px]", hair)}>
          <div className="relative h-[28px] overflow-hidden rounded-[6px] bg-[#dde5d1]">
            <span className="absolute top-[6px] left-[6px] h-[4px] w-[26px] rounded-full bg-white/75" />
            <span className="absolute bottom-[6px] left-[6px] h-[3px] w-[42px] rounded-full bg-white/55" />
          </div>
          <p className="mt-[6px] text-[11px] leading-tight font-semibold text-ink-950">Selam Furniture</p>
          <p className="mt-[2px] text-[9px] leading-snug text-[#8b8577]">Warm pieces, made in Addis.</p>
        </div>

        <div className="mt-[6px] flex gap-[4px]">
          <span className="flex-1 rounded-[5px] bg-ink-950 py-[4px] text-center text-[9.5px] font-medium text-white">
            Book a visit
          </span>
          <span className={cn("flex-1 rounded-[5px] border py-[4px] text-center text-[9.5px] font-medium text-[#3a372f]", hair)}>
            Menu
          </span>
        </div>

        <div className={cn("mt-[6px] flex items-center justify-between border-t pt-[5px] text-[9px]", hair, faint)}>
          <span>6 sections</span>
          <span className="inline-flex items-center gap-[3px]">
            <span className="h-[3px] w-[3px] rounded-full bg-emerald-600" /> Saved
          </span>
        </div>
      </Screen>
    );
  },

  /* ------------------------------------------------------- 2 · phone first */
  function ScenePhone() {
    return (
      <div
        className="w-[140px] rounded-[19px] border border-[rgba(23,21,15,0.1)] bg-[#fffdfa] p-[5px]
          shadow-[0_1px_2px_rgba(23,21,15,0.05),0_18px_36px_-26px_rgba(23,21,15,0.45)]"
      >
        <div className="mx-auto mb-[5px] h-[3px] w-[26px] rounded-full bg-ink-950/12" />
        <div className={cn("overflow-hidden rounded-[14px] border", hair)}>
          <div className="relative h-[56px] bg-[#dde5d1]">
            <span className="absolute top-[6px] left-[6px] h-[4px] w-[22px] rounded-full bg-white/75" />
            <span className="absolute bottom-[6px] left-[6px] text-[9px] font-semibold text-[#3f5334]">Attikem</span>
          </div>
          <div className="p-[7px]">
            <p className="text-[11px] leading-tight font-semibold text-ink-950">Sofa · 24,000 ETB</p>
            <p className="mt-[2px] text-[8.5px] text-[#8b8577]">Delivery in Addis</p>
            <div className="mt-[6px] rounded-[5px] bg-[#25d366] py-[4px] text-center text-[9px] font-semibold text-white">
              Chat on WhatsApp
            </div>
          </div>
        </div>
      </div>
    );
  },

  /* ------------------------------------------------------------- 3 · chat */
  function SceneChat() {
    return (
      <Screen>
        <Head label="WhatsApp" tag="Online" tone="green" />

        <div className="space-y-[4px]">
          <p className={cn("w-[82%] rounded-[9px] rounded-bl-[3px] border bg-white px-[7px] py-[5px] text-[9.5px] leading-snug", hair, body)}>
            Selam! Do you deliver to Bole?
          </p>
          <p className="ml-auto w-[76%] rounded-[9px] rounded-br-[3px] bg-[#e2f5e9] px-[7px] py-[5px] text-[9.5px] leading-snug text-[#1f4a30]">
            Yes — today. 2,500 birr.
          </p>
        </div>

        <div className="mt-[6px] flex gap-[4px]">
          <span className="rounded-full bg-[#f2ede0] px-[7px] py-[3px] text-[9px] text-[#6f695c]">Price list</span>
          <span className="rounded-full bg-[#f2ede0] px-[7px] py-[3px] text-[9px] text-[#6f695c]">Location</span>
        </div>

        <div className={cn("mt-[7px] flex items-center gap-[4px] border-t pt-[6px]", hair)}>
          <span className={cn("flex-1 rounded-full bg-[#f8f5ec] px-[8px] py-[4px] text-[9px]", faint)}>Type a message</span>
          <span className="grid h-[17px] w-[17px] place-items-center rounded-full bg-[#25d366] text-white">
            <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
              <path d="M5 12h13M12 5l7 7-7 7" />
            </svg>
          </span>
        </div>
      </Screen>
    );
  },

  /* ----------------------------------------------------------- 4 · Google */
  function SceneGoogle() {
    return (
      <Screen>
        <div className={cn("flex items-center gap-[5px] rounded-full border bg-white px-[7px] py-[5px]", hair)}>
          <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="#2f56d6" strokeWidth="2.6" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.6-3.6" />
          </svg>
          <span className="truncate text-[9.5px] text-[#57534a]">furniture addis ababa</span>
        </div>

        <div className={cn("mt-[7px] rounded-[9px] border p-[7px]", hair)}>
          <div className="flex items-center gap-[5px]">
            <span className="grid h-[15px] w-[15px] shrink-0 place-items-center rounded-[4px] bg-[#eef1e7] text-[9px] font-bold text-[#3f5334]">
              A
            </span>
            <span className="truncate text-[9.5px] font-medium text-ink-950">Attikem Furni…</span>
            <Pill tone="green">Open</Pill>
          </div>

          <p className="mt-[4px] text-[11px] leading-tight font-medium text-[#2340b4]">Attikem Furniture · Addis Ababa</p>
          <p className="mt-[2px] truncate text-[9px] text-[#3d6b4c]">attikem-furniture.et</p>

          <div className="mt-[4px] flex items-center gap-[4px]">
            <span className="text-[9px] leading-none tracking-tight text-[#e0a11c]">★★★★★</span>
            <span className="text-[9px] text-[#8b8577]">4.9 · 112 reviews</span>
          </div>
        </div>
      </Screen>
    );
  },

  /* --------------------------------------------------------- 5 · bilingual */
  function SceneBilingual() {
    return (
      <Screen>
        <Head label="Homepage" tag="2 languages" tone="blue" />

        <div className="flex gap-[4px]">
          <span className="flex-1 rounded-[5px] bg-ink-950 py-[4px] text-center text-[9.5px] font-medium text-white">
            Aa English
          </span>
          <span className={cn("flex-1 rounded-[5px] border py-[4px] text-center text-[9.5px] font-medium text-[#3a372f]", hair)}>
            አማርኛ
          </span>
        </div>

        <div className={cn("mt-[7px] space-y-[3px] rounded-[7px] bg-[#f8f4ea] px-[7px] py-[6px]")}>
          <p className="text-[11px] leading-snug font-medium text-ink-950">A free prototype in 3 days.</p>
          <p className="font-ethiopic text-[11px] leading-snug text-[#6f695c]">ነጻ ናሙና በ3 ቀናት።</p>
        </div>

        <div className={cn("mt-[7px] flex items-center gap-[4px] border-t pt-[6px] text-[9px]", hair, faint)}>
          <span className="h-[3px] w-[3px] rounded-full bg-emerald-600" />
          Both versions stay in sync
        </div>
      </Screen>
    );
  },

  /* ------------------------------------------------------------- 6 · speed */
  function SceneSpeed() {
    return (
      <Screen>
        <Head label="Page speed" tag="0.9 s" tone="green" />

        <div className="flex items-center gap-[9px]">
          <div className="relative h-[44px] w-[44px] shrink-0">
            <svg viewBox="0 0 44 44" className="h-full w-full -rotate-90" aria-hidden>
              <circle cx="22" cy="22" r="18" fill="none" stroke="rgba(23,21,15,0.09)" strokeWidth="4" />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="#2f56d6"
                strokeWidth="4"
                strokeLinecap="round"
                pathLength={100}
                className="mu-ring"
              />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-[11px] font-semibold tabular-nums text-ink-950">99</span>
          </div>

          <div className="min-w-0">
            <p className="flex items-baseline gap-[3px]">
              <span className="text-[27px] leading-none font-semibold tracking-[-0.045em] tabular-nums text-ink-950">0.9</span>
              <span className="text-[9.5px] text-[#8b8577]">sec</span>
            </p>
            <p className="mt-[3px] text-[9px] text-[#8b8577]">on 3G, Addis</p>
          </div>
        </div>

        <div className={cn("mt-[8px] flex items-center justify-between border-t pt-[6px] text-[9px]", hair, faint)}>
          <span>LCP 0.8 s</span>
          <span>CLS 0.01</span>
          <span className="font-medium text-[#3d6b4c]">Fast</span>
        </div>
      </Screen>
    );
  },

  /* ------------------------------------------------------------- 7 · setup */
  function SceneSetup() {
    return (
      <Screen>
        <Head label="Setup" tag="Handled" tone="green" />

        <div className={cn("flex items-center gap-[5px] rounded-[8px] border bg-[#f9f6ee] px-[7px] py-[6px]", hair)}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#2f56d6" strokeWidth="2" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c3 3.6 3 14.4 0 18M12 3c-3 3.6-3 14.4 0 18" />
          </svg>
          <span className="truncate font-mono text-[9.5px] font-medium text-ink-950">yourbusiness.et</span>
          <span className="ml-auto h-[5px] w-[5px] shrink-0 rounded-full bg-emerald-500" />
        </div>

        <div className="mt-[6px] space-y-[5px]">
          {[
            { name: "SSL certificate", value: "Active" },
            { name: "Hosting", value: "Live" },
          ].map((row) => (
            <div key={row.name} className="flex items-center justify-between gap-2">
              <span className="text-[9.5px] text-[#3a372f]">{row.name}</span>
              <span className="inline-flex items-center gap-[3px] text-[9px] font-medium text-[#3d6b4c]">
                <span className="h-[3px] w-[3px] rounded-full bg-emerald-600" />
                {row.value}
              </span>
            </div>
          ))}
        </div>

        <div className={cn("mt-[7px] border-t pt-[6px] text-[9px]", hair, faint)}>You just approve it.</div>
      </Screen>
    );
  },

  /* ----------------------------------------------------------- 8 · updates */
  function SceneUpdates() {
    return (
      <Screen>
        <Head label="Updates" tag="Synced" tone="green" />

        <div className="space-y-[5px]">
          <div className="flex items-center gap-[6px]">
            <span className="grid h-[17px] w-[17px] shrink-0 place-items-center rounded-[5px] bg-[#f2ede0] text-[#5f5a4e]">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[9.5px] font-medium text-ink-950">Opening hours</span>
              <span className="block text-[8.5px] text-[#8b8577]">Closed on Sunday</span>
            </span>
            <span className="rounded-full bg-[#e7f1e5] px-[6px] py-[2px] text-[8.5px] font-medium text-[#3d6b4c]">Updated</span>
          </div>

          <div className="flex items-center gap-[6px]">
            <span className="grid h-[17px] w-[17px] shrink-0 place-items-center rounded-[5px] bg-[#f2ede0] text-[#5f5a4e]">
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M3 10.5 12 4l9 6.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />
              </svg>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[9.5px] font-medium text-ink-950">Sofa · price</span>
              <span className="block text-[8.5px] text-[#8b8577]">24,000 ETB</span>
            </span>
            <Pill tone="sand">2 min</Pill>
          </div>
        </div>

        <div className={cn("mt-[7px] flex items-center gap-[4px] border-t pt-[6px] text-[9px]", hair, faint)}>
          <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
            <path d="m4 20 4-1 10-10a2.8 2.8 0 0 0-4-4L4 15z" />
          </svg>
          You ask, we change it
        </div>
      </Screen>
    );
  },
];

/* ----------------------------------------------------------------- motion */

/**
 * The artwork comes alive once, when it first scrolls into view: the speed ring
 * draws itself in. Everything is visible by default — the "still" state is only
 * applied after mount, so a prerendered page, a slow connection or a browser
 * without IntersectionObserver can never show an empty frame.
 */
function useArtLive() {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState<boolean | null>(null);

  // Layout effect: the "parked" state is in place before the first paint, so
  // the ring never flashes full and then jumps back.
  useLayoutEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? false;
    const lite = document.documentElement.dataset.perf === "lite";
    if (!el || reduce || lite || typeof IntersectionObserver === "undefined") {
      setLive(true);
      return;
    }

    setLive(false);
    let settled = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        settled = true;
        setLive(true);
        io.disconnect();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    // If the observer never fires (an unusual embed, a hidden tab), stop waiting.
    const fallback = window.setTimeout(() => {
      if (!settled) setLive(true);
    }, 1600);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  return { ref, live };
}

export function FeatureArt({ index }: { index: number }) {
  const Scene = scenes[index % scenes.length];
  const { ref, live } = useArtLive();

  return (
    <div
      ref={ref}
      aria-hidden
      data-art-live={live === null ? undefined : live ? "true" : "false"}
      style={{
        background: "radial-gradient(130% 92% at 50% 0%, #fbf8f0 0%, #f0e9d9 48%, #e5dac3 100%)",
      }}
      className="media-frame h-full w-full rounded-[20px]"
    >
      <div className="grid h-full w-full place-items-center p-[6%]">
        <div className="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[3px] motion-reduce:transform-none">
          <Scene />
        </div>
      </div>
    </div>
  );
}
