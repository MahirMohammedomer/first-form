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
    "radial-gradient(circle at 18% 12%, rgba(255,214,165,0.55), transparent 42%), radial-gradient(circle at 82% 18%, rgba(187,214,255,0.65), transparent 46%), linear-gradient(160deg, #fffdf7 0%, #fff6e8 48%, #f1f6ff 100%)",
};

function sceneStyle(index: number, duration = "8s"): CSSProperties {
  return {
    ["--scene-duration" as string]: duration,
    ["--scene-delay" as string]: `${-index * 0.55}s`,
  } as CSSProperties;
}

function localDelay(delay: string): CSSProperties {
  return { ["--local-delay" as string]: `-${delay}` } as CSSProperties;
}

function SceneCanvas({ children, height }: { children: ReactNode; height: number }) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-[26px] border border-accent-500/15 bg-[#fffdf7] shadow-[0_22px_50px_-32px_rgba(59,108,246,0.55)]"
      style={{ ...stageStyle, height }}
    >
      {children}
    </div>
  );
}

const sceneCardStyle: CSSProperties = {
  position: "absolute",
  left: 20,
  right: 20,
  top: 20,
  bottom: 56,
  overflow: "hidden",
  borderRadius: 20,
  border: "1px solid rgba(59, 108, 246, 0.15)",
  background: "#fffdf8",
  padding: 12,
  boxShadow: "0 16px 36px -26px rgba(59, 108, 246, 0.45)",
};

function SceneCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn(className)} style={sceneCardStyle}>
      {children}
    </div>
  );
}

const sceneCaptionWrapStyle: CSSProperties = {
  position: "absolute",
  left: 12,
  right: 12,
  bottom: 12,
  display: "flex",
  justifyContent: "center",
  pointerEvents: "none",
};

const sceneCaptionPillStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  maxWidth: "92%",
  borderRadius: 9999,
  background: "#0a0a0b",
  color: "#ffffff",
  padding: "6px 14px",
  fontSize: 11,
  fontWeight: 700,
  lineHeight: 1.2,
  boxShadow: "0 14px 30px -18px rgba(10, 10, 11, 0.7)",
  overflow: "hidden",
  whiteSpace: "nowrap",
};

function SceneCaption({ children }: { children: ReactNode }) {
  return (
    <div style={sceneCaptionWrapStyle}>
      <span style={sceneCaptionPillStyle}>
        <Sparkle width={12} height={12} style={{ flexShrink: 0, color: "#fcd34d" }} />
        <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{children}</span>
      </span>
    </div>
  );
}

function DesignScene({ s }: { s: SceneCopy }) {
  return (
    <SceneCanvas height={220}>
      <SceneCard>
        <div
          className="scene-anim scene-gradient h-full w-full rounded-[16px] p-3"
          style={
            {
              ...localDelay("0s"),
              backgroundImage: "linear-gradient(110deg, #dbe6ff, #fff0c9, #f7d6ff, #dbe6ff)",
              backgroundSize: "220% 220%",
            } as CSSProperties
          }
        >
          <div className="scene-anim scene-drift flex h-full flex-col justify-between">
            <span className="inline-flex w-fit rounded-full bg-ink-950 px-2.5 py-1 text-[10px] font-bold text-white">Aa</span>
            <div className="space-y-1.5">
              <div className="h-2.5 w-3/4 rounded-full bg-ink-950/85" />
              <div className="h-2.5 w-1/2 rounded-full bg-ink-950/70" />
            </div>
            <div className="h-7 w-28 rounded-xl bg-accent-500 shadow-soft" />
          </div>
        </div>
        <div className="scene-anim scene-cursor absolute top-4 right-4 grid h-8 w-8 place-items-center rounded-full bg-white text-ink-950 shadow-lift ring-1 ring-accent-500/20">
          <Sparkle width={14} height={14} />
        </div>
      </SceneCard>
      <SceneCaption>{s.titles[0]}</SceneCaption>
    </SceneCanvas>
  );
}

