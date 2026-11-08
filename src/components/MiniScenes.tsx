import type { CSSProperties, ReactNode } from "react";
import { useLang } from "../context/LanguageContext";
import type { Dict } from "../i18n";
import { cn } from "../utils/cn";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  Globe,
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
type ProcessCopy = Dict["process"]["scenes"];

const stageStyle: CSSProperties = {
  backgroundImage:
    "radial-gradient(circle at 25% 0%, rgba(219,230,255,0.55), transparent 48%), linear-gradient(180deg, #ffffff, #f7f7fb)",
};

function sceneStyle(index: number, duration = "7.5s"): CSSProperties {
  return {
    ["--scene-duration" as string]: duration,
    ["--scene-delay" as string]: `${index * 0.38}s`,
  } as CSSProperties;
}

function localDelay(delay: string): CSSProperties {
  return { ["--local-delay" as string]: delay } as CSSProperties;
}

function SceneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("relative w-full overflow-hidden rounded-[22px] border border-ink-900/8 bg-white shadow-soft", className)}>
      <div className="flex h-9 items-center gap-1.5 border-b border-ink-900/8 bg-ink-50/80 px-3">
        <span className="h-2 w-2 rounded-full bg-ink-300" />
        <span className="h-2 w-2 rounded-full bg-ink-300" />
        <span className="h-2 w-2 rounded-full bg-ink-300" />
        <span className="ml-2 inline-flex h-5 items-center gap-1 rounded-full bg-white px-2 text-[10px] font-bold tracking-[0.12em] text-ink-500 ring-1 ring-ink-900/5">
          <span className="h-1.5 w-1.5 rounded-full bg-accent-500" />
          FIRSTFORM
        </span>
      </div>
      <div className="absolute inset-x-0 top-9 bottom-0 overflow-hidden" style={stageStyle}>
        {children}
      </div>
    </div>
  );
}

function SceneSurface({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-x-5 top-5 bottom-14 overflow-hidden rounded-2xl border border-ink-900/8 bg-white p-3 shadow-soft",
        className,
      )}
    >
      {children}
    </div>
  );
}

function SceneCaption({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-x-3 bottom-3 flex justify-center">
      <span className="inline-flex max-w-[92%] items-center gap-1.5 rounded-full bg-ink-950 px-3 py-1.5 text-[11px] font-bold text-white shadow-lift sm:text-[12px]">
        <Sparkle width={12} height={12} className="shrink-0 text-accent-400" />
        <span className="truncate">{children}</span>
      </span>
    </div>
  );
}

function DesignScene({ s }: { s: SceneCopy }) {
  return (
    <SceneFrame className="h-[208px] sm:h-[224px]">
      <SceneSurface>
        <div
          className="scene-anim scene-gradient h-full w-full rounded-xl p-3"
          style={
            {
              ...localDelay("0s"),
              backgroundImage: "linear-gradient(110deg, #dbe6ff, #f6f6f8, #f5d0fe, #dbe6ff)",
              backgroundSize: "220% 220%",
            } as CSSProperties
          }
        >
          <div className="scene-anim scene-drift h-5 w-24 rounded-full bg-ink-950" />
          <div className="mt-2 h-2.5 w-3/4 rounded-full bg-white/85" />
          <div className="mt-1.5 h-2.5 w-1/2 rounded-full bg-white/85" />
          <div className="mt-3 h-7 w-28 rounded-xl bg-accent-500 shadow-soft" />
        </div>
        <div className="scene-anim scene-cursor absolute top-5 right-5 grid h-7 w-7 place-items-center rounded-full bg-white text-ink-950 shadow-lift ring-1 ring-ink-900/10">
          <Sparkle width={13} height={13} />
        </div>
      </SceneSurface>
      <SceneCaption>{s.titles[0]}</SceneCaption>
    </SceneFrame>
  );
}

function PhoneScene({ s }: { s: SceneCopy }) {
  return (
    <SceneFrame className="h-[208px] sm:h-[224px]">
      <div className="absolute inset-x-0 top-4 flex justify-center">
        <div className="scene-anim scene-phone relative h-[118px] w-[72px] rounded-[18px] border-2 border-ink-950 bg-white p-2 shadow-lift">
          <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-ink-200" />
          <div className="h-5 w-full rounded-lg bg-accent-500" />
          <div className="mt-2 h-2 w-3/4 rounded-full bg-ink-100" />
          <div className="mt-1.5 h-2 w-full rounded-full bg-ink-100" />
          <div className="mt-3 h-6 w-14 rounded-full bg-ink-950" />
        </div>
      </div>
      <div className="scene-anim scene-float absolute top-7 right-6 grid h-9 w-9 place-items-center rounded-full bg-accent-100 text-accent-600 shadow-soft">
        <Smartphone width={16} height={16} />
      </div>
      <SceneCaption>{s.titles[1]}</SceneCaption>
    </SceneFrame>
  );
}

