import { ROLDLESK } from "../../content/caseStudy";
import { CtaBand, FaqList, PageHero } from "../../components/Page";
import { CaseStudyCard, ProjectCards } from "../../components/ProjectCards";
import { Reveal } from "../../components/Reveal";
import { Reviews } from "../../components/Reviews";
import { useSite } from "../../lib/useSite";
import { Link } from "../../lib/router";
import { withLang } from "../../lib/routes";
import { ArrowUpRight, Smartphone } from "../../components/Icons";

export function WorkPage() {
  const { lang } = useSite();
  const am = lang === "am";

  return (
    <>
      <PageHero
        eyebrow={am ? "ሥራዎች" : "Our work"}
        title={am ? "ድረ-ገጾች እና አፖች፣ በቀጥታ የሚሠሩ።" : "Websites and apps, live right now."}
        intro={
          am
            ? "የሚከተሉት ሁሉም እንደነዚህ ያሉ እውነተኛ ፕሮጀክቶች ናቸው — ይክፈቷቸው፣ ይመልከቷቸው። ምንም የተዘጋጀ ምስል የለም።"
            : "Every project below is a real, live site — open them and look. No mocked-up screenshots, no stock portfolios."
        }
        trail={[
          { name: am ? "መግቢያ" : "Home", path: "/" },
          { name: am ? "ሥራዎች" : "Work", path: "/work" },
        ]}
      />

      <section className="container-x pb-16 sm:pb-20">
        <ProjectCards limit={9} />
      </section>

      <section className="container-x pb-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-ink-950 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-white uppercase">
              <Smartphone width={12} height={12} /> {am ? "ሞባይል አፕ" : "Mobile app"}
            </p>
            <h2 className="mt-3 text-[1.8rem] leading-tight font-semibold tracking-tight text-ink-950 sm:text-[2.2rem]">
              Rolldesk — {am ? "የእኛ ምርት" : "our own product"}
            </h2>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink-500">
              {am
                ? "የስኬት ኪራይ ሱቆች ዴስክ በስልክ። ክምችት፣ ኪራይ፣ ተቀማጭ፣ መመለስና የቀን ገቢ — በሦስት ንክኪ።"
                : "A rental desk for skate shops in your pocket. Inventory, check-out, deposits, returns and daily takings — in three taps."}
            </p>
          </div>
          <Link
            to={withLang("/work/rolldesk", lang)}
            className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-800 hover:text-accent-600"
          >
            {am ? "ሙሉ ጥናቱ" : "Full case study"}
            <ArrowUpRight width={14} height={14} />
          </Link>
        </div>
        <div className="mt-6">
          <CaseStudyCard />
        </div>
      </section>

      <Reviews />

      <CtaBand
        title={am ? "ቀጣዩ ሥራችን የእርስዎ ይሁን።" : "Let the next one be yours."}
        body={am ? "የንግድዎን ስም ይላኩ፤ ናሙና በ24–48 ሰዓት።" : "Send your business name and get your own prototype in 24–48 hours."}
      />
    </>
  );
}

