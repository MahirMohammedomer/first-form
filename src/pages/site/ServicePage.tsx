import type { ServiceId } from "../../lib/routes";
import { CtaBand, CheckList, FaqList, PageHero } from "../../components/Page";
import type { PageArtId } from "../../components/PageArt";
import { CaseStudyCard, ProjectCards } from "../../components/ProjectCards";
import { RelatedServices, ServiceIcon } from "../../components/ServicesGrid";
import { Reveal } from "../../components/Reveal";
import { Link } from "../../lib/router";
import { withLang, type Route } from "../../lib/routes";
import { useSite } from "../../lib/useSite";
import { ArrowRight, WhatsAppIcon } from "../../components/Icons";
import { cn } from "../../utils/cn";

/** Each service page draws the screen that belongs to that service. */
const PAGE_ART: Record<string, PageArtId> = {
  "business-websites": "business-websites",
  "ecommerce-websites": "ecommerce-websites",
  "booking-systems": "booking-systems",
  "custom-software": "custom-software",
  cms: "cms",
  "school-management-system": "school-management-system",
  "mobile-apps": "mobile-apps",
};

export function ServicePage({ route }: { route: Route }) {
  const { lang, t, wa } = useSite();
  const id = route.service;
  if (!id) return null;
  // The text lives in the site document, so the dashboard can rewrite this page.
  const copy = t.pages[`services/${id}` as `services/${ServiceId}`];

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
        art={PAGE_ART[id]}
        trail={[
          { name: lang === "am" ? "መግቢያ" : "Home", path: "/" },
          { name: lang === "am" ? "አገልግሎቶች" : "Services", path: "/services" },
          { name: copy.name, path: route.path },
        ]}
      />

      {/* What you get — three short promises */}
      <section className="container-x pb-4">
        <h2 className="sr-only">{lang === "am" ? "የሚያገኙት" : "What you get"}</h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {copy.cards.map((item, index) => (
            <Reveal as="li" key={item.title} delay={index * 70} className="h-full rounded-[24px] border border-ink-900/8 bg-paper p-6 shadow-soft">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink-900 shadow-soft">
                <ServiceIcon id={id} />
              </span>
              <h3 className="mt-4 text-[16.5px] leading-snug font-semibold text-ink-950">{item.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-500">{item.body}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* What's included + price/contact card */}
      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <div>
            <h2 className="text-balance text-[1.85rem] leading-[1.12] font-semibold tracking-tight text-ink-950 sm:text-[2.35rem]">
              {lang === "am" ? "በዚህ አገልግሎት ውስጥ ያለው" : "What's included"}
            </h2>
            <CheckList className="mt-6" items={copy.includes} />
          </div>

          <Reveal dir="up" className="rounded-[26px] bg-ink-950 p-6 text-white sm:p-8">
            <p className="text-[11.5px] font-semibold tracking-[0.16em] text-white/50 uppercase">
              {lang === "am" ? "ከመክፈል በፊት" : "Before you pay"}
            </p>
            <p className="mt-3 text-[19px] leading-snug font-semibold">
              {lang === "am"
                ? "የራስዎን ናሙና በ24–48 ሰዓት ያገኛሉ። ካልወደዱት ምንም አይከፍሉም።"
                : "You see a working prototype of your own project in 24–48 hours. If you don't like it, you pay nothing."}
            </p>
            <ul className="mt-6 space-y-2.5 text-[13.5px] text-white/65">
              {(lang === "am"
                ? ["ግልጽ ዋጋ ከመጀመሪያው ቀን", "ክፍያ 50% ካጸደቁ በኋላ", "ኮዱና ጎራው የእርስዎ ነው"]
                : ["A fixed price, agreed before we start", "50% after you approve the prototype", "The code and the domain are yours"]
              ).map((line) => (
                <li key={line} className="flex gap-2">
                  <span aria-hidden className="text-emerald-400">
                    ✓
                  </span>
                  {line}
                </li>
              ))}
            </ul>
            <a
              href={wa()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-[15px] font-semibold text-ink-950 transition-colors hover:bg-ink-100"
            >
              <WhatsAppIcon width={16} height={16} />
              {t.hero.whatsapp}
            </a>
            <Link
              to={withLang("/contact", lang)}
              className="mt-2.5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 text-[15px] font-medium text-white transition-colors hover:border-white/45"
            >
              {t.footer.cta}
              <ArrowRight width={15} height={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Long-form explanation — the part search engines actually read */}
      <section className="bg-[#fbfaf6] py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-[11.5px] font-semibold tracking-[0.16em] text-accent-600 uppercase">
              {lang === "am" ? "ዝርዝር" : "In detail"}
            </p>
            <h2 className="mt-3 text-balance text-[1.8rem] leading-[1.14] font-semibold tracking-tight text-ink-950 sm:text-[2.2rem]">
              {copy.sections[0]?.title}
            </h2>
          </div>
          <div className="space-y-8">
            {copy.sections.map((section) => (
              <article key={section.title}>
                <h3 className="text-[17px] font-semibold text-ink-950">{section.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.75] text-ink-600">{section.body}</p>
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2 text-[13.5px] leading-relaxed text-ink-600">
                        <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-500" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Related work */}
      <section className="container-x py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[1.8rem] leading-tight font-semibold tracking-tight text-ink-950 sm:text-[2.15rem]">
            {lang === "am" ? "በተግባር" : "In the wild"}
          </h2>
          <Link
            to={withLang("/work", lang)}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-700 hover:text-ink-950"
          >
            {lang === "am" ? "ሁሉንም ሥራዎች" : "All work"}
            <ArrowRight width={14} height={14} />
          </Link>
        </div>
        <div className="mt-6 space-y-5">
          {id === "mobile-apps" && <CaseStudyCard />}
          <ProjectCards limit={3} />
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x pb-4">
        <h2 className="text-[1.8rem] leading-tight font-semibold tracking-tight text-ink-950 sm:text-[2.15rem]">
          {lang === "am" ? "ተደጋጋሚ ጥያቄዎች" : "Questions about this"}
        </h2>
        <div className={cn("mt-6", copy.faqs.length > 0 && "max-w-5xl")}>
          <FaqList items={copy.faqs} />
        </div>
      </section>

      <div className="mt-14">
        <RelatedServices current={id} />
      </div>

      <CtaBand title={copy.cta.title} body={copy.cta.body} />
    </>
  );
}
