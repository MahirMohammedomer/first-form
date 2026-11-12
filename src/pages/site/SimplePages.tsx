import { CtaBand, FaqList, PageHero, CheckList } from "../../components/Page";
import { Pricing } from "../../components/Pricing";
import { Compare } from "../../components/Compare";
import { Trust } from "../../components/Trust";
import { Why } from "../../components/Why";
import { Reviews } from "../../components/Reviews";
import { FAQ } from "../../components/FAQ";
import { PrototypeForm } from "../../components/PrototypeForm";
import { Reveal } from "../../components/Reveal";
import { useSite } from "../../lib/useSite";
import { Link } from "../../lib/router";
import { withLang } from "../../lib/routes";
import { ArrowRight, Clock, MapPin, PhoneIcon, TelegramIcon, WhatsAppIcon } from "../../components/Icons";

function trail(lang: "en" | "am", name: string, path: string) {
  return [
    { name: lang === "am" ? "መግቢያ" : "Home", path: "/" },
    { name, path },
  ];
}

export function PricingPage() {
  const { lang } = useSite();
  const am = lang === "am";

  return (
    <>
      <PageHero
        eyebrow={am ? "ዋጋ" : "Pricing"}
        title={am ? "ግልጽ ዋጋ። ድብቅ ክፍያ የለም።" : "Clear prices. No hidden extras."}
        intro={
          am
            ? "ድረ-ገጽ ከ60,000 ብር ጀምሮ። 50% ናሙናውን ካጸደቁ በኋላ ብቻ ይከፍላሉ። ብጁ ሶፍትዌርና አፖች በፕሮጀክት ይጠቀሳሉ።"
            : "Websites start at 60,000 ETB, and you only pay 50% once you approve the prototype. Custom software and apps are quoted per project, after a short call."
        }
        trail={trail(lang, am ? "ዋጋ" : "Pricing", "/pricing")}
      />
      <Pricing />
      <Compare />
      <section className="container-x py-16">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="text-[1.7rem] font-semibold tracking-tight text-ink-950">
              {am ? "ዋጋውን የሚወስነው ምንድን ነው?" : "What moves the price?"}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-600">
              {am
                ? "የገጾቹ ብዛት፣ ቋንቋ፣ ብጁ ተግባራት (ክፍያ፣ ምዝገባ፣ ሪፖርት) እና የይዘት መጠን። ሁሉንም ከመጀመራችን በፊት በጽሑፍ እናስረዳለን።"
                : "The number of pages, languages, custom features (payments, logins, reporting) and how much content you already have. All of it is written down before we start."}
            </p>
          </div>
          <CheckList
            items={
              am
                ? ["ሁሉም ዋጋ በብር", "50% በመጀመሪያ፣ 50% ሲያልቅ", "የአንድ ዓመት ድጋፍ", "ጎራና ኮድ የእርስዎ"]
                : ["Every price in Ethiopian birr", "50% to start, 50% on delivery", "One year of support included", "Domain and code belong to you"]
            }
          />
        </div>
      </section>
      <CtaBand
        title={am ? "ትክክለኛ ዋጋ ይፈልጋሉ?" : "Want an exact number?"}
        body={am ? "የንግድዎን ስምና ምን እንደሚሠሩ ይንገሩን — ዛሬውኑ ግምት እንሰጣለን።" : "Tell us your business and what you do — we give you a written estimate today."}
      />
    </>
  );
}