function PhoneScene({ s }: { s: SceneCopy }) {
  return (
    <SceneCanvas height={220}>
      <div className="absolute inset-x-0 top-4 flex justify-center">
        <div className="scene-anim scene-phone relative h-[128px] w-[78px] rounded-[20px] border-[3px] border-ink-950 bg-[#fff8e8] p-2 shadow-[0_18px_36px_-22px_rgba(59,108,246,0.6)]">
          <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-accent-500" />
          <div className="h-6 w-full rounded-lg bg-accent-500" />
          <div className="mt-2 h-2 w-3/4 rounded-full bg-amber-400" />
          <div className="mt-1.5 h-2 w-full rounded-full bg-amber-300" />
          <div className="mt-3 h-6 w-14 rounded-full bg-ink-950" />
        </div>
      </div>
      <div className="scene-anim scene-float absolute top-7 right-6 grid h-9 w-9 place-items-center rounded-full bg-accent-500 text-white shadow-soft">
        <Smartphone width={16} height={16} />
      </div>
      <SceneCaption>{s.titles[1]}</SceneCaption>
    </SceneCanvas>
  );
}

function ChatScene({ s }: { s: SceneCopy }) {
  return (
    <SceneCanvas height={220}>
      <SceneCard className="flex items-center justify-between gap-2">
        <div className="scene-anim scene-bubble inline-flex min-w-0 items-center gap-2 rounded-2xl rounded-bl-sm bg-ink-950 px-3 py-2 text-[12px] font-bold text-white shadow-lift">
          <MessageCircle width={15} height={15} className="shrink-0 text-amber-300" />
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
      </SceneCard>
      <span className="scene-anim scene-check-pop absolute top-5 right-5 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-800 shadow-soft">
        <Check width={11} height={11} /> {s.chatSent}
      </span>
      <SceneCaption>{s.titles[2]}</SceneCaption>
    </SceneCanvas>
  );
}

function SearchScene({ s }: { s: SceneCopy }) {
  return (
    <SceneCanvas height={220}>
      <SceneCard>
        <div className="flex h-9 items-center gap-2 rounded-full border border-accent-500/20 bg-accent-50 px-3">
          <Search width={15} height={15} className="shrink-0 text-accent-600" />
          <span className="scene-anim scene-type truncate text-[12px] font-bold text-ink-950">{s.search}</span>
        </div>
        <div
          className="scene-anim scene-rise mt-3 flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-50 p-2 shadow-soft"
          style={localDelay("0.55s")}
        >
          <span
            className="scene-anim scene-pin grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-500 text-white"
            style={localDelay("0.7s")}
          >
            <MapPin width={16} height={16} />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-bold text-ink-950">{s.result}</p>
            <p className="text-[10px] font-bold text-emerald-700">{s.openNow}</p>
          </div>
          <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
        </div>
      </SceneCard>
      <SceneCaption>{s.titles[3]}</SceneCaption>
    </SceneCanvas>
  );
}

function LanguageScene({ s }: { s: SceneCopy }) {
  return (
    <SceneCanvas height={220}>
      <SceneCard>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-ink-950">
            <span className="h-2.5 w-2.5 rounded-full bg-accent-500" />
            {s.titles[4]}
          </span>
          <div className="relative flex h-7 w-20 items-center rounded-full bg-accent-100 p-1 text-[10px] font-bold text-accent-700">
            <span className="scene-anim scene-toggle absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-soft" />
            <span className="relative z-10 flex-1 text-center">{s.language.en}</span>
            <span className="relative z-10 flex-1 text-center" lang="am">
              {s.language.am}
            </span>
          </div>
        </div>

        <div className="relative mt-2 h-[78px] overflow-hidden rounded-xl border border-accent-500/15 bg-[#fffdf8]">
          <div className="scene-anim scene-lang-en absolute inset-0 bg-[#fffdf8] p-2" lang="en">
            <p className="text-[13px] font-bold leading-tight text-ink-950">{s.language.enTitle}</p>
            <p className="mt-1 text-[10px] font-bold text-ink-700">{s.language.enSub}</p>
            <span className="mt-2 inline-flex h-6 items-center rounded-full bg-accent-500 px-2.5 text-[10px] font-bold text-white">
              {s.language.enCta}
            </span>
          </div>
          <div className="scene-anim scene-lang-am absolute inset-0 bg-[#fffdf8] p-2 font-ethiopic" lang="am">
            <p className="text-[13px] font-bold leading-tight text-ink-950">{s.language.amTitle}</p>
            <p className="mt-1 text-[10px] font-bold text-ink-700">{s.language.amSub}</p>
            <span className="mt-2 inline-flex h-6 items-center rounded-full bg-accent-500 px-2.5 text-[10px] font-bold text-white">
              {s.language.amCta}
            </span>
          </div>
        </div>
      </SceneCard>
      <SceneCaption>{s.titles[4]}</SceneCaption>
    </SceneCanvas>
  );
}

