import type { ReactNode } from "react";
import type { Lang } from "../i18n";
import { useSite } from "../lib/useSite";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";
import { cn } from "../utils/cn";
import { ArrowRight, Check } from "./Icons";
import { Reveal } from "./Reveal";
import { Eyebrow, WhatsAppButton } from "./ui";
import { PageArt, type PageArtId } from "./PageArt";

/** Breadcrumb trail that mirrors the BreadcrumbList in the page's JSON-LD. */
export function Breadcrumbs({ trail, lang }: { trail: Array<{ name: string; path: string }>; lang: Lang }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[12.5px] font-medium text-ink-400">
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((item, index) => {
          const last = index === trail.length - 1;
          return (
            <li key={`${item.path}-${item.name}`} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className="text-ink-600">
                  {item.name}
                </span>
              ) : (
                <Link to={withLang(item.path, lang)} className="transition-colors hover:text-ink-800">
                  {item.name}
                </Link>
              )}
              {!last && (
                <span aria-hidden className="text-ink-300">
                  /
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * The inner-page hero: breadcrumbs, one h1, a short intro, actions and — on
 * wide screens — the code-drawn artwork that belongs to the page.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  trail,
  art,
  actions,
  aside,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  trail: Array<{ name: string; path: string }>;
  /** Which drawn screen belongs to this page (uploaded media wins). */
  art?: PageArtId;
  actions?: boolean;
  aside?: ReactNode;
}) {
  const { t, lang, images } = useSite();
  // A photo the owner uploaded for this page beats the code drawing.
  const uploaded = art ? images[`page-${art}`]?.url?.trim() ? images[`page-${art}`] : undefined : undefined;

  return (
    <section aria-labelledby="page-title" className="section-line relative isolate overflow-hidden bg-cream pt-28 pb-12 sm:pt-36 sm:pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(58% 55% at 6% -5%, rgba(203,211,240,0.85), transparent 65%), radial-gradient(46% 52% at 94% 10%, rgba(255,224,186,0.75), transparent 70%)",
        }}
      />
      <div className="container-x">
        <Breadcrumbs trail={trail} lang={lang} />
        <div className={cn("mt-6 grid items-center gap-10", art !== undefined && "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]")}>
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 id="page-title" className="mt-4 max-w-3xl text-balance text-[clamp(2.15rem,5.2vw,3.65rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-ink-950">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-ink-600">{intro}</p>
            {actions !== false && (
              <div className="mt-7 flex flex-wrap items-center gap-2.5">
                <WhatsAppButton>{t.hero.whatsapp}</WhatsAppButton>
                <Link
                  to={withLang("/contact", lang)}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-ink-200 bg-white px-5 text-[15px] font-medium text-ink-900 transition-colors hover:border-ink-400"
                >
                  {t.footer.cta}
                  <ArrowRight width={15} height={15} />
                </Link>
              </div>
            )}
            {aside}
          </div>

          {art !== undefined && (
            <Reveal dir="scale" className="relative">
              <div className="media-frame aspect-[11/8] w-full rounded-[28px] shadow-[0_30px_80px_-50px_rgba(16,24,40,0.55)]">
                {uploaded ? (
                  uploaded.kind === "video" ? (
                    <video
                      src={uploaded.url}
                      className="h-full w-full object-cover"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={uploaded.url}
                      alt={lang === "am" ? uploaded.alt_am : uploaded.alt_en}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  )
                ) : (
                  <PageArt id={art} />
                )}
              </div>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}

/** A tidy tick list used by every service page. */
export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-[14.5px] leading-relaxed text-ink-700">
          <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700">
            <Check width={12} height={12} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Plain FAQ list — the JSON-LD that goes with it is added by the SEO layer. */
export function FaqList({ items }: { items: Array<{ q: string; a: string }> }) {
  return (
    <dl className="grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <div key={item.q} className="rounded-[22px] border border-ink-900/8 bg-paper p-5 shadow-soft">
          <dt className="text-[15px] leading-snug font-semibold text-ink-950">{item.q}</dt>
          <dd className="mt-2 text-[14px] leading-relaxed text-ink-600">{item.a}</dd>
        </div>
      ))}
    </dl>
  );
}

/** The closing band used at the bottom of inner pages. */
export function CtaBand({ title, body }: { title: string; body: string }) {
  const { t, lang } = useSite();
  return (
    <section className="container-x py-16 sm:py-20">
      <Reveal className="relative overflow-hidden rounded-[32px] border border-white/15 bg-night px-6 py-12 text-center shadow-band sm:px-12 sm:py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(52% 72% at 12% -5%, rgba(244,102,45,0.42), transparent 68%), radial-gradient(48% 68% at 88% 105%, rgba(255,196,110,0.3), transparent 70%), radial-gradient(120% 90% at 50% 140%, rgba(64,42,94,0.45), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-balance text-[1.85rem] leading-[1.1] font-semibold tracking-tight text-white sm:text-[2.5rem]">{title}</h2>
          <p className="mt-4 text-[15.5px] leading-relaxed text-white/70">{body}</p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <WhatsAppButton size="lg">{t.hero.whatsapp}</WhatsAppButton>
            <Link
              to={withLang("/contact", lang)}
              className="inline-flex h-13 items-center gap-2 rounded-full bg-white px-7 text-base font-medium text-ink-950 transition-colors hover:bg-ink-100"
            >
              {t.footer.cta}
              <ArrowRight width={16} height={16} />
            </Link>
          </div>
          <p className="mt-5 text-[12.5px] text-white/45">{t.cta.micro}</p>
        </div>
      </Reveal>
    </section>
  );
}
