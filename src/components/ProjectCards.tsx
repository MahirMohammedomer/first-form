import { useMemo } from "react";
import { localized, localizedList } from "../lib/cms";
import { Link } from "../lib/router";
import { withLang } from "../lib/routes";
import { useSite } from "../lib/useSite";
import { Reveal } from "./Reveal";
import { ArrowUpRight, Smartphone } from "./Icons";
import { useLiveShot } from "../lib/liveShot";
import { cn } from "../utils/cn";

/**
 * The card picture: the poster on disk paints instantly, the live capture of
 * the site fades in over it as soon as the capture service answers.
 */
function CardThumb({
  project,
  alt,
}: {
  project: { id: string; url: string; image_url?: string };
  alt: string;
}) {
  const uploaded = project.image_url?.trim();
  const { src, status, onLoad, onError } = useLiveShot(project.url, 640);

  return (
    <>
      <img
        src={uploaded || `/shots/${project.id}-card.webp`}
        alt={alt}
        loading="lazy"
        decoding="async"
        width={640}
        height={400}
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      {!uploaded && src && status !== "failed" && (
        <img
          src={src}
          alt=""
          aria-hidden
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={onLoad}
          onError={onError}
          data-live-shot
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 group-hover:scale-[1.03]",
            status === "ready" ? "opacity-100" : "opacity-0",
          )}
        />
      )}
    </>
  );
}

/** Real projects from the CMS, as cards that link out to the live site. */
export function ProjectCards({ limit = 6, exclude }: { limit?: number; exclude?: string }) {
  const { lang, projects } = useSite();
  const rows = useMemo(
    () =>
      projects
        .filter((project) => project.visible && project.url && project.id !== exclude)
        .sort((a, b) => Number(b.featured) - Number(a.featured) || a.sort_order - b.sort_order)
        .slice(0, limit),
    [projects, limit, exclude],
  );

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {rows.map((project, index) => {
        const name = localized(project, "name", lang);
        const category = localized(project, "category", lang);
        const description = localized(project, "description", lang);
        const tags = localizedList(project as unknown as object, "tags", lang);
        const host = (() => {
          try {
            return new URL(project.url).host.replace(/^www\./, "");
          } catch {
            return "";
          }
        })();

        return (
          <Reveal as="li" key={project.id} delay={Math.min(index, 4) * 60} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-ink-900/8 bg-paper shadow-soft">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-[16/10] overflow-hidden bg-[#eef1e7]"
                aria-label={`${name} — ${host}`}
              >
                <CardThumb project={project} alt={`${name} ${lang === "am" ? "ድረ-ገጽ" : "website"}`} />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-ink-800 backdrop-blur">
                  {lang === "am" ? "በስራ ላይ" : "Live"}
                </span>
              </a>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11.5px] font-semibold tracking-[0.14em] text-ink-400 uppercase">{category}</p>
                <h3 className="mt-2 text-[18px] leading-snug font-semibold tracking-tight text-ink-950">{name}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{description}</p>
                {tags.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {tags.slice(0, 3).map((tag) => (
                      <li key={tag} className="rounded-full bg-white px-2.5 py-1 text-[11.5px] font-medium text-ink-600">
                        {tag}
                      </li>
                    ))}
                  </ul>
                )}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[13.5px] font-medium text-ink-900 hover:text-accent-600"
                >
                  {lang === "am" ? "ድረ-ገጹን ይመልከቱ" : "Visit live site"}
                  <ArrowUpRight width={14} height={14} />
                </a>
              </div>
            </article>
          </Reveal>
        );
      })}
    </ul>
  );
}

/** Rolldesk sits beside the websites: our own app, with its own case study. */
export function CaseStudyCard({ className }: { className?: string }) {
  const { lang } = useSite();
  return (
    <Reveal
      as="article"
      className={className}
      dir="scale"
    >
      <Link
        to={withLang("/work/rolldesk", lang)}
        className="group grid overflow-hidden rounded-[26px] bg-ink-950 text-white sm:grid-cols-[1.05fr_1fr]"
      >
        <div className="p-6 sm:p-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11.5px] font-semibold tracking-[0.12em] uppercase">
            <Smartphone width={12} height={12} />
            {lang === "am" ? "የእኛ ምርት" : "Our own product"}
          </span>
          <h3 className="mt-4 text-[26px] leading-tight font-semibold tracking-tight">Rolldesk</h3>
          <p className="mt-2 max-w-sm text-[14.5px] leading-relaxed text-white/65">
            {lang === "am"
              ? "የስኬት ኪራይ ሱቆች ዴስክ በስልክ — ክምችት፣ ኪራይ፣ ተቀማጭና መመለስ።"
              : "A skate rental desk in your pocket — inventory, check-out, deposits and returns in three taps."}
          </p>
          <span className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-white">
            {lang === "am" ? "የስራ ጥናቱን ይመልከቱ" : "Read the case study"}
            <ArrowUpRight width={14} height={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
        <div aria-hidden className="relative min-h-[190px] overflow-hidden bg-gradient-to-br from-[#16223c] to-night">
          <div className="absolute inset-0 grid place-items-center p-6">
            <div className="w-[132px] rounded-[22px] bg-white/95 p-2 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.8)]">
              <div className="rounded-[16px] bg-white p-2">
                <p className="text-[8px] font-semibold tracking-wide text-ink-400 uppercase">Today</p>
                <p className="text-[17px] leading-none font-semibold text-ink-950">18 out</p>
                <div className="mt-2 space-y-1">
                  {[0, 1, 2].map((row) => (
                    <div key={row} className="flex items-center gap-1.5 rounded-md bg-[#f4f4ef] px-1.5 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span className="h-1 flex-1 rounded bg-ink-200" />
                      <span className="h-1 w-4 rounded bg-ink-300" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