export function CaseRolldeskPage() {
  const { lang } = useSite();
  const am = lang === "am";
  const copy = ROLDLESK[lang];

  return (
    <>
      <PageHero
        eyebrow={copy.eyebrow}
        title={copy.h1}
        intro={copy.intro}
        art="rolldesk"
        trail={[
          { name: am ? "መግቢያ" : "Home", path: "/" },
          { name: am ? "ሥራዎች" : "Work", path: "/work" },
          { name: "Rolldesk", path: "/work/rolldesk" },
        ]}
      />

      {/* Screens */}
      <section className="container-x pb-16 sm:pb-20">
        <h2 className="sr-only">{am ? "የአፑ ገጾች" : "App screens"}</h2>
        <ul className="grid gap-5 sm:grid-cols-3">
          {copy.screens.map((screen, index) => (
            <Reveal as="li" key={screen.title} delay={index * 80}>
              <div className="rounded-[26px] bg-[#f6f5f0] p-4">
                <div className="relative aspect-[9/17] overflow-hidden rounded-[20px] bg-gradient-to-b from-[#162a63] via-[#1d2f66] to-ink-950 p-3">
                  <div className="mx-auto mt-1 h-1 w-10 rounded-full bg-white/25" />
                  <div className="mt-3 rounded-2xl bg-white p-3">
                    <p className="text-[9px] font-semibold tracking-[0.14em] text-ink-400 uppercase">
                      {am ? "ዛሬ" : "Today"}
                    </p>
                    <p className="mt-0.5 text-[22px] leading-none font-semibold text-ink-950">{index === 1 ? "24" : index === 2 ? "+ 3" : "18"}</p>
                    <p className="mt-1 text-[9.5px] text-ink-500">
                      {index === 1
                        ? am
                          ? "ሰሌዳዎች በክምችት"
                          : "boards in the shop"
                        : index === 2
                          ? am
                            ? "አዲስ ኪራይ"
                            : "new rentals today"
                          : am
                            ? "አሁን ውጭ"
                            : "out right now"}
                    </p>
                    <div className="mt-2.5 space-y-1.5">
                      {[0, 1, 2, 3].map((row) => (
                        <div key={row} className="flex items-center gap-2 rounded-lg bg-[#f5f5f0] px-2 py-[5px]">
                          <span className="grid h-4 w-4 place-items-center rounded bg-ink-950 text-[7px] font-bold text-white">
                            {row + 1}
                          </span>
                          <span className="h-1 flex-1 rounded bg-ink-200" />
                          <span className="h-1 w-5 rounded bg-ink-300" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 rounded-xl bg-white/10 p-2.5">
                    <p className="text-[9px] leading-snug text-white/80">{screen.caption}</p>
                  </div>
                </div>
                <h3 className="mt-4 px-1 text-[15px] font-semibold text-ink-950">{screen.title}</h3>
              </div>
            </Reveal>
          ))}
        </ul>
        <p className="mt-4 text-[12.5px] text-ink-400">
          {am ? "እውነተኛ ስክሪንሾት በቅርቡ ይታከላሉ።" : "Real device screenshots are being added — these are the actual layouts, drawn in code."}
        </p>
      </section>

      {/* Features */}
      <section className="bg-[#fbfaf6] py-16 sm:py-20">
        <div className="container-x">
          <h2 className="text-[1.8rem] leading-tight font-semibold tracking-tight text-ink-950 sm:text-[2.2rem]">
            {am ? "በአፑ ውስጥ ያለው" : "What's inside"}
          </h2>
          <ul className="mt-7 grid gap-5 sm:grid-cols-2">
            {copy.features.map((feature, index) => (
              <Reveal as="li" key={feature.title} delay={index * 60} className="rounded-[24px] bg-white p-6">
                <h3 className="text-[16.5px] font-semibold text-ink-950">{feature.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-ink-600">{feature.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Story + stack */}
      <section className="container-x grid gap-10 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="space-y-8">
          {copy.story.map((part) => (
            <article key={part.title}>
              <h2 className="text-[1.5rem] font-semibold tracking-tight text-ink-950">{part.title}</h2>
              <p className="mt-2.5 text-[15px] leading-[1.78] text-ink-600">{part.body}</p>
            </article>
          ))}
        </div>
        <aside className="rounded-[26px] bg-[#f6f5f0] p-6">
          <h2 className="text-[11.5px] font-semibold tracking-[0.16em] text-ink-400 uppercase">
            {am ? "ቴክኖሎጂ" : "Stack"}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {copy.stack.map((item) => (
              <li key={item} className="rounded-full bg-white px-3 py-1.5 text-[12.5px] font-medium text-ink-700">
                {item}
              </li>
            ))}
          </ul>
          <dl className="mt-6 grid gap-3 text-[13.5px]">
            <div>
              <dt className="text-ink-400">{am ? "ዓይነት" : "Type"}</dt>
              <dd className="font-medium text-ink-900">{am ? "የራሳችን ምርት" : "Own product"}</dd>
            </div>
            <div>
              <dt className="text-ink-400">{am ? "መድረክ" : "Platform"}</dt>
              <dd className="font-medium text-ink-900">Android · iOS</dd>
            </div>
            <div>
              <dt className="text-ink-400">{am ? "የተሠራበት" : "Built in"}</dt>
              <dd className="font-medium text-ink-900">{am ? "አዲስ አበባ" : "Addis Ababa"}</dd>
            </div>
          </dl>
        </aside>
      </section>

      <section className="container-x pb-16">
        <h2 className="text-[1.8rem] leading-tight font-semibold tracking-tight text-ink-950 sm:text-[2.1rem]">
          {am ? "ጥያቄዎች" : "Questions"}
        </h2>
        <div className="mt-6">
          <FaqList items={copy.faqs} />
        </div>
      </section>

      <CtaBand title={copy.cta.title} body={copy.cta.body} />
    </>
  );
}
