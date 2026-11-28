import { cn } from "../../utils/cn";

/**
 * MagicUI-style border beam: a light arc that travels around the border of a
 * rounded, relatively-positioned container. The parent needs `relative overflow-hidden`.
 */
export function BorderBeam({
  size = 220,
  duration = 9,
  delay = 0,
  colorFrom = "#e8a33d",
  colorTo = "#be4429",
  className,
}: {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent",
        "[mask-clip:padding-box,border-box] [mask-composite:intersect]",
        "[mask-image:linear-gradient(transparent,transparent),linear-gradient(#000,#000)]",
        className,
      )}
    >
      <div
        className="border-beam absolute aspect-square bg-gradient-to-l from-transparent to-transparent"
        style={{
          width: size,
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          backgroundImage: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
          ["--beam-duration" as string]: `${duration}s`,
          ["--beam-delay" as string]: `${delay}s`,
        }}
      />
    </div>
  );
}
