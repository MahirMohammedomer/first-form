import { useEffect, useRef } from "react";
import { isLiteDevice } from "./perf";

/**
 * A tiny shared scroll-parallax engine.
 *
 * Every registered element gets two CSS variables (`--ff-px` / `--ff-py`) which
 * the `.ff-parallax` class turns into a transform. One passive scroll listener
 * drives every element through a single rAF tick, so adding more parallax
 * layers costs nothing extra and never fights React's render loop.
 *
 * Rules of thumb used on this site:
 *   ±10–24px  small decorative drift (cards, images inside a frame)
 *   ±40–70px  big hero / footer artwork
 * Elements are translated around their own centre, so they sit exactly at rest
 * when they are in the middle of the viewport.
 */

type Axis = "x" | "y";

interface Item {
  el: HTMLElement;
  speed: number;
  axis: Axis;
}

const items = new Set<Item>();
let frame = 0;
let bound = false;
let reduced = false;

function measure() {
  frame = 0;
  const vh = window.innerHeight || 0;
  if (!vh) return;

  for (const item of items) {
    const rect = item.el.getBoundingClientRect();
    if (!rect.height) continue;
    // Skip anything far outside the viewport — no point writing styles for it.
    if (rect.bottom < -240 || rect.top > vh + 240) continue;

    const centre = rect.top + rect.height / 2;
    const span = vh / 2 + rect.height / 2;
    const progress = Math.max(-1, Math.min(1, (centre - vh / 2) / span));
    const offset = (-progress * item.speed).toFixed(2);

    if (item.axis === "x") item.el.style.setProperty("--ff-px", `${offset}px`);
    else item.el.style.setProperty("--ff-py", `${offset}px`);
  }
}

function schedule() {
  if (frame) return;
  frame = window.requestAnimationFrame(measure);
}

function bind() {
  if (bound) return;
  bound = true;
  reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  if (reduced) return;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
}

/** Attach to a wrapper element; it will drift as the page scrolls. */
export function useParallax<T extends HTMLElement = HTMLDivElement>(speed = 24, axis: Axis = "y") {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    if (isLiteDevice()) return;

    const el = ref.current;
    if (!el) return;
    bind();
    if (reduced) return;

    el.classList.add("ff-parallax");
    const item: Item = { el, speed, axis };
    items.add(item);
    schedule();

    return () => {
      items.delete(item);
      el.classList.remove("ff-parallax");
      el.style.removeProperty("--ff-px");
      el.style.removeProperty("--ff-py");
    };
  }, [speed, axis]);

  return ref;
}