function ChatScene({ s }: { s: SceneCopy }) {
  return (
    <SceneFrame className="h-[208px] sm:h-[224px]">
      <SceneSurface className="flex items-center justify-between gap-2">
        <div className="scene-anim scene-bubble inline-flex min-w-0 items-center gap-2 rounded-2xl rounded-bl-sm bg-ink-950 px-3 py-2 text-[12px] font-bold text-white shadow-lift">
          <MessageCircle width={15} height={15} className="shrink-0 text-accent-400" />
          <span className="truncate">{s.chatHi}</span>
        </div>
        <div className="scene-anim scene-send grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent-500 text-white shadow-lift">
          <ArrowRight width={16} height={16} />
        </div>
        <div className="flex shrink-0 gap-1.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25d366] text-white">
            <WhatsAppIcon width={16} height={16} />
          </span>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#2aabee] text-white">
            <TelegramIcon width={16} height={16} />
          </span>
        </div>
      </SceneSurface>
      <span className="scene-anim scene-check-pop absolute top-5 right-5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 shadow-soft">
        <Check width={11} height={11} /> {s.chatSent}
      </span>
      <SceneCaption>{s.titles[2]}</SceneCaption>
    </SceneFrame>
  );
}

function SearchScene({ s }: { s: SceneCopy }) {
  return (
    <SceneFrame className="h-[208px] sm:h-[224px]">
      <SceneSurface>
        <div className="flex h-9 items-center gap-2 rounded-full border border-ink-200 bg-ink-50 px-3">
          <Search width={15} height={15} className="shrink-0 text-ink-400" />
          <span className="scene-anim scene-type truncate text-[12px] font-bold text-ink-900">{s.search}</span>
        </div>
        <div className="scene-anim scene-rise mt-3 flex items-center gap-2 rounded-xl border border-ink-100 bg-white p-2 shadow-soft" style={localDelay("0.55s")}>
          <span className="scene-anim scene-pin grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent-100 text-accent-600" style={localDelay("0.7s")}>
            <MapPin width={16} height={16} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-bold text-ink-950">{s.result}</p>
            <p className="text-[10px] font-semibold text-emerald-600">{s.openNow}</p>
          </div>
          <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
        </div>
      </SceneSurface>
      <SceneCaption>{s.titles[3]}</SceneCaption>
    </SceneFrame>
  );
}

function LanguageScene({ s }: { s: SceneCopy }) {
  return (
    <SceneFrame className="h-[208px] sm:h-[224px]">
      <SceneSurface>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-ink-950">Firstform</span>
          <div className="relative flex h-7 w-20 items-center rounded-full bg-ink-100 p-1 text-[10px] font-bold text-ink-600">
            <span className="scene-anim scene-toggle absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-soft" />
            <span className="relative z-10 flex-1 text-center">{s.language.en}</span>
            <span className="relative z-10 flex-1 text-center" lang="am">
              {s.language.am}
            </span>
          </div>
        </div>

        <div className="relative mt-2 h-[74px]">
          <div className="scene-anim scene-lang-en absolute inset-0" lang="en">
            <p className="text-[13px] font-bold leading-tight text-ink-950">{s.language.enTitle}</p>
            <p className="mt-1 text-[10px] font-semibold text-ink-500">{s.language.enSub}</p>
            <span className="mt-2 inline-flex h-6 items-center rounded-full bg-accent-500 px-2.5 text-[10px] font-bold text-white">
              {s.language.enCta}
            </span>
          </div>
          <div className="scene-anim scene-lang-am absolute inset-0 font-ethiopic" lang="am">
            <p className="text-[13px] font-bold leading-tight text-ink-950">{s.language.amTitle}</p>
            <p className="mt-1 text-[10px] font-semibold text-ink-500">{s.language.amSub}</p>
            <span className="mt-2 inline-flex h-6 items-center rounded-full bg-accent-500 px-2.5 text-[10px] font-bold text-white">
              {s.language.amCta}
            </span>
          </div>
        </div>
      </SceneSurface>
      <SceneCaption>{s.titles[4]}</SceneCaption>
    </SceneFrame>
  );
}

