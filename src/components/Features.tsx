import { useLang } from "../context/LanguageContext";
import { useSite } from "../lib/useSite";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { FeatureArt } from "./FeatureArt";
import { ArrowUpRight, Pen, Smartphone, MessageCircle, Search, Languages, Zap, Globe, RefreshCw } from "./Icons";
import type { ComponentType } from "react";
import type { SiteImage } from "../lib/cms";
import { cn } from "../utils/cn";

type Slot = {
  Icon: ComponentType<{ width?: number; height?: number; className?: string }>;
  href: string;
  external?: boolean;
};

/** The eight promises, in the order the copy lists them. */
const slots: Slot[] = [
  { Icon: Pen, href: "#prototype" },
  { Icon: Smartphone, href: "#work" },
  { Icon: MessageCircle, href: "whatsapp", external: true },
  { Icon: Search, href: "#process" },
  { Icon: Languages, href: "#prototype" },
  { Icon: Zap, href: "#pricing" },
  { Icon: Globe, href: "#pricing" },
  { Icon: RefreshCw, href: "#prototype" },
];

/**
 * Card artwork: an upload from the dashboard (image or video) wins; otherwise
 * the built-in code drawing for that slot is shown.
 */
function FeatureMedia({ index, media, Icon }: { index: number; media?: SiteImage; Icon: Slot["Icon"] }) {
  const uploaded = media?.url?.trim();

  return (
    <div className="media-frame relative aspect-[11/7] w-full rounded-[20px] ring-1 ring-inset ring-ink-900/5">
      {uploaded ? (
        media?.kind === "video" ? (
          <video
            src={uploaded}
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        ) : (
          <img
            src={uploaded}
            alt={media?.alt_en ?? ""}
            className="h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            loading="lazy"
            decoding="async"
          />
        )
      ) : (
        <FeatureArt index={index} />
      )}

      <span className="absolute top-3 left-3 grid h-9 w-9 place-items-center rounded-xl bg-white/85 text-ink-900 shadow-soft ring-1 ring-ink-900/5 backdrop-blur transition-colors duration-500 group-hover:bg-ink-950 group-hover:text-white">
        <Icon width={16} height={16} />
      </span>
    </div>
  );
}

export function Features() {
  const { t } = useLang();
  const { wa, images } = useSite();

  return (
    <section id="services" className="scroll-mt-32 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={t.features.eyebrow} title={t.features.title} subtitle={t.features.subtitle} />
        </Reveal>

        <ul className="mt-12 grid list-none grid-cols-1 gap-5 p-0 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.features.items.map((f, i) => {
            const slot = slots[i % slots.length];
            const href = slot.href === "whatsapp" ? wa() : slot.href;
            const label = t.features.cardCta?.[i] ?? t.features.items[i].title;
            const media = images[`feature-${i + 1}`];

            return (
              <Reveal as="li" key={f.title} delay={(i % 4) * 70} className="h-full">
                <article className="group card-lift flex h-full flex-col rounded-[26px] border border-ink-900/8 bg-white p-2.5 shadow-soft">
                  <FeatureMedia index={i} media={media} Icon={slot.Icon} />

                  <div className="flex flex-1 flex-col px-3 pt-4 pb-2.5">
                    <h3 className="text-[17px] leading-snug font-semibold tracking-tight text-balance text-ink-950">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink-500">{f.desc}</p>

                    <div className="mt-auto pt-5">
                      <a
                        href={href}
                        target={slot.external ? "_blank" : undefined}
                        rel={slot.external ? "noopener noreferrer" : undefined}
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full border border-ink-900/10 px-3.5 py-2",
                          "text-[13px] font-medium text-ink-800 transition-all duration-300",
                          "hover:border-ink-950 hover:bg-ink-950 hover:text-white",
                        )}
                      >
                        {label}
                        <ArrowUpRight
                          width={14}
                          height={14}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
