import { useLang } from "../context/LanguageContext";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";
import { useSite } from "../lib/useSite";
import { ArrowRight, Sparkle } from "./Icons";

/** Deliberately quiet: a wrong link should look like a dead end, not a clue. */
export function NotFound() {
  const { t, lang } = useLang();
  const { wa } = useSite();
  const copy = t.notFound;

  return (
    <div className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-white">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-70"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(219,230,255,0.55), transparent 70%), radial-gradient(50% 40% at 10% 100%, rgba(255,226,190,0.45), transparent 70%)",
        }}
      />

      <div className="container-x py-24 text-center">
        <p className="font-mono text-[12px] tracking-[0.3em] text-ink-400 uppercase">{copy.eyebrow}</p>
        <p className="mt-6 text-[clamp(5rem,20vw,12rem)] leading-[0.8] font-semibold tracking-[-0.05em] text-ink-950">404</p>
        <h1 className="mt-8 text-[clamp(1.5rem,4vw,2.25rem)] font-semibold tracking-tight text-balance text-ink-950">
          {copy.title}
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-ink-500">{copy.body}</p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to={withLang("/", lang)}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-ink-800"
          >
            <Sparkle width={14} height={14} style={{ color: "#fcd34d" }} />
            {copy.home}
            <ArrowRight width={15} height={15} />
          </Link>
          <a
            href={wa()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-ink-200 bg-white px-5 text-sm font-semibold text-ink-800 transition-colors hover:border-ink-400"
          >
            {copy.contact}
          </a>
        </div>
      </div>
    </div>
  );
}