function FastScene({ s }: { s: SceneCopy }) {
  return (
    <SceneFrame className="h-[208px] sm:h-[224px]">
      <SceneSurface>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink-100 px-2.5 py-1 text-[11px] font-bold text-ink-700">
            <Zap width={13} height={13} className="text-amber-500" />
            {s.slow}
          </span>
          <span className="scene-anim scene-check-pop inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
            <Check width={12} height={12} />
            {s.fast}
          </span>
        </div>
        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-ink-100">
          <div className="scene-anim scene-progress h-full rounded-full bg-accent-500" />
        </div>
        <div className="mt-3 flex gap-2">
          <div className="scene-anim scene-rise h-8 flex-1 rounded-xl bg-ink-50" style={localDelay("0.4s")} />
          <div className="scene-anim scene-rise h-8 flex-1 rounded-xl bg-ink-50" style={localDelay("0.7s")} />
        </div>
      </SceneSurface>
      <SceneCaption>{s.titles[5]}</SceneCaption>
    </SceneFrame>
  );
}

function SetupScene({ s }: { s: SceneCopy }) {
  const rows = [s.setup.domain, s.setup.hosting, s.setup.ssl];

  return (
    <SceneFrame className="h-[208px] sm:h-[224px]">
      <SceneSurface>
        <div className="space-y-2">
          {rows.map((label, i) => (
            <div
              key={label}
              className="scene-anim scene-check-row flex items-center gap-2 rounded-xl bg-ink-50 px-3 py-2"
              style={localDelay(`${i * 0.32}s`)}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                <Check width={13} height={13} />
              </span>
              <span className="text-[12px] font-bold text-ink-950">{label}</span>
            </div>
          ))}
        </div>
      </SceneSurface>
      <SceneCaption>{s.setup.done}</SceneCaption>
    </SceneFrame>
  );
}

function UpdateScene({ s }: { s: SceneCopy }) {
  return (
    <SceneFrame className="h-[208px] sm:h-[224px]">
      <SceneSurface>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-ink-500">
            <Pen width={12} height={12} />
            {s.update.label}
          </span>
          <span className="scene-anim scene-check-pop inline-flex items-center gap-1 rounded-full bg-ink-100 px-2 py-1 text-[10px] font-bold text-ink-700">
            <RefreshCw width={11} height={11} />
            {s.update.done}
          </span>
        </div>
        <div className="relative mt-3 h-10 rounded-xl bg-ink-50 px-3">
          <span className="scene-anim scene-old absolute inset-0 flex items-center text-[15px] font-bold text-ink-400 line-through">
            {s.update.old}
          </span>
          <span className="scene-anim scene-new absolute inset-0 flex items-center text-[15px] font-bold text-ink-950">
            {s.update.next}
          </span>
        </div>
      </SceneSurface>
      <SceneCaption>{s.titles[7]}</SceneCaption>
    </SceneFrame>
  );
}

function FeatureSceneBody({ index, s }: { index: number; s: SceneCopy }) {
  switch (index % 8) {
    case 0:
      return <DesignScene s={s} />;
    case 1:
      return <PhoneScene s={s} />;
    case 2:
      return <ChatScene s={s} />;
    case 3:
      return <SearchScene s={s} />;
    case 4:
      return <LanguageScene s={s} />;
    case 5:
      return <FastScene s={s} />;
    case 6:
      return <SetupScene s={s} />;
    default:
      return <UpdateScene s={s} />;
  }
}

export function FeatureScene({ index }: { index: number }) {
  const { t, lang } = useLang();
  return (
    <div aria-hidden lang={lang} style={sceneStyle(index)}>
      <FeatureSceneBody index={index} s={t.features.scenes} />
    </div>
  );
}

