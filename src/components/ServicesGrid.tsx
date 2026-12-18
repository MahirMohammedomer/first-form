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

/** The five services, as cards that link to their own page. */
export function ServicesGrid({ compact = false, exclude }: { compact?: boolean; exclude?: ServiceId }) {
  const { lang, t } = useSite();
  const list = useMemo(() => SERVICE_IDS.filter((id) => id !== exclude), [exclude]);

  return (
    <ul className={cn("grid gap-4", compact ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3")}>
      {list.map((id, index) => {
        const copy = serviceText(t.pages, id);
        const Icon = ICONS[SERVICES[lang][id].icon];
        return (
          <Reveal as="li" key={id} delay={Math.min(index, 4) * 60} className="h-full">
            <Link
              to={withLang(`/services/${id}`, lang)}
              className="group flex h-full flex-col rounded-[26px] border border-ink-900/8 bg-paper p-6 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-accent-50 text-accent-600 ring-1 ring-accent-100 transition-all duration-500 group-hover:bg-night group-hover:text-white group-hover:ring-night">
                <Icon width={19} height={19} />
              </span>
              <h3 className="mt-5 text-[18.5px] leading-snug font-semibold tracking-tight text-ink-950">{copy.name}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-ink-500">{copy.summary}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13.5px] font-medium text-ink-900">
                {lang === "am" ? "ተጨማሪ ይመልከቱ" : "Explore"}
                <ArrowRight width={14} height={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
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
