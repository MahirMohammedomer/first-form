import { useMemo } from "react";
import { useSite } from "../lib/useSite";
import { Link } from "../lib/router";
import { SERVICES } from "../content/services";
import { serviceText } from "../content/pages";
import { SERVICE_IDS, withLang, type ServiceId } from "../lib/routes";
import { cn } from "../utils/cn";
import { ArrowRight, Award, Calendar, Cart, Globe, Pen, Settings, Smartphone } from "./Icons";
import { Reveal } from "./Reveal";
import { Eyebrow } from "./ui";

const ICONS = {
  globe: Globe,
  code: Pen,
  cms: Settings,
  school: Award,
  app: Smartphone,
  cart: Cart,
  calendar: Calendar,
};

export function ServiceIcon({ id, className }: { id: ServiceId; className?: string }) {
  const { lang } = useSite();
  const Icon = ICONS[SERVICES[lang][id].icon];
  return <Icon width={18} height={18} className={className} />;
}

/**
 * The collage cards: warm dot-paper tiles with a matte clay scene on top and
 * a numbered tag — the same family as the update-log pages of the reference
 * sites. Scenes are generated artwork, tuned to one palette, on the same
 * paper tone as the card so the whole tile reads as one object.
 */
export function ServicesGrid({ compact = false, exclude, limit }: { compact?: boolean; exclude?: ServiceId; limit?: number }) {
  const { lang, t } = useSite();
  const list = useMemo(() => {
    const base = SERVICE_IDS.filter((id) => id !== exclude);
    return limit ? base.slice(0, limit) : base;
  }, [exclude, limit]);

  return (
    <ul className={cn("grid gap-4 sm:gap-5", compact ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3")}>
      {list.map((id, index) => {
        const copy = serviceText(t.pages, id);
        return (
          <Reveal as="li" key={id} delay={Math.min(index, 4) * 70} className="h-full">
            <Link
              to={withLang(`/services/${id}`, lang)}
              className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-ink-900/8 bg-[#faf6ec] shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
            >
              {/* scene plate */}
              <div className="dot-grid relative aspect-[5/4] overflow-hidden border-b border-ink-900/8 bg-[#f6f1e6]">
                <img
                  src={`/art/services/${id}.webp`}
                  alt={lang === "am" ? `${copy.name} — የቅድመ እይታ ምስል` : `${copy.name} — preview artwork`}
                  width={880}
                  height={704}
                  loading={index < 3 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover object-[50%_38%] transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                />
                {/* numbered tag, centred on the seam — the update-log pill */}
                <span className="absolute top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-ink-900/15 bg-[#fbf8ef]/85 py-1 pr-3.5 pl-2.5 backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-accent-500" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-ink-800">
                    {lang === "am" ? "አገልግሎት" : "Service"} {String(index + 1).padStart(2, "0")}
                  </span>
                </span>
              </div>

              {/* copy plate */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <h3 className="text-[19px] leading-snug font-semibold tracking-tight text-ink-950">{copy.name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{copy.summary}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13.5px] font-semibold text-ink-900">
                  {lang === "am" ? "እንዴት እንደሚሰራ ይመልከቱ" : "See how it works"}
                  <ArrowRight width={14} height={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </ul>
  );
}

/** A compact row of links to the other services — good for internal linking. */
export function RelatedServices({ current }: { current: ServiceId }) {
  const { lang, t } = useSite();
  const copy = SERVICES[lang][current];

  return (
    <section className="container-x pb-4">
      <h2 className="text-[13px] font-semibold tracking-[0.16em] text-ink-400 uppercase">
        {lang === "am" ? "ተዛማጅ አገልግሎቶች" : "Related services"}
      </h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-3">
        {copy.related.map((id) => (
          <li key={id}>
            <Link
              to={withLang(`/services/${id}`, lang)}
              className="group flex items-center justify-between gap-3 rounded-2xl border border-ink-900/8 bg-paper px-5 py-4 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift"
            >
              <span className="min-w-0">
                <span className="block truncate text-[14.5px] font-semibold text-ink-950">{serviceText(t.pages, id).name}</span>
                <span className="mt-0.5 block truncate text-[12.5px] text-ink-500">{serviceText(t.pages, id).summary}</span>
              </span>
              <ArrowRight width={16} height={16} className="shrink-0 text-ink-400 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServicesIntro({ lang }: { lang: "en" | "am" }) {
  return <Eyebrow>{lang === "am" ? "አገልግሎቶች" : "Services"}</Eyebrow>;
}
