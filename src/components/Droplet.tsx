/**
 * The Firstform "drop" — a sunset-gradient droplet used as the warm-up accent
 * across the redesigned site: hero artwork, the live-status emblem and the
 * closing band. Pure vector, so it stays razor sharp at any size.
 */

/** The droplet itself, with a glossy highlight. */
export function DropletMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 120 132" className={className} role={title ? "img" : "presentation"} aria-label={title} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id="ff-drop-body" x1="0.15" y1="0.1" x2="0.85" y2="1">
          <stop offset="0" stopColor="#8ab0ff" />
          <stop offset="0.45" stopColor="#2f6bff" />
          <stop offset="1" stopColor="#1743c4" />
        </linearGradient>
        <radialGradient id="ff-drop-gloss" cx="0.38" cy="0.34" r="0.5">
          <stop offset="0" stopColor="#dbe9ff" stopOpacity="0.95" />
          <stop offset="0.55" stopColor="#dbe9ff" stopOpacity="0.18" />
          <stop offset="1" stopColor="#dbe9ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path
        fill="url(#ff-drop-body)"
        d="M60 6C74.5 30.2 96 54.4 96 82a36 36 0 0 1-72 0C24 54.4 45.5 30.2 60 6Z"
      />
      <path
        fill="url(#ff-drop-gloss)"
        d="M60 6C74.5 30.2 96 54.4 96 82a36 36 0 0 1-72 0C24 54.4 45.5 30.2 60 6Z"
      />
      <ellipse cx="47" cy="72" rx="10.5" ry="16" fill="#fff" opacity="0.38" transform="rotate(-14 47 72)" />
    </svg>
  );
}

/** Droplet nested in breathing halo rings — the "your business, online" emblem. */
export function DropletHalo({ className, icon }: { className?: string; icon?: React.ReactNode }) {
  return (
    <span className={`relative inline-grid place-items-center ${className ?? ""}`} aria-hidden>
      <span className="halo absolute h-24 w-24 rounded-full border border-[#ffb37a]/60 sm:h-28 sm:w-28" />
      <span className="halo absolute h-24 w-24 rounded-full border border-[#ffb37a]/45 sm:h-28 sm:w-28" style={{ animationDelay: "0.9s" }} />
      <span className="halo absolute h-24 w-24 rounded-full border border-[#ffe6cd]/55 sm:h-28 sm:w-28" style={{ animationDelay: "1.8s" }} />
      <span className="relative grid h-16 w-16 place-items-center rounded-full bg-night shadow-[0_18px_40px_-12px_rgb(13_21_38/0.55)] sm:h-[4.5rem] sm:w-[4.5rem]">
        {icon ?? <DropletMark className="h-9 w-9" />}
      </span>
    </span>
  );
}
