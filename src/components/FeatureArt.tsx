import type { ReactNode } from "react";
import { cn } from "../utils/cn";

/**
 * The eight feature pictures, drawn in code.
 *
 * Each one is a small, deliberate UI scene in the site's palette (sage paper,
 * white cards, ink type, one blue accent). They are decorative — the card title
 * and paragraph carry the meaning — so the wrapper is aria-hidden.
 *
 * The owner can replace any of them with an uploaded image or video from the
 * dashboard; when that happens the site renders the upload instead.
 */

const frame = "relative h-full w-full overflow-hidden";

function Browser({ className, children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={cn("rounded-[10px] bg-white shadow-[0_10px_24px_-14px_rgba(10,10,11,0.35)] ring-1 ring-ink-900/8", className)}>
      <div className="flex items-center gap-1 border-b border-ink-900/6 px-2 py-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-ink-900/15" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink-900/10" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink-900/10" />
        <span className="ml-2 h-1.5 w-10 rounded-full bg-ink-900/6" />
      </div>
      {children}
    </div>
  );
}

function SceneCustom() {
  return (
    <div className={cn(frame, "p-[9%]")}>
      <div className="absolute inset-x-[10%] top-[13%] bottom-[16%]">
        <Browser className="h-full">
          <div className="flex h-full flex-col gap-[6%] p-[6%]">
            <div className="h-[34%] rounded-[6px] bg-[#cfd9c4]" />
            <div className="h-1.5 w-[70%] rounded-full bg-ink-900/18" />
            <div className="h-1.5 w-[45%] rounded-full bg-ink-900/10" />
            <div className="mt-auto flex items-center gap-1.5">
              <span className="h-4 w-12 rounded-full bg-accent-600" />
              <span className="h-4 w-9 rounded-full bg-ink-900/8" />
            </div>
          </div>
        </Browser>
      </div>

      {/* swatch stack */}
      <div className="absolute right-[6%] bottom-[10%] h-[26%] w-[13%] rotate-[8deg] rounded-[6px] bg-white shadow-[0_8px_18px_-12px_rgba(10,10,11,0.4)] ring-1 ring-ink-900/8">
        <span className="absolute inset-x-1 top-1 h-[26%] rounded-[3px] bg-[#cfd9c4]" />
        <span className="absolute inset-x-1 top-[38%] h-[24%] rounded-[3px] bg-accent-600/85" />
        <span className="absolute inset-x-1 bottom-1 h-[24%] rounded-[3px] bg-ink-900/80" />
      </div>

      {/* cursor */}
      <svg className="absolute bottom-[22%] left-[26%] h-4 w-4 text-ink-950" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M5 3l14 8-6 1.5L10 19z" />
      </svg>
    </div>
  );
}

function SceneMobile() {
  return (
    <div className={cn(frame, "flex items-center justify-center gap-[6%] p-[8%]")}>
      {/* tablet outline */}
      <div className="hidden h-[72%] w-[34%] -rotate-3 rounded-[10px] border border-dashed border-ink-900/25 sm:block">
        <div className="mx-auto mt-[12%] h-1.5 w-[60%] rounded-full bg-ink-900/12" />
        <div className="mx-auto mt-2 h-1.5 w-[40%] rounded-full bg-ink-900/8" />
      </div>

      {/* phone */}
      <div className="relative h-[86%] w-[38%] min-w-[92px] rounded-[16px] bg-white p-[6%] shadow-[0_14px_28px_-16px_rgba(10,10,11,0.45)] ring-1 ring-ink-900/10">
        <span className="absolute left-1/2 top-[5%] h-1 w-6 -translate-x-1/2 rounded-full bg-ink-900/15" />
        <div className="mt-[22%] h-[30%] rounded-[6px] bg-[#cfd9c4]" />
        <div className="mt-[8%] h-1.5 w-[85%] rounded-full bg-ink-900/18" />
        <div className="mt-1.5 h-1.5 w-[55%] rounded-full bg-ink-900/10" />
        <div className="mt-auto pt-[10%]">
          <span className="block h-5 w-full rounded-full bg-[#25d366]" />
        </div>
      </div>
    </div>
  );
}

