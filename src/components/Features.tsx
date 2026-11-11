import { useLang } from "../context/LanguageContext";
import { useSite } from "../lib/useSite";
import { useParallax } from "../lib/parallax";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import { ArrowUpRight, Pen, Smartphone, MessageCircle, Search, Languages, Zap, Globe, RefreshCw } from "./Icons";
import type { ComponentType } from "react";
import { cn } from "../utils/cn";

type Art = {
  /** file inside /public/features */
  file: string;
  Icon: ComponentType<{ width?: number; height?: number; className?: string }>;
  /** where the card's action goes */
  href: string;
  external?: boolean;
  /** vertical float of the artwork, in px */
  drift: number;
};

/** The eight pictures that go with the eight promises, in the same order. */
const art: Art[] = [
  { file: "custom-design", Icon: Pen, href: "#prototype", drift: 14 },
  { file: "mobile-first", Icon: Smartphone, href: "#work", drift: 20 },
  { file: "chat-buttons", Icon: MessageCircle, href: "whatsapp", external: true, drift: 16 },
  { file: "found-on-google", Icon: Search, href: "#process", drift: 22 },
  { file: "bilingual", Icon: Languages, href: "#prototype", drift: 14 },
  { file: "speed", Icon: Zap, href: "#pricing", drift: 20 },
  { file: "setup-handled", Icon: Globe, href: "#pricing", drift: 16 },
  { file: "easy-updates", Icon: RefreshCw, href: "#prototype", drift: 22 },
];

/**
 * Frame + drifting artwork for one feature card.
 * The wrapper is 12% taller than the frame and floats ±drift px, so the picture
 * never shows a cut edge while it slides.
 */
function FeatureMedia({ file, Icon, drift }: { file: string; Icon: Art["Icon"]; drift: number }) {
  const ref = useParallax<HTMLDivElement>(drift);

  return (
    <div className="media-frame aspect-[11/7] w-full rounded-[20px] ring-1 ring-inset ring-ink-900/5">
      <div ref={ref} className="absolute inset-x-0 -inset-y-[12%]">
        <img
          src={`/features/${file}.webp`}
          alt=""
          width={1100}
          height={600}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
        />
      </div>

      <span className="absolute top-3 left-3 grid h-9 w-9 place-items-center rounded-xl bg-white/85 text-ink-900 shadow-soft ring-1 ring-ink-900/5 backdrop-blur transition-colors duration-500 group-hover:bg-ink-950 group-hover:text-white">
        <Icon width={16} height={16} />
      </span>
    </div>
  );
}

export function Features() {
  const { t } = useLang();
  const { wa } = useSite();

  return (
    <section id="services" className="scroll-mt-32 bg-gradient-to-b from-white via-[#fafaf5] to-white py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={t.features.eyebrow} title={t.features.title} subtitle={t.features.subtitle} />
        </Reveal>

        <ul className="mt-12 grid list-none grid-cols-1 gap-5 p-0 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {t.features.items.map((f, i) => {
            const meta = art[i % art.length];
            const href = meta.href === "whatsapp" ? wa() : meta.href;
            const label = t.features.cardCta?.[i] ?? t.features.items[i].title;

            return (
              <Reveal as="li" key={f.title} delay={(i % 4) * 70} className="h-full">
                <article className="group card-lift flex h-full flex-col rounded-[26px] border border-ink-900/8 bg-white p-2.5 shadow-soft">
                  <FeatureMedia file={meta.file} Icon={meta.Icon} drift={meta.drift} />

                  <div className="flex flex-1 flex-col px-3 pt-4 pb-2.5">
                    <h3 className="text-[17px] leading-snug font-semibold tracking-tight text-balance text-ink-950">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink-500">{f.desc}</p>

                    <div className="mt-auto pt-5">
                      <a
                        href={href}
                        target={meta.external ? "_blank" : undefined}
                        rel={meta.external ? "noopener noreferrer" : undefined}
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