function HelloScene({ t, p }: { t: Dict; p: ProcessCopy }) {
  return (
    <SceneFrame className="h-[248px] sm:h-[264px]">
      <SceneSurface>
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-950 text-white">
            <Sparkle width={15} height={15} className="text-accent-400" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-ink-950">Firstform</p>
            <p className="truncate text-[10px] font-semibold text-ink-400">{p.hello}</p>
          </div>
          <div className="ml-auto flex shrink-0 gap-1.5">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#25d366] text-white">
              <WhatsAppIcon width={13} height={13} />
            </span>
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[#2aabee] text-white">
              <TelegramIcon width={13} height={13} />
            </span>
          </div>
        </div>

        <div className="scene-anim scene-bubble mt-3 inline-flex max-w-[88%] items-start gap-2 rounded-2xl rounded-tl-sm bg-accent-500 px-3 py-2 text-[12px] font-bold leading-snug text-white shadow-soft">
          <MessageCircle width={14} height={14} className="mt-0.5 shrink-0" />
          <span className="line-clamp-2">{t.form.msgIntro}</span>
        </div>
        <span className="mt-2 inline-flex rounded-full bg-ink-100 px-2.5 py-1 text-[10px] font-bold text-ink-700">
          {p.request}
        </span>

        <div className="scene-anim scene-send absolute right-4 bottom-4 grid h-9 w-9 place-items-center rounded-full bg-ink-950 text-white shadow-lift">
          <ArrowRight width={16} height={16} />
        </div>
      </SceneSurface>
      <span className="scene-anim scene-check-pop absolute top-5 right-5 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700 shadow-soft">
        <Check width={11} height={11} /> {p.sent}
      </span>
      <SceneCaption>{t.process.steps[0].title}</SceneCaption>
    </SceneFrame>
  );
}

function PrototypeScene({ t, p }: { t: Dict; p: ProcessCopy }) {
  return (
    <SceneFrame className="h-[248px] sm:h-[264px]">
      <div className="absolute inset-x-5 top-5 bottom-14 flex items-center justify-center">
        <div className="scene-anim scene-rise relative w-full max-w-[230px] rounded-2xl border border-ink-900/8 bg-white p-3 shadow-lift">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-ink-950">{p.prototype}</span>
            <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-bold text-emerald-700">{p.free}</span>
          </div>
          <div className="mt-3 h-12 rounded-xl bg-gradient-to-r from-accent-100 to-accent-500" />
          <div className="mt-2 h-2 w-3/4 rounded-full bg-ink-100" />
          <div className="mt-1.5 h-2 w-1/2 rounded-full bg-ink-100" />
          <div className="mt-3 h-6 w-20 rounded-full bg-ink-950" />
        </div>
        <div className="scene-anim scene-float absolute top-2 right-6 grid h-9 w-9 place-items-center rounded-full bg-accent-100 text-accent-600 shadow-soft">
          <Eye width={16} height={16} />
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
          <span className="scene-anim scene-check-pop inline-flex items-center rounded-full bg-ink-950 px-2.5 py-1 text-[10px] font-bold text-white shadow-lift">
            {p.prototypeReady}
          </span>
        </div>
      </div>
      <SceneCaption>{t.process.steps[1].title}</SceneCaption>
    </SceneFrame>
  );
}

function BuildScene({ t, p }: { t: Dict; p: ProcessCopy }) {
  return (
    <SceneFrame className="h-[248px] sm:h-[264px]">
      <SceneSurface>
        <div className="scene-anim scene-stamp inline-flex items-center gap-2 rounded-full border-2 border-emerald-500 px-3 py-1.5 text-[12px] font-bold text-emerald-700">
          <Check width={14} height={14} />
          {p.approved}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="scene-anim scene-rise h-12 rounded-xl bg-ink-50"
              style={localDelay(`${i * 0.3}s`)}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] font-bold text-ink-700">
          <Zap width={14} height={14} className="text-amber-500" />
          {p.building}
        </div>
      </SceneSurface>
      <SceneCaption>{t.process.steps[2].title}</SceneCaption>
    </SceneFrame>
  );
}

function LiveScene({ t, p }: { t: Dict; p: ProcessCopy }) {
  return (
    <SceneFrame className="h-[248px] sm:h-[264px]">
      <SceneSurface>
        <div className="flex h-9 items-center gap-2 rounded-full border border-ink-200 bg-ink-50 px-3">
          <Globe width={15} height={15} className="shrink-0 text-accent-600" />
          <span className="scene-anim scene-url truncate text-[12px] font-bold text-ink-900">{p.url}</span>
          <ArrowUpRight width={14} height={14} className="ml-auto shrink-0 text-ink-400" />
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="scene-anim scene-pulse h-3 w-3 rounded-full bg-emerald-500" />
          <p className="scene-anim scene-rise text-[18px] font-bold tracking-tight text-ink-950">{p.live}</p>
        </div>
        <p className="mt-2 text-center text-[11px] font-semibold text-ink-500">{p.share}</p>
      </SceneSurface>
      <SceneCaption>{t.process.steps[3].title}</SceneCaption>
    </SceneFrame>
  );
}

function ProcessSceneBody({ index, t, p }: { index: number; t: Dict; p: ProcessCopy }) {
  switch (index % 4) {
    case 0:
      return <HelloScene t={t} p={p} />;
    case 1:
      return <PrototypeScene t={t} p={p} />;
    case 2:
      return <BuildScene t={t} p={p} />;
    default:
      return <LiveScene t={t} p={p} />;
  }
}

export function ProcessScene({ index }: { index: number }) {
  const { t, lang } = useLang();
  return (
    <div aria-hidden lang={lang} style={sceneStyle(index, "8.5s")}>
      <ProcessSceneBody index={index} t={t} p={t.process.scenes} />
    </div>
  );
}
