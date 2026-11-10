import { useLang } from "../context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeader } from "./ui";
import {
  Pen,
  Smartphone,
  MessageCircle,
  Search,
  Languages,
  Zap,
  Globe,
  RefreshCw,
  ArrowRight,
} from "./Icons";

const icons = [Pen, Smartphone, MessageCircle, Search, Languages, Zap, Globe, RefreshCw];

export function Features() {
  const { t } = useLang();
  const f = t.features;

  return (
    <section id="services" className="scroll-mt-24 py-20 sm:py-28">
      <div className="container-x">
        <Reveal>
          <SectionHeader eyebrow={f.eyebrow} title={f.title} subtitle={f.subtitle} />
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {f.items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal as="li" key={item.title} delay={i * 70}>
                <article className="group flex flex-col rounded-[24px] border border-ink-900/8 bg-white p-8 shadow-soft transition-all duration-300 hover:border-ink-950/20 hover:shadow-lift">
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-ink-50 text-ink-900 ring-1 ring-ink-900/5 group-hover:bg-ink-950 group-hover:text-white transition-all duration-300">
                    <Icon width={22} height={22} />
                  </div>
                  <h3 className="mt-8 text-[18px] font-semibold leading-snug tracking-tight text-ink-950 group-hover:text-ink-950">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-ink-500">
                    {item.desc}
                  </p>
                  <a
                    href="#prototype"
                    className="mt-8 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent-600 hover:text-accent-700"
                  >
                    Get started <ArrowRight width={14} height={14} />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
