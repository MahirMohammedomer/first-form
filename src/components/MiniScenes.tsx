import { useEffect, useState, type ReactNode } from "react";
import { useLang } from "../context/LanguageContext";
import { dict, type Dict, type Lang } from "../i18n";
import { cn } from "../utils/cn";
import {
  Check,
  MapPin,
  MessageCircle,
  Pen,
  RefreshCw,
  Search,
  Smartphone,
  Sparkle,
  TelegramIcon,
  WhatsAppIcon,
  Zap,
} from "./Icons";

type SceneCopy = Dict["features"]["scenes"];
type SceneProps = { phase: number; s: SceneCopy };
type LanguageProps = { phase: number; lang: Lang };

const stages = 4;

/* A calm, looping four-frame scene. No video files — just React state + CSS transitions. */
function useScenePhase(initial: number, ms = 1300) {
  const [phase, setPhase] = useState(initial % stages);

  useEffect(() => {
    setPhase(initial % stages);
  }, [initial]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const id = window.setInterval(() => setPhase((p) => (p + 1) % stages), ms);
    return () => window.clearInterval(id);
  }, [ms]);

  return phase;
}

function SceneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative h-[116px] w-full overflow-hidden rounded-[18px] border border-ink-900/8 bg-white", className)}>
      <div className="flex h-6 items-center gap-1.5 border-b border-ink-900/8 bg-ink-50/70 px-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
        <span className="h-1.5 w-1.5 rounded-full bg-ink-300" />
        <span className="ml-2 h-2 w-14 rounded-full bg-ink-100" />
      </div>
      <div className="relative h-[92px] overflow-hidden">{children}</div>
    </div>
  );
}

