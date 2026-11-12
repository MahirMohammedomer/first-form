import { SERVICES } from "../../content/services";
import { CtaBand, CheckList, PageHero } from "../../components/Page";
import { ServicesGrid } from "../../components/ServicesGrid";
import { Process } from "../../components/Process";
import { Reveal } from "../../components/Reveal";
import { Link } from "../../lib/router";
import { SERVICE_IDS, withLang } from "../../lib/routes";
import { useSite } from "../../lib/useSite";
import { ArrowRight } from "../../components/Icons";

export function ServicesPage() {
  const { lang } = useSite();
  const am = lang === "am";

  return (
    <>
      <PageHero
        eyebrow={am ? "አገልግሎቶች" : "Services"}
        title={am ? "ድረ-ገጽ፣ ሶፍትዌርና አፕ — ለንግድዎ የሚሠራ።" : "Websites, software and apps that actually run your business."}
        intro={
          am
            ? "እያንዳንዱ አገልግሎት የራሱ ገጽ፣ የራሱ ዋጋና የራሱ ሂደት አለው። ይምረጡ፤ ናሙናውን ከመክፈል በፊት ያያሉ።"
            : "Each service has its own page, its own price and its own path to launch. Pick one — you see a working prototype before you pay."
        }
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
              {am ? "በሁሉም አገልግሎት ውስጥ ያለ" : "Included in every service"}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-500">
              {am
                ? "ዋጋው ከመጀመሩ በፊት ይስማማል። ኮዱ፣ ጎራውና ይዘቱ የእርስዎ ናቸው።"
                : "The price is agreed before we start, and the code, the domain and the content stay yours."}
            </p>
          </div>
          <CheckList
            items={
              am
                ? [
                    "በአማርኛና በእንግሊዝኛ ይዘት",
                    "በስልክ ላይ ፈጣን ገጽ",
                    "የፍለጋ ምርጫ (SEO) መሠረት",
                    "ከመስመር ውጭ ማሻሻያ ሳይኖር — ቀላል ዳሽቦርድ",
                    "ከስልክ ጋር የተጣመረ ንድፍ",
                    "የአንድ ዓመት የቴክኒክ ድጋፍ",
                  ]
                : [
                    "Amharic and English copy",
                    "A fast page on a mid-range phone",
                    "Search-engine basics: titles, sitemap, schema",
                    "A simple dashboard for editing — no developer needed",
                    "Design that works on the phone your customers use",
                    "One year of technical support",
                  ]
            }
          />
        </div>
      </section>

      <Process />

      <section className="container-x py-16">
        <h2 className="text-[1.6rem] font-semibold tracking-tight text-ink-950">{am ? "በፍጥነት ይወስኑ" : "Not sure which one?"}</h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {SERVICE_IDS.slice(0, 3).map((id) => (
            <Reveal as="li" key={id}>
              <Link
                to={withLang(`/services/${id}`, lang)}
                className="group flex items-center justify-between gap-3 rounded-2xl bg-[#f6f5f0] px-5 py-4 hover:bg-[#f1efe8]"
              >
                <span className="text-[14.5px] font-semibold text-ink-950">{SERVICES[lang][id].name}</span>
                <ArrowRight width={15} height={15} className="text-ink-400 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <CtaBand
        title={am ? "ከየት እንጀምር?" : "Where do we start?"}
        body={
          am
            ? "የንግድዎን ስምና ምን እንደሚሠሩ ይንገሩን። በ24–48 ሰዓት የራስዎን ናሙና እንልካለን።"
            : "Tell us your business name and what you do. We send a working prototype of your own site within 24–48 hours."
        }
      />
    </>
  );
}