export function AboutPage() {
  const { lang, config } = useSite();
  const am = lang === "am";
  void config;

  return (
    <>
      <PageHero
        eyebrow={am ? "ስለ እኛ" : "About"}
        title={am ? "ትንሽ ስቱዲዮ፣ ቀጥተኛ ሥራ።" : "A small studio, doing the work itself."}
        intro={
          am
            ? "ፈርስትፎርም በአዲስ አበባ የሚገኝ የድረ-ገጽና የሶፍትዌር ስቱዲዮ ነው። ከባለቤቱ ጋር በቀጥታ ይነጋገራሉ — ወኪል የለም፣ ቀጣሪ የለም።"
            : "Firstform is a web and software studio in Addis Ababa. You talk to the person who writes the code — no account manager, no outsourcing, no template."
        }
        trail={trail(lang, am ? "ስለ እኛ" : "About", "/about")}
      />

      <section className="container-x grid gap-10 pb-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="space-y-6 text-[15.5px] leading-[1.8] text-ink-600">
          <p>
            {am
              ? "እንጀምረው የነበረው በአንድ ጥያቄ ነው፦ ትንሽ ንግድ በቴክኖሎጂ ምክንያት ለምን ትልቅ ይመስላል? በኢትዮጵያ ብዙ ንግዶች ጥሩ ሥራ ይሠራሉ፣ ግን በመስመር ላይ ሲታዩ ትንሽ ይመስላሉ። ያ ክፍተት ነው የምንሠራበት።"
              : "We started from one question: why does a good small business look small online? In Ethiopia plenty of businesses do excellent work and still look unremarkable on a phone screen. That gap is the job."}
          </p>
          <p>
            {am
              ? "ስለዚህ ሁልጊዜ በናሙና እንጀምራለን። ከመክፈልዎ በፊት የራስዎን ድረ-ገጽ በስልክዎ ላይ ያያሉ። ያልወደዱት ከሆነ ምንም አይከፍሉም — እና ያንን በውል አልመሠረትነውም፣ በቃላችን ነው።"
              : "So we start with a prototype, every time. You see your own website on your own phone before you pay anything. If you don't like it, you walk away — that is not a contract clause, it is just how we prefer to work."}
          </p>
          <p>
            {am
              ? "ከድረ-ገጽ በላይ ሶፍትዌር እንሠራለን፦ የትምህርት ቤት አስተዳደር፣ የኪራይ ሥርዓት (Rolldesk የራሳችን ምርት ነው) እና የንግድ ውስጥ መሣሪያዎች። ሁሉም በአማርኛና በእንግሊዝኛ ይሠራሉ።"
              : "Beyond websites we build software: school management, rental systems (Rolldesk is our own product) and internal tools. Everything we ship works in Amharic and English, and on the mid-range Android phone most of our clients' customers actually carry."}
          </p>
        </div>
        <Reveal dir="up" className="rounded-[26px] bg-[#f6f5f0] p-6 sm:p-8">
          <h2 className="text-[13px] font-semibold tracking-[0.16em] text-ink-400 uppercase">{am ? "በአጭሩ" : "At a glance"}</h2>
          <dl className="mt-5 space-y-4 text-[14px]">
            {(am
              ? [
                  ["ስፍራ", "አዲስ አበባ፣ ኢትዮጵያ"],
                  ["ቋንቋዎች", "አማርኛ · እንግሊዝኛ"],
                  ["የምንሠራው", "ድረ-ገጽ · ሶፍትዌር · አፕ"],
                  ["የመጀመሪያ እርምጃ", "ነጻ ናሙና በ24–48 ሰዓት"],
                ]
              : [
                  ["Based in", "Addis Ababa, Ethiopia"],
                  ["Languages", "Amharic · English"],
                  ["We build", "Websites · Software · Apps"],
                  ["First step", "Free prototype in 24–48 hours"],
                ]
            ).map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-4">
                <dt className="text-ink-500">{label}</dt>
                <dd className="text-right font-medium text-ink-950">{value}</dd>
              </div>
            ))}
          </dl>
          <Link
            to={withLang("/work", lang)}
            className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-ink-900 hover:text-accent-600"
          >
            {am ? "ሥራዎቻችንን ይመልከቱ" : "See the work"}
            <ArrowRight width={14} height={14} />
          </Link>
        </Reveal>
      </section>

      <Trust />
      <Reviews />
      <Why />

      <CtaBand
        title={am ? "እንነጋገር።" : "Let's talk."}
        body={am ? "የንግድዎን ስም ይላኩ — ናሙና በ24–48 ሰዓት።" : "Send your business name — a prototype follows within 24–48 hours."}
      />
    </>
  );
}

