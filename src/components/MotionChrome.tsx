import { useEffect, useState } from "react";
import { cn } from "../utils/cn";

/**
 * The two global flourishes that make the site feel managed rather than
 * assembled:
 *
 *  1. A hairline scroll-progress bar in the brand gradient, origin-left.
 *  2. A first-load veil: one breath of night navy with the sunrise mark and
 *     a sweeping light line. It never outstays its welcome — 250ms after
 *     `load` (or 900ms, whichever first) it dissolves, and it is skipped
 *     entirely for reduced motion.
 */
export function MotionChrome() {
  const [progress, setProgress] = useState(0);
  const [veil, setVeil] = useState(() => {
    if (typeof window === "undefined") return false;
    return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [veilGone, setVeilGone] = useState(false);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!veil) {
      const id = window.setTimeout(() => setVeilGone(true), 600);
      return () => window.clearTimeout(id);
    }
    const done = () => setVeil(false);
    const hard = window.setTimeout(done, 900);
    if (document.readyState === "complete") {
      const id = window.setTimeout(done, 250);
      return () => {
        window.clearTimeout(hard);
        window.clearTimeout(id);
      };
    }
    window.addEventListener("load", done, { once: true });
    return () => {
      window.clearTimeout(hard);
      window.removeEventListener("load", done);
    };
  }, [veil]);

  return (
    <>
      {/* scroll progress */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2.5px] origin-left bg-gradient-to-r from-accent-400 via-accent-500 to-accent-700"
        style={{ transform: `scaleX(${progress})` }}
      />

      {/* first-load veil */}
      {!veilGone && veil && (
        <div
          aria-hidden
          className={cn(
            "fixed inset-0 z-[80] grid place-items-center bg-night transition-opacity duration-500 ease-out",
            !veil && "opacity-0",
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 55% at 50% 42%, rgba(47,107,255,0.3), transparent 65%), radial-gradient(120% 90% at 50% 130%, rgba(48,36,92,0.5), transparent 55%)",
            }}
          />
          <div className="relative flex flex-col items-center">
            <svg viewBox="0 0 64 64" className="veil-pulse h-20 w-20 sm:h-24 sm:w-24">
              <defs>
                <linearGradient id="veil-tile" x1="0.12" y1="0.04" x2="0.9" y2="0.96">
                  <stop offset="0" stopColor="#3d7bff" />
                  <stop offset="0.45" stopColor="#2f6bff" />
                  <stop offset="1" stopColor="#1743c4" />
                </linearGradient>
                <clipPath id="veil-above">
                  <rect width="64" height="40" />
                </clipPath>
              </defs>
              <rect width="64" height="64" rx="15" fill="url(#veil-tile)" />
              <circle cx="32" cy="37" r="10.5" fill="#ffffff" clipPath="url(#veil-above)" />
              <rect x="11" y="36.5" width="42" height="3.8" rx="1.9" fill="#ffffff" />
              <rect x="17" y="44.5" width="30" height="3.8" rx="1.9" fill="#ffffff" opacity="0.78" />
              <rect x="23.5" y="52" width="17" height="3.8" rx="1.9" fill="#ffffff" opacity="0.55" />
            </svg>
            <p className="mt-6 text-[13px] font-bold uppercase tracking-[0.42em] text-white/85">Firstform</p>
            <div className="mt-4 h-px w-44 overflow-hidden bg-white/10">
              <div className="veil-bar h-full w-2/5" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
