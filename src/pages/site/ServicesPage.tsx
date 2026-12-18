import type { ServiceId } from "../../lib/routes";
import { CtaBand, CheckList, PageHero } from "../../components/Page";
import { ServicesGrid } from "../../components/ServicesGrid";
import { Process } from "../../components/Process";
import { Reveal } from "../../components/Reveal";
import { Link } from "../../lib/router";
import { SERVICE_IDS, withLang } from "../../lib/routes";
import { useSite } from "../../lib/useSite";
import { ArrowRight } from "../../components/Icons";

export function ServicesPage() {
  const { lang, t } = useSite();
  const am = lang === "am";
  const copy = t.pages.services;

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        trail={[
          { name: am ? "መግቢያ" : "Home", path: "/" },
          { name: am ? "አገልግሎቶች" : "Services", path: "/services" },
        ]}
      />

      <section className="container-x pb-16 sm:pb-20">
        <ServicesGrid />
      </section>

      <section className="bg-[#fbfaf6] py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 className="text-balance text-[1.8rem] leading-[1.12] font-semibold tracking-tight text-ink-950 sm:text-[2.3rem]">
              {copy.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-500">
              {copy.headingBody}
            </p>
          </div>
          <CheckList
            items={
              copy.items ?? []
            }
          />
        </div>
      </section>

      <Process />

      <section className="container-x py-16">
        <h2 className="text-[1.6rem] font-semibold tracking-tight text-ink-950">{copy.subheading}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {SERVICE_IDS.slice(0, 3).map((id) => (
            <Reveal as="li" key={id}>
              <Link
                to={withLang(`/services/${id}`, lang)}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-ink-900/8 bg-paper px-5 py-4 shadow-soft hover:shadow-lift"
              >
                <span className="text-[14.5px] font-semibold text-ink-950">{t.pages[`services/${id}` as `services/${ServiceId}`].name}</span>
                <ArrowRight width={15} height={15} className="text-ink-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <CtaBand title={copy.cta?.title ?? ""} body={copy.cta?.body ?? ""} />
    </>
  );
}
