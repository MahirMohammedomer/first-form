/**
 * Cheap device-capability check.
 *
 * On a low-end phone — few cores, little memory, or a no-GPU / reduced-motion
 * setting — the decorative layer is dropped: no backdrop blur, no drifting
 * parallax, no infinite looping animation. The page looks the same, it just
 * stops asking a weak GPU to composite full-screen effects while you scroll.
 */
export function isLiteDevice(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return true;
  } catch {
    /* older browsers */
  }
  const cores = navigator.hardwareConcurrency ?? 8;
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const saveData = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (cores > 0 && cores <= 4) return true;
  if (typeof memory === "number" && memory <= 4) return true;
  if (saveData?.saveData) return true;
  if (saveData?.effectiveType && /^(slow-)?2g$/.test(saveData.effectiveType)) return true;
  return false;
}

/** Applies `data-perf="lite"` before React mounts, so CSS can react immediately. */
export function applyPerfMode(): void {
  const root = document.documentElement;
  root.dataset.perf = isLiteDevice() ? "lite" : "full";
  root.dataset.lite = root.dataset.perf;
}