export function FaqPage() {
  const { lang, t } = useSite();
  const am = lang === "am";

  return (
    <>
      <PageHero
        eyebrow={am ? "ጥያቄዎች" : "FAQ"}
        title={am ? "ጥያቄዎችዎ፣ በቀጥታ የተመለሱ።" : "The questions we get, answered straight."}
        intro={
          am
            ? "ዋጋ፣ ጊዜ፣ ባለቤትነትና ድጋፍ — ሁሉም ከዚህ በታች። የማያገኙት ካለ በዋትስአፕ ይጠይቁ።"
            : "Price, timing, ownership and support — all below. If something is missing, ask us on WhatsApp and we will answer the same day."
        }
        trail={trail(lang, am ? "ጥያቄዎች" : "FAQ", "/faq")}
      />
      <FAQ />
      <section className="container-x py-16">
        <h2 className="text-[1.7rem] font-semibold tracking-tight text-ink-950">{am ? "በአጭሩ" : "The short answers"}</h2>
        <div className="mt-6">
          <FaqList items={t.faq.items.slice(0, 6)} />
        </div>
      </section>
      <CtaBand
        title={am ? "መልስ አላገኙም?" : "Still unsure?"}
        body={am ? "በዋትስአፕ ይጻፉልን — በእጀታው ላይ ያለ ሰው ይመልስልዎታል።" : "Message us on WhatsApp — a person, not a bot, answers."}
      />
    </>
  );
}

export function ContactPage() {
  const { lang, contact, wa, tg, tel } = useSite();
  const am = lang === "am";

  return (
    <>
      <PageHero
        eyebrow={am ? "ግንኙነት" : "Contact"}
        title={am ? "ናሙናዎን ይጠይቁ።" : "Ask for your prototype."}
        intro={
          am
            ? "የንግድዎን ስምና ምን እንደሚሠሩ ብቻ ይንገሩን። በ24–48 ሰዓት ውስጥ የራስዎን ድረ-ገጽ ናሙና እንልካለን — ያለ ክፍያ።"
            : "Tell us your business name and what you do. Within 24–48 hours you get a working prototype of your own website — free."
        }
        trail={trail(lang, am ? "ግንኙነት" : "Contact", "/contact")}
      />

      <section className="container-x pb-10">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <WhatsAppIcon width={16} height={16} />, label: "WhatsApp", value: contact.phoneDisplay, href: wa(), external: true },
            { icon: <TelegramIcon width={16} height={16} />, label: "Telegram", value: "@mahir_7219", href: tg(), external: true },
            { icon: <PhoneIcon width={16} height={16} />, label: am ? "ስልክ" : "Phone", value: contact.phoneDisplay, href: tel, external: false },
            { icon: <MapPin width={16} height={16} />, label: am ? "ስፍራ" : "Where", value: am ? "አዲስ አበባ" : "Addis Ababa", href: null, external: false },
          ].map((item) => (
            <li key={item.label}>
              <div className="flex h-full items-start gap-3 rounded-2xl bg-[#f6f5f0] p-5">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ink-900 shadow-soft">{item.icon}</span>
                <span className="min-w-0">
                  <span className="block text-[11px] font-semibold tracking-[0.14em] text-ink-400 uppercase">{item.label}</span>
                  {item.href ? (
                    <a
                      href={item.href}
                      {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="mt-0.5 block truncate text-[14px] font-medium text-ink-950 hover:text-accent-600"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span className="mt-0.5 block text-[14px] font-medium text-ink-950">{item.value}</span>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 inline-flex items-center gap-2 text-[12.5px] text-ink-400">
          <Clock width={13} height={13} />
          {am ? "ሰኞ–ቅዳሜ፣ 8:00–19:00 (EAT)" : "Mon–Sat, 8:00–19:00 (EAT)"}
        </p>
      </section>

      <PrototypeForm />

      <section className="container-x pb-16">
        <h2 className="text-[1.6rem] font-semibold tracking-tight text-ink-950">{am ? "ከዚያ ምን ይሆናል?" : "What happens next"}</h2>
        <ol className="mt-5 grid gap-3 sm:grid-cols-3">
          {(am
            ? ["የንግድዎን መረጃ እንሰበስባለን", "በ24–48 ሰዓት ናሙና እንልካለን", "ያጸደቁት ከሆነ በ3 ቀናት በመስመር ላይ"]
            : ["We collect your business details", "A prototype lands in 24–48 hours", "Approved? You are live in 3 days"]
          ).map((step, index) => (
            <li key={step} className="rounded-2xl bg-[#f6f5f0] p-5">
              <span className="text-[12px] font-semibold text-ink-400">0{index + 1}</span>
              <p className="mt-1.5 text-[14.5px] font-medium text-ink-900">{step}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