function FastScene({ s }: { s: SceneCopy }) {
  return (
    <SceneCanvas height={220}>
      <SceneCard>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-800">
            <Zap width={13} height={13} className="text-amber-600" />
            {s.slow}
          </span>
          <span className="scene-anim scene-check-pop inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-[11px] font-bold text-emerald-800">
            <Check width={12} height={12} />
            {s.fast}
          </span>
        </div>
        <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-accent-100">
          <div className="scene-anim scene-progress h-full rounded-full bg-accent-500" />
        </div>
        <div className="mt-3 flex gap-2">
          <div className="scene-anim scene-rise h-8 flex-1 rounded-xl bg-amber-100" style={localDelay("0.4s")} />
          <div className="scene-anim scene-rise h-8 flex-1 rounded-xl bg-accent-100" style={localDelay("0.7s")} />
        </div>
      </SceneCard>
      <SceneCaption>{s.titles[5]}</SceneCaption>
    </SceneCanvas>
  );
}

function SetupScene({ s }: { s: SceneCopy }) {
  const rows = [s.setup.domain, s.setup.hosting, s.setup.ssl];
  const tones = ["bg-amber-100", "bg-accent-100", "bg-emerald-100"];

  return (
    <SceneCanvas height={220}>
      <SceneCard>
        <div className="space-y-2">
          {rows.map((label, i) => (
            <div
              key={label}
              className={cn(
                "scene-anim scene-check-row flex items-center gap-2 rounded-xl px-3 py-2",
                tones[i],
              )}
              style={localDelay(`${i * 0.32}s`)}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                <Check width={13} height={13} />
              </span>
              <span className="text-[12px] font-bold text-ink-950">{label}</span>
            </div>
          ))}
        </div>
      </SceneCard>
      <SceneCaption>{s.setup.done}</SceneCaption>
    </SceneCanvas>
  );
}

function UpdateScene({ s }: { s: SceneCopy }) {
  return (
    <SceneCanvas height={220}>
      <SceneCard>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-ink-950">
            <Pen width={12} height={12} className="text-accent-600" />
            {s.update.label}
          </span>
          <span className="scene-anim scene-check-pop inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-800">
            <RefreshCw width={11} height={11} />
            {s.update.done}
          </span>
        </div>
        <div className="relative mt-3 h-10 overflow-hidden rounded-xl border border-accent-500/15 bg-[#fff1d6] px-3">
          <span className="scene-anim scene-old absolute inset-0 flex items-center text-[15px] font-bold text-amber-800 line-through">
            {s.update.old}
          </span>
          <span className="scene-anim scene-new absolute inset-0 flex items-center text-[15px] font-bold text-ink-950">
            {s.update.next}
          </span>
        </div>
      </SceneCard>
      <SceneCaption>{s.titles[7]}</SceneCaption>
    </SceneCanvas>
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
    <SceneCanvas height={256}>
      <SceneCard>
        <div className="flex items-center gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-ink-950 text-white">
            <Sparkle width={15} height={15} className="text-amber-300" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-[11px] font-bold text-ink-950">{p.hello}</p>
            <p className="truncate text-[10px] font-bold text-accent-700">{p.request}</p>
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

        <div className="scene-anim scene-send absolute right-4 bottom-4 grid h-9 w-9 place-items-center rounded-full bg-ink-950 text-white shadow-lift">
          <ArrowRight width={16} height={16} />
        </div>
      </SceneCard>
      <span className="scene-anim scene-check-pop absolute top-5 right-5 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-800 shadow-soft">
        <Check width={11} height={11} /> {p.sent}
      </span>
      <SceneCaption>{t.process.steps[0].title}</SceneCaption>
    </SceneCanvas>
  );
}

