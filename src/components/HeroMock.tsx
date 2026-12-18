/**
 * The hero's signature artwork: a made-up macOS Safari window showing the
 * fictional "Selam Furniture" site Firstform would draft from a WhatsApp
 * brief, plus the small Firstform build-console panel that flies in beside it.
 *
 * Everything here is drawn in code (plus one generated room illustration),
 * decorative, and aria-hidden — the real content lives in the headline beside
 * it. "Made-up data" is the point: nothing here pretends to be a client.
 */

function Armchair({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M10 22a6 6 0 0 1 12 0v4h20v-4a6 6 0 0 1 12 0v10a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6V22Z"
        opacity="0.92"
      />
      <path fill="currentColor" d="M14 18a8 8 0 0 1 8-8h20a8 8 0 0 1 8 8v6H14v-6Z" opacity="0.72" />
      <rect x="12" y="38" width="5" height="6" rx="1.6" fill="currentColor" opacity="0.8" />
      <rect x="47" y="38" width="5" height="6" rx="1.6" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

const PRODUCTS = [
  { name: "Leather armchair", price: "18,500 ETB", tone: "#e8b48a", chair: "#a8542a" },
  { name: "Walnut sideboard", price: "32,000 ETB", tone: "#d9c3a3", chair: "#7a5230" },
  { name: "3-seat sofa", price: "54,000 ETB", tone: "#efcfb4", chair: "#c98a5a" },
];

function StatusRow({ icon, label, meta }: { icon: "done" | "doing" | "next"; label: string; meta?: string }) {
  return (
    <li className="flex items-center gap-2.5">
      {icon === "done" && (
        <span className="grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-emerald-500/90 text-white">
          <svg viewBox="0 0 10 8" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M1 4.2 3.6 6.8 9 1.2" />
          </svg>
        </span>
      )}
      {icon === "doing" && (
        <span className="grid h-4.5 w-4.5 shrink-0 place-items-center">
          <svg viewBox="0 0 18 18" className="h-4 w-4 animate-spin text-accent-500" style={{ animationDuration: "1.1s" }} fill="none">
            <circle cx="9" cy="9" r="7.2" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.4" />
            <path d="M9 1.8a7.2 7.2 0 0 1 6.9 5.4" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </span>
      )}
      {icon === "next" && <span className="h-4.5 w-4.5 shrink-0 rounded-full border-[1.6px] border-ink-300" />}
      <span className={`min-w-0 flex-1 truncate text-[11.5px] leading-snug ${icon === "next" ? "text-ink-400" : "text-ink-800"}`}>{label}</span>
      {meta && <span className="shrink-0 font-mono text-[10px] tabular-nums text-ink-400">{meta}</span>}
    </li>
  );
}

export function HeroMock() {
  return (
    <div className="relative mx-auto w-full max-w-[880px] select-none" aria-hidden="true">
      {/* ------------------------------------------------ browser window */}
      <div className="relative overflow-hidden rounded-[16px] bg-paper text-left shadow-[0_2px_0_rgb(13_21_38/0.06),0_30px_70px_-25px_rgb(13_21_38/0.55),0_90px_140px_-60px_rgb(13_21_38/0.5)] ring-1 ring-black/15 sm:rounded-[22px]">
        {/* macOS title bar */}
        <div className="flex items-center gap-2 border-b border-ink-900/10 bg-[#efede6] px-3 py-2 sm:gap-3 sm:px-4 sm:py-2.5">
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e] sm:h-3 sm:w-3" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840] sm:h-3 sm:w-3" />
          </span>
          <span className="hidden text-ink-400 sm:block">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1.5" y="2.5" width="13" height="11" rx="2" />
              <path d="M6 2.5v11" />
            </svg>
          </span>
          <span className="hidden text-ink-400 sm:block">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 3.5 5.5 8 10 12.5" />
            </svg>
          </span>
          <span className="mx-auto flex h-6.5 min-w-0 items-center justify-center gap-1.5 rounded-md bg-white px-3 ring-1 ring-ink-900/10 sm:h-7 sm:w-64 sm:px-4">
            <svg viewBox="0 0 12 12" className="h-2.5 w-2.5 shrink-0 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="5" width="8" height="5.6" rx="1.4" />
              <path d="M4 5V3.8a2 2 0 0 1 4 0V5" />
            </svg>
            <span className="truncate text-[10.5px] font-medium text-ink-700 sm:text-[11.5px]">selamfurniture.et</span>
          </span>
          <span className="hidden text-ink-400 sm:block">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 10V2M5 5l3-3 3 3" />
              <path d="M2.5 9.5v3a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-3" />
            </svg>
          </span>
        </div>

        {/* the fictional site itself */}
        <div className="relative bg-[#fdfaf3] px-3.5 pt-3 pb-4 sm:px-6 sm:pt-4 sm:pb-6">
          {/* site nav */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-gradient-to-br from-[#e07b39] to-[#8a3b12] text-[13px] font-black text-[#ffe9d2] sm:h-7 sm:w-7 sm:text-sm">
                S
              </span>
              <span className="truncate text-[12px] font-bold tracking-tight text-[#33241a] sm:text-[14px]">Selam Furniture</span>
            </div>
            <div className="flex shrink-0 items-center gap-3 sm:gap-4">
              <span className="hidden text-[10px] font-medium text-[#6b5a4c] sm:block">Collection</span>
              <span className="hidden text-[10px] font-medium text-[#6b5a4c] sm:block">Showroom</span>
              <span className="rounded-full bg-[#33241a] px-2.5 py-1 text-[9px] font-semibold text-[#ffedd6] sm:px-3 sm:py-1.5 sm:text-[10px]">Book a visit</span>
            </div>
          </div>

          {/* site hero */}
          <div className="mt-3 grid grid-cols-[1.05fr_1fr] items-stretch gap-3 sm:mt-4 sm:gap-5">
            <div className="flex min-w-0 flex-col justify-center py-1 sm:py-3">
              <p className="text-[8px] font-bold uppercase tracking-[0.18em] text-[#a8542a] sm:text-[9px]">Addis Ababa · Est. 1998</p>
              <h3 className="mt-1 text-[17px] leading-[1.06] font-extrabold tracking-[-0.02em] text-[#2b1d12] sm:mt-2 sm:text-[27px]">
                Solid wood,<br />made to <span className="text-[#c25e1e]">last.</span>
              </h3>
              <p className="mt-1.5 max-w-[26ch] text-[8.5px] leading-snug text-[#6b5a4c] sm:mt-2.5 sm:text-[11px]">
                Sofas, sideboards and armchairs — built in Addis, delivered anywhere in Ethiopia.
              </p>
              <div className="mt-2 flex items-center gap-1.5 sm:mt-4 sm:gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#25d366] px-2 py-1 text-[8px] font-bold text-[#053b1c] sm:px-3 sm:py-1.5 sm:text-[10px]">
                  <svg viewBox="0 0 16 16" className="h-2.5 w-2.5 sm:h-3 sm:w-3" fill="currentColor"><path d="M13.4 2.6A7.6 7.6 0 0 0 2.7 11L2 14l3.1-.8a7.6 7.6 0 1 0 8.3-10.6Zm-5.3 10a5.5 5.5 0 0 1-3.6-1.3l-.3-.2-1.9.5.5-1.8-.2-.3a5.5 5.5 0 1 1 5.5 3.1Z"/></svg>
                  Chat on WhatsApp
                </span>
                <span className="hidden text-[9px] font-semibold text-[#6b5a4c] underline underline-offset-2 sm:inline">Browse catalogue</span>
              </div>
            </div>
            <div className="relative min-h-[92px] overflow-hidden rounded-xl ring-1 ring-black/10 sm:rounded-2xl">
              <img
                src="/art/room-selam.webp"
                alt=""
                width={720}
                height={900}
                loading="eager"
                className="absolute inset-0 h-full w-full object-cover object-[62%_30%]"
              />
              <span className="absolute bottom-1.5 left-1.5 rounded-md bg-black/55 px-1.5 py-0.5 text-[7px] font-semibold tracking-wide text-[#ffe9d2] backdrop-blur-sm sm:bottom-2 sm:left-2 sm:px-2 sm:py-1 sm:text-[8.5px]">
                New · Tana Lounge Chair
              </span>
            </div>
          </div>

          {/* product strip */}
          <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4 sm:gap-3">
            {PRODUCTS.map((p) => (
              <div key={p.name} className="overflow-hidden rounded-lg ring-1 ring-black/8 sm:rounded-xl">
                <div className="grid h-10 place-items-center sm:h-16" style={{ background: `linear-gradient(150deg, ${p.tone}, ${p.tone}cc 60%, #00000010)`, color: p.chair }}>
                  <Armchair className="h-6 w-8 sm:h-9 sm:w-12" />
                </div>
                <div className="bg-[#fffdf6] px-1.5 py-1 sm:px-2.5 sm:py-1.5">
                  <p className="truncate text-[7px] font-semibold text-[#40301f] sm:text-[9px]">{p.name}</p>
                  <p className="text-[7px] font-bold text-[#a8542a] sm:text-[9px]">{p.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --------------------------------- Firstform build console panel */}
      <div className="absolute top-[15%] -right-2 z-10 hidden w-60 origin-top-right rotate-[1.6deg] rounded-2xl bg-paper/92 p-3 shadow-[0_2px_0_rgb(13_21_38/0.05),0_24px_50px_-20px_rgb(13_21_38/0.6)] ring-1 ring-black/12 backdrop-blur-md transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] lg:block xl:-right-14 xl:w-72">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 120 132" className="h-5 w-5 drop-shadow-sm">
            <defs>
              <linearGradient id="ff-panel-drop" x1="0.15" y1="0.1" x2="0.85" y2="1">
                <stop offset="0" stopColor="#ff9a4d" />
                <stop offset="0.45" stopColor="#f4662d" />
                <stop offset="1" stopColor="#c2410c" />
              </linearGradient>
            </defs>
            <path fill="url(#ff-panel-drop)" d="M60 6C74.5 30.2 96 54.4 96 82a36 36 0 0 1-72 0C24 54.4 45.5 30.2 60 6Z" />
          </svg>
          <span className="text-[12px] font-extrabold tracking-tight text-ink-950">Firstform</span>
          <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-accent-50 px-2 py-0.5 text-[9px] font-bold text-accent-700 ring-1 ring-accent-200">
            <span className="relative h-1.5 w-1.5 rounded-full bg-accent-500" />
            Working
          </span>
        </div>

        <div className="mt-2 flex h-7 items-center gap-1.5 rounded-lg bg-ink-950/[0.045] px-2 ring-1 ring-ink-900/8">
          <svg viewBox="0 0 16 16" className="h-3 w-3 shrink-0 text-ink-400" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <rect x="5.2" y="1.5" width="5.6" height="9" rx="2.8" />
            <path d="M2.5 7.5a5.5 5.5 0 0 0 11 0M8 13v1.8M6 14.8h4" />
          </svg>
          <span className="min-w-0 flex-1 truncate text-[10px] font-medium text-ink-600">“Build my furniture site”</span>
          <kbd className="shrink-0 rounded bg-white px-1 py-0.5 font-sans text-[8px] font-bold text-ink-500 ring-1 ring-ink-900/10">⌘↵</kbd>
        </div>

        <div className="mt-2.5 flex items-center justify-between border-t border-ink-900/8 pt-2">
          <span className="text-[8px] font-bold uppercase tracking-[0.18em] text-ink-400">Now</span>
          <span className="flex items-center gap-1.5">
            <span className="font-mono text-[9px] tabular-nums text-ink-400">00:42</span>
            <span className="inline-flex h-4.5 items-center gap-1 rounded-full bg-red-600 px-1.5 text-[8px] font-bold text-white">
              <span className="h-1.5 w-1.5 rounded-[2px] bg-white" /> Stop
            </span>
          </span>
        </div>

        <p className="mt-1 text-[11px] font-bold leading-snug text-ink-950">Building the Selam Furniture site</p>

        <ul className="mt-1.5 space-y-1.5">
          <StatusRow icon="done" label="Read your WhatsApp brief" meta="0.9s" />
          <StatusRow icon="done" label="Designed 4 pages, both languages" meta="1.4s" />
          <StatusRow icon="done" label="Wrote the Amharic + English copy" meta="2.1s" />
          <StatusRow icon="doing" label="Placing your photos…" meta="0:12" />
          <StatusRow icon="next" label="Draft for your review" />
        </ul>

        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-ink-950/10">
          <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#ffb25c] via-accent-500 to-accent-600" />
        </div>
        <p className="mt-1.5 text-center text-[8px] font-medium text-ink-400">You review every change before it goes live.</p>
      </div>
    </div>
  );
}