function DesignScene({ phase, s }: SceneProps) {
  const accents = ["bg-accent-500", "bg-amber-400", "bg-violet-400", "bg-accent-500"];
  const accent = accents[phase];

  return (
    <SceneFrame>
      <div className="absolute inset-0 flex items-center gap-2.5 px-3 py-2.5">
        <div className="flex-1 space-y-1.5">
          <div className={cn("h-3 w-12 rounded-full transition-colors duration-700", accent)} />
          <div className="h-2 w-20 rounded-full bg-ink-100" />
          <div className="h-2 w-16 rounded-full bg-ink-100" />
          <div className={cn("mt-2 h-5 w-16 rounded-lg transition-colors duration-700", accent)} />
        </div>
        <div className="relative h-[64px] w-[58px] overflow-hidden rounded-xl bg-ink-50">
          <div className={cn("absolute inset-x-2 top-2 h-8 rounded-lg opacity-80 transition-colors duration-700", accent)} />
          <div className="absolute inset-x-2 bottom-2 h-2 rounded-full bg-ink-200" />
        </div>
      </div>
      <div className="absolute right-2 bottom-2 flex gap-1">
        {accents.slice(0, 3).map((c, i) => (
          <span
            key={c}
            className={cn(
              "h-2.5 w-2.5 rounded-full transition-all duration-500",
              c,
              phase % 3 === i && "ring-2 ring-ink-900/20 ring-offset-1",
            )}
          />
        ))}
      </div>
      <span
        className={cn(
          "absolute left-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-medium text-ink-700 shadow-soft transition-all duration-500",
          phase === 3 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        <Sparkle width={10} height={10} className="text-accent-500" />
        {s.design}
      </span>
    </SceneFrame>
  );
}

function PhoneScene({ phase, s }: SceneProps) {
  const widths = ["w-[82%]", "w-[62%]", "w-[38%]", "w-[34%]"];
  const heights = ["h-[58px]", "h-[62px]", "h-[74px]", "h-[76px]"];

  return (
    <SceneFrame>
      <div className="absolute inset-0 grid place-items-center">
        <div
          className={cn(
            "relative overflow-hidden rounded-xl border border-ink-200 bg-white transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            widths[phase],
            heights[phase],
            phase >= 2 && "rounded-[16px] border-2 border-ink-900 shadow-soft",
          )}
        >
          <div className="flex h-4 items-center gap-1 border-b border-ink-100 px-1.5">
            <span className="h-1 w-1 rounded-full bg-ink-300" />
            <span className="h-1 w-1 rounded-full bg-ink-300" />
            <span className="ml-1 h-1 w-6 rounded-full bg-ink-100" />
          </div>
          <div className="space-y-1.5 p-2">
            <div className="h-2 w-8 rounded-full bg-accent-500" />
            <div className="h-1.5 w-full rounded-full bg-ink-100" />
            <div className="h-1.5 w-3/4 rounded-full bg-ink-100" />
            <div className="mt-1 h-3 w-10 rounded-full bg-ink-900" />
          </div>
        </div>
      </div>
      <span
        className={cn(
          "absolute left-2 bottom-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-medium text-ink-700 shadow-soft transition-all duration-500",
          phase >= 2 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        <Smartphone width={10} height={10} className="text-ink-500" />
        {s.phone}
      </span>
    </SceneFrame>
  );
}

function ChatScene({ phase, s }: SceneProps) {
  const activeWa = phase % 2 === 0;
  const showBubble = phase >= 1;

  return (
    <SceneFrame>
      <div className="absolute inset-0 flex flex-col items-center justify-end gap-2 px-3 pb-3">
        <div
          className={cn(
            "inline-flex items-center gap-1 rounded-2xl rounded-bl-sm bg-ink-50 px-2.5 py-1.5 text-[10px] text-ink-700 shadow-soft transition-all duration-500",
            showBubble ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}
        >
          <MessageCircle width={11} height={11} className="text-ink-400" />
          {s.chatHi}
        </div>
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full bg-[#25d366] text-white transition-all duration-500",
              activeWa ? "scale-110 ring-4 ring-emerald-500/15" : "scale-95 opacity-70",
            )}
          >
            <WhatsAppIcon width={15} height={15} />
          </span>
          <span
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full bg-[#2aabee] text-white transition-all duration-500",
              !activeWa ? "scale-110 ring-4 ring-sky-500/15" : "scale-95 opacity-70",
            )}
          >
            <TelegramIcon width={15} height={15} />
          </span>
        </div>
      </div>
      <span
        className={cn(
          "absolute top-8 right-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-medium text-ink-600 shadow-soft transition-all duration-500",
          phase === 3 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        {s.chatSent}
      </span>
    </SceneFrame>
  );
}

function SearchScene({ phase, s }: SceneProps) {
  const visible = s.search.slice(0, Math.ceil((phase / 3) * s.search.length));
  const showResult = phase >= 2;

  return (
    <SceneFrame>
      <div className="absolute inset-x-3 top-2.5 flex h-7 items-center gap-1.5 rounded-full border border-ink-200 bg-white px-2 shadow-soft">
        <Search width={11} height={11} className="shrink-0 text-ink-400" />
        <span className="min-w-0 flex-1 truncate text-[9px] text-ink-600">{visible}</span>
        <span className="h-3 w-px shrink-0 bg-accent-500" />
      </div>
      <div
        className={cn(
          "absolute inset-x-3 bottom-2 flex items-center gap-2 rounded-xl border border-ink-100 bg-ink-50/80 p-2 transition-all duration-500",
          showResult ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
        )}
      >
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-accent-100 text-accent-600">
          <MapPin width={13} height={13} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] font-semibold text-ink-900">{s.result}</p>
          <p className="truncate text-[9px] text-ink-500">{s.openNow}</p>
        </div>
        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
      </div>
    </SceneFrame>
  );
}

function LanguageScene({ phase, lang }: LanguageProps) {
  const shifted = (phase + (lang === "am" ? 2 : 0)) % stages;
  const isAm = shifted >= 2;
  const hero = isAm ? dict.am.hero : dict.en.hero;
  const nav = isAm ? dict.am.nav : dict.en.nav;

  return (
    <SceneFrame>
      <div className="absolute inset-0 px-3 py-2">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[9px] font-semibold text-ink-900">{hero.mock.title}</span>
          <div className="relative flex h-5 w-14 shrink-0 items-center rounded-full bg-ink-100 p-0.5 text-[8px] font-medium text-ink-600">
            <span
              className={cn(
                "absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-white shadow-soft transition-transform duration-500",
                isAm && "translate-x-full",
              )}
            />
            <span className="relative z-10 flex-1 text-center">EN</span>
            <span className="relative z-10 flex-1 text-center" lang="am">አማ</span>
          </div>
        </div>

        <div className="relative mt-2 h-[48px] overflow-hidden">
          <div
            lang="en"
            className={cn(
              "absolute inset-0 transition-all duration-500",
              isAm ? "translate-y-1 opacity-0" : "translate-y-0 opacity-100",
            )}
          >
            <div className="flex gap-2 text-[8px] text-ink-400">
              <span>{nav.work}</span>
              <span>{nav.contact}</span>
            </div>
            <p className="mt-1 truncate text-[10px] font-semibold text-ink-950">
              {hero.title1} {hero.title2}
            </p>
            <p className="truncate text-[8px] text-ink-500">{hero.subtitle}</p>
            <span className="mt-1 inline-flex h-4 items-center rounded-full bg-accent-500 px-2 text-[8px] font-medium text-white">
              {hero.mock.cta}
            </span>
          </div>

          <div
            lang="am"
            className={cn(
              "absolute inset-0 font-ethiopic transition-all duration-500",
              isAm ? "translate-y-0 opacity-100" : "-translate-y-1 opacity-0",
            )}
          >
            <div className="flex gap-2 text-[8px] text-ink-400">
              <span>{nav.work}</span>
              <span>{nav.contact}</span>
            </div>
            <p className="mt-1 truncate text-[10px] font-semibold text-ink-950">
              {hero.title1} {hero.title2}
            </p>
            <p className="truncate text-[8px] text-ink-500">{hero.subtitle}</p>
            <span className="mt-1 inline-flex h-4 items-center rounded-full bg-accent-500 px-2 text-[8px] font-medium text-white">
              {hero.mock.cta}
            </span>
          </div>
        </div>
      </div>
    </SceneFrame>
  );
}

function FastScene({ phase, s }: SceneProps) {
  const widths = ["w-0", "w-1/3", "w-2/3", "w-full"];
  const ready = phase === 3;

  return (
    <SceneFrame>
      <div className="absolute inset-0 px-3 py-2.5">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-ink-100 px-2 py-0.5 text-[9px] font-medium text-ink-600">
            <Zap width={10} height={10} className="text-amber-500" />
            {s.slow}
          </span>
          <span className={cn("inline-flex items-center gap-1 text-[9px] font-semibold text-emerald-600 transition-opacity duration-500", ready ? "opacity-100" : "opacity-0")}>
            <Check width={10} height={10} />
            {s.fast}
          </span>
        </div>
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-ink-100">
          <div className={cn("h-full rounded-full bg-accent-500 transition-all duration-700", widths[phase])} />
        </div>
        <div className="mt-3 space-y-1.5">
          <div className={cn("h-2 rounded-full transition-colors duration-700", ready ? "bg-ink-200" : "bg-ink-100")} />
          <div className={cn("h-2 w-3/4 rounded-full transition-colors duration-700", ready ? "bg-ink-200" : "bg-ink-100")} />
        </div>
      </div>
    </SceneFrame>
  );
}

function SetupScene({ phase, s }: SceneProps) {
  const labels = [s.setup.domain, s.setup.hosting, s.setup.ssl];
  const done = phase;

  return (
    <SceneFrame>
      <div className="absolute inset-0 flex flex-col justify-center gap-1.5 px-3 py-2">
        {labels.map((label, i) => (
          <div key={label} className="flex items-center gap-2 rounded-lg border border-ink-100 bg-white/80 px-2 py-1">
            <span
              className={cn(
                "grid h-4 w-4 shrink-0 place-items-center rounded-full transition-all duration-500",
                i < done ? "bg-emerald-500 text-white" : "bg-ink-100 text-ink-400",
              )}
            >
              {i < done ? <Check width={10} height={10} /> : <span className="h-1 w-1 rounded-full bg-ink-400" />}
            </span>
            <span className="truncate text-[9px] font-medium text-ink-700">{label}</span>
          </div>
        ))}
      </div>
      <span
        className={cn(
          "absolute right-3 bottom-1.5 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-medium text-emerald-600 shadow-soft transition-all duration-500",
          done === 3 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        {s.setup.done}
      </span>
    </SceneFrame>
  );
}

function UpdateScene({ phase, s }: SceneProps) {
  const changed = phase >= 2;

  return (
    <SceneFrame>
      <div className="absolute inset-0 flex items-center gap-2 px-3 py-2">
        <div className="flex-1 rounded-xl border border-ink-100 bg-ink-50/70 p-2">
          <p className="flex items-center gap-1 text-[8px] font-medium tracking-wide text-ink-400 uppercase">
            <Pen width={9} height={9} />
            {s.update.label}
          </p>
          <div className="relative mt-1 h-4">
            <span
              className={cn(
                "absolute inset-0 text-[11px] font-semibold text-ink-900 transition-all duration-500",
                changed ? "-translate-y-1 opacity-0" : "translate-y-0 opacity-100",
              )}
            >
              {s.update.old}
            </span>
            <span
              className={cn(
                "absolute inset-0 text-[11px] font-semibold text-ink-900 transition-all duration-500",
                changed ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
              )}
            >
              {s.update.next}
            </span>
          </div>
        </div>
        <span
          className={cn(
            "grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-500 text-white transition-all duration-500",
            changed ? "scale-100 opacity-100" : "scale-75 opacity-0",
          )}
        >
          <RefreshCw width={14} height={14} />
        </span>
      </div>
      <span
        className={cn(
          "absolute left-3 bottom-1.5 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-medium text-ink-600 shadow-soft transition-all duration-500",
          phase === 3 ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
        )}
      >
        {s.update.done}
      </span>
    </SceneFrame>
  );
}

export function MiniScene({ index }: { index: number }) {
  const { t, lang } = useLang();
  const s = t.features.scenes;
  const initial = (index + (lang === "am" ? 2 : 0)) % stages;
  const phase = useScenePhase(initial);

  let scene: ReactNode;
  switch (index % 8) {
    case 0:
      scene = <DesignScene phase={phase} s={s} />;
      break;
    case 1:
      scene = <PhoneScene phase={phase} s={s} />;
      break;
    case 2:
      scene = <ChatScene phase={phase} s={s} />;
      break;
    case 3:
      scene = <SearchScene phase={phase} s={s} />;
      break;
    case 4:
      scene = <LanguageScene phase={phase} lang={lang} />;
      break;
    case 5:
      scene = <FastScene phase={phase} s={s} />;
      break;
    case 6:
      scene = <SetupScene phase={phase} s={s} />;
      break;
    case 7:
      scene = <UpdateScene phase={phase} s={s} />;
      break;
    default:
      scene = <DesignScene phase={phase} s={s} />;
  }

  return <div aria-hidden>{scene}</div>;
}
