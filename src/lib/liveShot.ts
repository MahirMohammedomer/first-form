import { useEffect, useRef, useState, type SyntheticEvent } from "react";

/**
 * Live captures of the client sites, as the owner wants them: the picture in
 * the carousel is the real site, taken today, not a mock-up.
 *
 * mShots is first because it is the fastest of the two. While it is still
 * rendering it answers with a tiny "generating" placeholder, so a capture that
 * comes back under 520px wide is retried a couple of times instead of being
 * painted. If mShots fails outright we fall back to thum.io, and if both give
 * up the caller keeps whatever it was already showing (our poster).
 */
const mshots = (url: string, width: number, bust: number) =>
  `https://s0.wp.com/mshots/v1/${encodeURIComponent(url)}?w=${width}&vpw=1280&vph=900${bust ? `&r=${bust}` : ""}`;

const thum = (url: string, width: number) =>
  `https://image.thum.io/get/width/${width}/crop/740/noanimate/${url}`;

export type ShotStatus = "loading" | "ready" | "failed";

export function useLiveShot(url: string, width = 600) {
  const sources = [(bust: number) => mshots(url, width, bust), () => thum(url, width)];
  const [srcIdx, setSrcIdx] = useState(0);
  const [bust, setBust] = useState(0);
  const [status, setStatus] = useState<ShotStatus>("loading");
  const retries = useRef(0);
  const timer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const src = srcIdx < sources.length ? sources[srcIdx](bust) : null;

  const onError = () => {
    if (srcIdx + 1 < sources.length) {
      setSrcIdx((index) => index + 1);
      setStatus("loading");
    } else {
      setStatus("failed");
    }
  };

  const onLoad = (event: SyntheticEvent<HTMLImageElement>) => {
    const img = event.currentTarget;
    // Still generating: try again shortly instead of showing the placeholder.
    if (srcIdx === 0 && img.naturalWidth < 520 && retries.current < 3) {
      retries.current += 1;
      timer.current = window.setTimeout(() => setBust(Date.now()), 2600);
      return;
    }
    if (img.naturalWidth < 200) {
      onError();
      return;
    }
    setStatus("ready");
  };

  return { src, status, onLoad, onError };
}