function SceneChat() {
  return (
    <div className={cn(frame, "p-[10%]")}>
      <div className="flex h-full flex-col justify-between">
        <div className="flex flex-col gap-2">
          <div className="w-[64%] self-start rounded-[12px] rounded-bl-[4px] bg-white px-3 py-2 shadow-[0_8px_16px_-14px_rgba(10,10,11,0.5)] ring-1 ring-ink-900/6">
            <div className="h-1.5 w-full rounded-full bg-ink-900/14" />
            <div className="mt-1.5 h-1.5 w-[62%] rounded-full bg-ink-900/10" />
          </div>
          <div className="w-[56%] self-end rounded-[12px] rounded-br-[4px] bg-[#dff6e6] px-3 py-2 ring-1 ring-[#25d366]/25">
            <div className="h-1.5 w-full rounded-full bg-[#25d366]/45" />
            <div className="mt-1.5 h-1.5 w-[48%] rounded-full bg-[#25d366]/30" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex h-8 flex-1 items-center gap-1.5 rounded-full bg-white px-3 ring-1 ring-ink-900/8">
            <div className="h-1.5 w-[46%] rounded-full bg-ink-900/10" />
          </div>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#25d366] text-white">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
              <path d="m4 12 16-8-6 16-3-7z" />
            </svg>
          </span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-[#2aabee] text-white">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M21 4 3 11l6 2 2 6z" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

function SceneGoogle() {
  return (
    <div className={cn(frame, "flex flex-col justify-center gap-3 p-[10%]")}>
      <div className="flex h-8 items-center gap-2 rounded-full bg-white px-3 ring-1 ring-ink-900/8 shadow-[0_6px_14px_-12px_rgba(10,10,11,0.5)]">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#2f56d6" strokeWidth="2.4" aria-hidden>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <div className="h-1.5 w-[52%] rounded-full bg-ink-900/12" />
      </div>

      <div className="flex items-center gap-2.5 rounded-[10px] bg-white p-2.5 ring-1 ring-ink-900/8">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] bg-[#e8efe0] text-ink-900">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
            <circle cx="12" cy="10" r="2.4" />
          </svg>
        </div>
        <div className="min-w-0 flex-1">
          <div className="h-1.5 w-[58%] rounded-full bg-ink-900/16" />
          <div className="mt-1.5 flex gap-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-amber-400" />
            ))}
          </div>
        </div>
        <span className="rounded-full bg-emerald-500/12 px-2 py-0.5 text-[9px] font-semibold text-emerald-700">Open</span>
      </div>
    </div>
  );
}

function SceneBilingual() {
  return (
    <div className={cn(frame, "flex items-center justify-center gap-3 p-[9%]")}>
      <div className="flex h-[62%] w-[38%] -rotate-2 flex-col items-center justify-center rounded-[10px] bg-white shadow-[0_10px_22px_-16px_rgba(10,10,11,0.45)] ring-1 ring-ink-900/8">
        <span className="text-[clamp(18px,3.4vw,30px)] leading-none font-semibold tracking-tight text-ink-950">Aa</span>
        <span className="mt-2 h-1 w-8 rounded-full bg-ink-900/12" />
      </div>

      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink-950 text-white shadow-soft">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
          <path d="M4 8h13l-3-3M20 16H7l3 3" />
        </svg>
      </span>

      <div className="flex h-[62%] w-[38%] rotate-2 flex-col items-center justify-center rounded-[10px] bg-[#e8efe0] ring-1 ring-ink-900/8">
        <span className="font-ethiopic text-[clamp(16px,3.2vw,28px)] leading-none font-semibold text-ink-950">አማ</span>
        <span className="mt-2 h-1 w-8 rounded-full bg-ink-900/12" />
      </div>
    </div>
  );
}

