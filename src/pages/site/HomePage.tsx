import { sectionOn } from "../../lib/cms";
import { useSite } from "../../lib/useSite";
import { Link } from "../../lib/router";
import { withLang } from "../../lib/routes";
import { Hero } from "../../components/Hero";
import { Proof } from "../../components/Proof";
import { Showcase } from "../../components/Showcase";
import { ServicesGrid } from "../../components/ServicesGrid";
import { Features } from "../../components/Features";
import { Process } from "../../components/Process";
import { Trust } from "../../components/Trust";
import { Reviews } from "../../components/Reviews";
import { Pricing } from "../../components/Pricing";
import { Compare } from "../../components/Compare";
import { Why } from "../../components/Why";
import { FAQ } from "../../components/FAQ";
import { PrototypeForm } from "../../components/PrototypeForm";
import { CTA } from "../../components/CTA";
import { ArrowRight } from "../../components/Icons";
import { Reveal } from "../../components/Reveal";
import { Eyebrow } from "../../components/ui";

/** The hub: short, fast, and the entry point into every other page. */
export function HomePage() {
  const { config, lang } = useSite();
  const on = (key: Parameters<typeof sectionOn>[1]) => sectionOn(config, key);

  return (
    <>
      <Hero />
      <Proof />

      {/* HOW IT WORKS — the four steps, right after the proof strip */}
      {on("process") && <Process />}

      {on("showcase") && <Showcase />}

      {/* Services — the front door to the five inner pages */}
      <section id="services" className="section-line scroll-mt-32 bg-cream py-16 sm:py-20">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl">
              <Eyebrow>{lang === "am" ? "አገልግሎቶች" : "What we build"}</Eyebrow>
              <h2 className="mt-4 text-balance text-[2rem] leading-[1.06] font-semibold tracking-tightest text-ink-950 sm:text-[2.75rem]">
                {lang === "am" ? "አምስት ነገሮች፣ በአንድ ቦታ።" : "Five things, built properly."}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-500">
                {lang === "am"
                  ? "ድረ-ገጽ፣ ብጁ ሶፍትዌር፣ CMS፣ የትምህርት ቤት አስተዳደርና የሞባይል አፖች — ለኢትዮጵያ ንግዶች በአማርኛና በእንግሊዝኛ።"
                  : "Websites, custom software, CMS dashboards, school management systems and mobile apps — for Ethiopian businesses, in Amharic and English."}
              </p>
            </div>
            <Link
              to={withLang("/services", lang)}
              className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink-800 hover:text-accent-700"
            >
              {lang === "am" ? "ሁሉንም አገልግሎቶች" : "All services"}
              <ArrowRight width={15} height={15} />
            </Link>
          </Reveal>

          <div className="mt-8">
            <ServicesGrid limit={5} />
          </div>
        </div>
      </section>

      {on("features") && <Features />}
      {on("pricing") && <Pricing />}
      {on("compare") && <Compare />}
      {on("trust") && <Trust />}
      {on("reviews") && <Reviews />}
      {on("why") && <Why />}
      {on("faq") && <FAQ />}
      {on("prototype") && <PrototypeForm />}
      {on("cta") && <CTA />}
    </>
  );
}
