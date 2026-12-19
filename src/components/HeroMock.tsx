/**
 * The hero's signature artwork: the fictional "Selam Furniture" site Firstform
 * would ship, presented the way a launched business actually looks — a
 * browser window on their photography, with the proof a real business cares
 * about floating around it: the #1 Google result, the 90-day order number,
 * and a WhatsApp order ping.
 *
 * Everything is drawn in code plus one generated illustration, decorative and
 * aria-hidden — the headline beside it carries the real content. "Made-up
 * data" is the point: nothing here pretends to be a client.
 */

export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.23 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
    </svg>
  );
}

function Sparkline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 34" className={className} aria-hidden fill="none">
      <path d="M2 29c9-1 12-10 20-13 7-2.6 9-9 18-11 8-1.8 10-6 16-8 9-3 17-1 21-7" stroke="#6ea0ff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.35" transform="translate(0 3)" />
      <path d="M2 27c9-1 12-10 20-13 7-2.6 9-9 18-11 8-1.8 10-6 16-8 9-3 17-1 37-5" stroke="#8ab0ff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="94" cy="-0.4" r="2.6" fill="#8ab0ff" transform="translate(0 4)" />
    </svg>
  );
}

export function HeroMock() {
  return (
    <div className="relative mx-auto w-full max-w-[880px] select-none" aria-hidden="true">
      {/* ------------------------------------------------ browser window */}
      <div className="relative overflow-hidden rounded-[16px] bg-[#0d1526] text-left shadow-[0_2px_0_rgb(13_21_38/0.06),0_30px_70px_-25px_rgb(13_21_38/0.55),0_90px_140px_-60px_rgb(13_21_38/0.5)] ring-1 ring-black/25 sm:rounded-[22px]">
        {/* macOS title bar */}
        <div className="flex items-center gap-2 border-b border-white/8 bg-[#131c31] px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] sm:h-3 sm:w-3" />
          </span>
          <span className="mx-auto flex h-6.5 min-w-0 items-center justify-center gap-1.5 rounded-md bg-white/[0.07] px-3 ring-1 ring-white/10 sm:h-7 sm:w-64 sm:px-4">
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="8" height="5.6" rx="1.4" />
              <path d="M4 5V3.8a2 2 0 0 1 4 0V5" />
            </svg>
            <span className="truncate text-[10.5px] font-medium text-white/80 sm:text-[11.5px]">selamfurniture.et</span>
          </span>
          <span className="hidden h-4 w-4 sm:block" />
        </div>

        {/* the launched site — full-bleed photography, real business chrome */}
        <div className="relative h-[300px] overflow-hidden sm:h-[400px] lg:h-[440px]">
          <img
            src="/art/room-selam.webp"
            alt=""
            width={720}
            height={900}
            loading="eager"
            draggable={false}
            className="absolute inset-0 h-full w-full object-cover object-[58%_28%]"
          />
          {/* legibility scrims */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-transparent" />

          {/* site nav */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex min-w-0 items-center gap-2">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-gradient-to-br from-[#e8b476] to-[#8a5a2a] text-[12px] font-black text-[#fff4e0] sm:h-7 sm:w-7 sm:text-sm">S</span>
              <span className="truncate text-[11px] font-bold tracking-tight text-white/95 sm:text-[13px]">Selam Furniture</span>
            </div>
            <div className="flex shrink-0 items-center gap-3 sm:gap-4">
              <span className="hidden text-[9.5px] font-medium text-white/75 sm:block">Showroom</span>
              <span className="hidden text-[9.5px] font-medium text-white/75 sm:block">Catalogue</span>
              <span className="rounded-full border border-white/35 bg-white/10 px-2.5 py-1 text-[8.5px] font-semibold text-white backdrop-blur-sm sm:px-3 sm:text-[9.5px]">Book a visit</span>
            </div>
          </div>

          {/* rating chip, top-right on the photo */}
          <div className="absolute top-11 right-3 inline-flex items-center gap-1.5 rounded-full bg-black/55 py-1 pr-2.5 pl-2 backdrop-blur-md ring-1 ring-white/20 sm:top-14 sm:right-5 sm:py-1.5 sm:pr-3 sm:pl-2.5">
            <span className="text-[10px] leading-none text-amber-300 sm:text-[12px]">★★★★★</span>
            <span className="text-[8.5px] font-semibold text-white/90 sm:text-[10px]">4.9 · 112 reviews</span>
          </div>

          {/* headline + CTA over the photo */}
          <div className="absolute bottom-0 left-0 max-w-[75%] px-4 pb-4 sm:max-w-[60%] sm:px-6 sm:pb-6">
            <p className="text-[7.5px] font-bold uppercase tracking-[0.22em] text-[#ffd9a8] sm:text-[9px]">Addis Ababa · Est. 1998</p>
            <p className="mt-1 text-[19px] leading-[1.04] font-extrabold tracking-[-0.02em] text-white sm:mt-2 sm:text-[30px]">
              Solid wood.<br />Made in Addis.<br />
              <span className="text-[#9cc0ff]">Found on Google.</span>
            </p>
            <div className="mt-2 flex items-center gap-2 sm:mt-3.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[8px] font-bold text-[#131c31] sm:gap-2 sm:px-4 sm:py-1.5 sm:text-[10.5px]">
                <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 text-[#25d366] sm:h-3.5 sm:w-3.5" fill="currentColor"><path d="M13.4 2.6A7.6 7.6 0 0 0 2.7 11L2 14l3.1-.8a7.6 7.6 0 1 0 8.3-10.6Zm-5.3 10a5.5 5.5 0 0 1-3.6-1.3l-.3-.2-1.9.5.5-1.8-.2-.3a5.5 5.5 0 1 1 5.5 3.1Z"/></svg>
                Chat on WhatsApp
              </span>
              <span className="hidden text-[9.5px] font-semibold text-white/85 underline underline-offset-2 decoration-white/40 sm:inline">Browse catalogue →</span>
            </div>
          </div>
        </div>
      </div>

      {/* --------------- floating proof cards (hidden on small screens) */}

      {/* #1 on Google */}
      <div style={{ animationDuration: "7.4s", animationDelay: "0.2s" }} className="float absolute top-[17%] -right-1 z-10 hidden w-52 rounded-2xl bg-white p-3 text-left shadow-[0_2px_0_rgb(13_21_38/0.05),0_22px_44px_-18px_rgb(13_21_38/0.6)] ring-1 ring-black/10 transition-transform duration-500 hover:-translate-y-1 md:block xl:-right-9 xl:w-56">
        <div className="flex items-center gap-2">
          <GoogleG className="h-5 w-5 shrink-0" />
          <div className="min-w-0">
            <p className="truncate text-[10.5px] font-bold leading-tight text-[#202124]">Selam Furniture</p>
            <p className="truncate text-[9px] text-[#0f7b34]">selamfurniture.et</p>
          </div>
        </div>
        <p className="mt-2 border-t border-black/8 pt-2 text-[13px] leading-snug font-bold tracking-tight text-[#202124]">
          #1 for “furniture in Addis Ababa”
        </p>
        <p className="mt-1 flex items-center gap-1 text-[9px] font-semibold text-emerald-700">
          <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6.5 5 9.2 10 3" /></svg>
          Organic · Position 1 · 3 months after launch
        </p>
      </div>

      {/* +240% orders with sparkline */}
      <div style={{ animationDuration: "8.8s", animationDelay: "1.2s" }} className="float absolute top-[38%] -left-1 z-10 hidden w-44 rounded-2xl border border-white/12 bg-night/92 p-3 text-left shadow-[0_24px_48px_-18px_rgb(13_21_38/0.8)] backdrop-blur-md md:block xl:-left-12 xl:w-48">
        <p className="text-[8px] font-bold uppercase tracking-[0.2em] text-white/45">Orders · 90 days</p>
        <p className="mt-0.5 text-[30px] leading-none font-extrabold tracking-tight text-white">
          +240<span className="text-accent-300">%</span>
        </p>
        <Sparkline className="mt-1.5 h-7 w-full" />
        <p className="mt-1 text-[8.5px] font-medium leading-snug text-white/55">vs. their old social-only setup</p>
      </div>

      {/* WhatsApp order ping */}
      <div style={{ animationDuration: "6.6s", animationDelay: "2s" }} className="float absolute bottom-[9%] right-[10%] z-10 hidden w-60 rotate-[1.2deg] rounded-2xl bg-white p-2.5 text-left shadow-[0_2px_0_rgb(13_21_38/0.05),0_22px_46px_-16px_rgb(13_21_38/0.65)] ring-1 ring-black/10 lg:block">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#25d366]">
            <svg viewBox="0 0 16 16" className="h-4 w-4 text-white" fill="currentColor"><path d="M13.4 2.6A7.6 7.6 0 0 0 2.7 11L2 14l3.1-.8a7.6 7.6 0 1 0 8.3-10.6Zm-5.3 10a5.5 5.5 0 0 1-3.6-1.3l-.3-.2-1.9.5.5-1.8-.2-.3a5.5 5.5 0 1 1 5.5 3.1Z"/></svg>
          </span>
          <div className="min-w-0">
            <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-ink-400">WhatsApp · 2 min ago</p>
            <p className="mt-0.5 truncate text-[11px] font-bold leading-snug text-ink-950">Meron: “Is the Tana chair in stock?”</p>
            <p className="text-[8.5px] font-medium text-emerald-700">Quoted 54,000 ETB · Order placed</p>
          </div>
        </div>
      </div>
    </div>
  );
}