function PrototypeScene({ t, p }: { t: Dict; p: ProcessCopy }) {
  return (
    <SceneCanvas height={256}>
      <div className="absolute inset-x-5 top-5 bottom-14 flex items-center justify-center">
        <div className="scene-anim scene-rise relative w-full max-w-[230px] rounded-2xl border border-accent-500/15 bg-[#fffdf8] p-3 shadow-[0_18px_40px_-26px_rgba(59,108,246,0.55)]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-ink-950">{p.prototype}</span>
            <span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-800">{p.free}</span>
          </div>
          <div className="mt-3 h-12 rounded-xl bg-gradient-to-r from-accent-100 to-accent-500" />
          <div className="mt-2 h-2 w-3/4 rounded-full bg-amber-300" />
          <div className="mt-1.5 h-2 w-1/2 rounded-full bg-amber-200" />
          <div className="mt-3 h-6 w-20 rounded-full bg-ink-950" />
        </div>
        <div className="scene-anim scene-float absolute top-2 right-6 grid h-9 w-9 place-items-center rounded-full bg-accent-500 text-white shadow-soft">
          <Eye width={16} height={16} />
        </div>
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
          <span className="scene-anim scene-check-pop inline-flex items-center rounded-full bg-ink-950 px-2.5 py-1 text-[10px] font-bold text-white shadow-lift">
            {p.prototypeReady}
          </span>
        </div>
      </div>
      <SceneCaption>{t.process.steps[1].title}</SceneCaption>
    </SceneCanvas>
  );
}

function BuildScene({ t, p }: { t: Dict; p: ProcessCopy }) {
  const tones = ["bg-amber-100", "bg-accent-100", "bg-emerald-100"];

  return (
    <SceneCanvas height={256}>
      <SceneCard>
        <div className="scene-anim scene-stamp inline-flex items-center gap-2 rounded-full border-2 border-emerald-500 bg-emerald-50 px-3 py-1.5 text-[12px] font-bold text-emerald-800">
          <Check width={14} height={14} />
          {p.approved}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={cn("scene-anim scene-rise h-12 rounded-xl", tones[i])}
              style={localDelay(`${i * 0.3}s`)}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2 text-[11px] font-bold text-ink-950">
          <Zap width={14} height={14} className="text-amber-600" />
          {p.building}
        </div>
      </SceneCard>
      <SceneCaption>{t.process.steps[2].title}</SceneCaption>
    </SceneCanvas>
  );
}

function LiveScene({ t, p }: { t: Dict; p: ProcessCopy }) {
  return (
    <SceneCanvas height={256}>
      <SceneCard>
        <div className="flex h-9 items-center gap-2 rounded-full border border-accent-500/20 bg-accent-50 px-3">
          <Globe width={15} height={15} className="shrink-0 text-accent-600" />
          <span className="scene-anim scene-url truncate text-[12px] font-bold text-ink-950">{p.url}</span>
          <ArrowUpRight width={14} height={14} className="ml-auto shrink-0 text-accent-600" />
        </div>
        <div className="mt-4 flex items-center justify-center gap-3">
          <span className="scene-anim scene-pulse h-3 w-3 rounded-full bg-emerald-500" />
          <p className="scene-anim scene-rise text-[18px] font-bold tracking-tight text-ink-950">{p.live}</p>
        </div>
        <p className="mt-2 text-center text-[11px] font-bold text-ink-700">{p.share}</p>
      </SceneCard>
      <SceneCaption>{t.process.steps[3].title}</SceneCaption>
    </SceneCanvas>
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
    <div aria-hidden lang={lang} style={sceneStyle(index, "9s")}>
      <ProcessSceneBody index={index} t={t} p={t.process.scenes} />
    </div>
  );
}