function SceneSpeed() {
  return (
    <div className={cn(frame, "flex items-center justify-center p-[10%]")}>
      <svg viewBox="0 0 120 70" className="h-[70%] w-full max-w-[160px]" aria-hidden>
        <path d="M10 62a50 50 0 0 1 100 0" fill="none" stroke="rgba(10,10,11,0.10)" strokeWidth="8" strokeLinecap="round" />
        <path d="M10 62a50 50 0 0 1 62-48" fill="none" stroke="#2f56d6" strokeWidth="8" strokeLinecap="round" />
        <circle cx="60" cy="62" r="4" fill="#0a0a0b" />
        <path d="M60 62 88 30" stroke="#0a0a0b" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <div className="absolute bottom-[12%] flex items-baseline gap-1">
        <span className="font-mono text-[clamp(13px,2.6vw,20px)] font-semibold text-ink-950">0.9</span>
        <span className="text-[10px] font-medium tracking-wide text-ink-400 uppercase">sec</span>
      </div>
      <svg className="absolute top-[12%] right-[12%] h-5 w-5 text-amber-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M13 2 4 14h6l-1 8 9-12h-6z" />
      </svg>
    </div>
  );
}

function SceneSetup() {
  return (
    <div className={cn(frame, "flex flex-col items-center justify-center gap-2.5 p-[10%]")}>
      <div className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 ring-1 ring-ink-900/8">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
        <span className="font-mono text-[10px] font-medium text-ink-700">yourbusiness.et</span>
      </div>

      <div className="flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-white text-ink-800 ring-1 ring-ink-900/8">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="4" y="10" width="16" height="10" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
        </span>
        <span className="h-px w-6 bg-ink-900/15" />
        <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-white text-ink-800 ring-1 ring-ink-900/8">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <rect x="3" y="4" width="18" height="7" rx="2" />
            <rect x="3" y="13" width="18" height="7" rx="2" />
            <path d="M7 7.5h.01M7 16.5h.01" />
          </svg>
        </span>
        <span className="h-px w-6 bg-ink-900/15" />
        <span className="grid h-8 w-8 place-items-center rounded-[8px] bg-ink-950 text-white">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3c3 3.5 3 14 0 18M12 3c-3 3.5-3 14 0 18" />
          </svg>
        </span>
      </div>

      <div className="flex gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-ink-900/20" />
        ))}
      </div>
    </div>
  );
}

function SceneUpdates() {
  return (
    <div className={cn(frame, "flex flex-col justify-center gap-3 p-[12%]")}>
      {[
        { on: true, w: "62%" },
        { on: false, w: "44%" },
      ].map((row, i) => (
        <div key={i} className="flex items-center justify-between gap-3 rounded-full bg-white px-3 py-2 ring-1 ring-ink-900/8">
          <div className="flex-1">
            <span className="block h-1.5 rounded-full bg-ink-900/14" style={{ width: row.w }} />
            <span className="mt-1.5 block h-1 w-[26%] rounded-full bg-ink-900/8" />
          </div>
          <span
            className={cn(
              "relative h-4 w-7 shrink-0 rounded-full transition-colors",
              row.on ? "bg-[#25d366]" : "bg-ink-900/15",
            )}
          >
            <span
              className={cn(
                "absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm",
                row.on ? "right-0.5" : "left-0.5",
              )}
            />
          </span>
        </div>
      ))}

      <div className="flex items-center gap-2 px-1">
        <span className="h-1 flex-1 rounded-full bg-ink-900/10">
          <span className="block h-1 w-[46%] rounded-full bg-accent-600" />
        </span>
        <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-ink-800 ring-1 ring-ink-900/10">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m4 20 4-1 10-10a2.8 2.8 0 0 0-4-4L4 15z" />
          </svg>
        </span>
      </div>
    </div>
  );
}

const scenes = [SceneCustom, SceneMobile, SceneChat, SceneGoogle, SceneBilingual, SceneSpeed, SceneSetup, SceneUpdates];

export function FeatureArt({ index }: { index: number }) {
  const Scene = scenes[index % scenes.length];
  return (
    <div
      aria-hidden
      style={{
        background:
          "radial-gradient(130% 110% at 50% -10%, #f6f8f0 0%, #e9efe1 48%, #dfe7d4 100%)",
      }}
      className="media-frame h-full w-full rounded-[20px]"
    >
      <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
        <Scene />
      </div>
    </div>
  );
}
