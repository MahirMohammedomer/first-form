export type Lang = "en" | "am";

export const CONTACT = {
  phoneDisplay: "0953 850 002",
  phoneIntl: "+251953850002",
  whatsapp: "https://wa.me/251953850002",
  telegram: "https://t.me/mahir_7219",
  telegramHandle: "@mahir_7219",
};

export const waLink = (lang: Lang, code?: string | null) => {
  let msg =
    lang === "am"
      ? "ሰላም ፈርስትፎርም! ለንግዴ ነጻ የድረ-ገጽ ናሙና እፈልጋለሁ።"
      : "Hi Firstform! I'd like the free prototype for my business.";
  if (code) msg += lang === "am" ? `\nየቅናሽ ኮድ፡ ${code}` : `\nOffer code: ${code}`;
  return `${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`;
};

export const tgLink = (lang: Lang, code?: string | null) => {
  if (!code) return CONTACT.telegram;
  const msg =
    lang === "am"
      ? `ሰላም ፈርስትፎርም! ነጻ የድረ-ገጽ ናሙና እፈልጋለሁ።\nየቅናሽ ኮድ፡ ${code}`
      : `Hi Firstform! I'd like the free prototype for my business.\nOffer code: ${code}`;
  return `${CONTACT.telegram}?text=${encodeURIComponent(msg)}`;
};

/** Format prices compactly: 60000 -> "60k" */
export const fmtETB = (n: number) => (n % 1000 === 0 ? `${n / 1000}k` : n.toLocaleString("en-US"));

export const PROJECTS = [
  {
    id: "attikem",
    url: "https://attikem-furniture-landing-page.vercel.app/",
    name: "Attikem Furniture",
    accent: "from-amber-100 via-orange-50 to-white",
  },
  {
    id: "dream",
    url: "https://dazzling-kataifi-e1bc50.netlify.app/",
    name: "Dream Furniture PLC",
    accent: "from-stone-200 via-stone-100 to-white",
  },
  {
    id: "galaxy",
    url: "https://galaxyskate.pro.et/",
    name: "Galaxy Skate House",
    accent: "from-fuchsia-100 via-violet-50 to-white",
  },
  {
    id: "truth",
    url: "https://truth-language-school.vercel.app/",
    name: "Truth Language School",
    accent: "from-indigo-100 via-sky-50 to-white",
  },
  {
    id: "yegar",
    url: "https://soft-axolotl-afc50d.netlify.app/",
    name: "Yegar Nur",
    accent: "from-yellow-100 via-amber-50 to-white",
  },
  {
    id: "msgroup",
    url: "http://msgroup.page.gd/",
    name: "MS Group",
    accent: "from-sky-100 via-blue-50 to-white",
  },
];

const en = {
  nav: {
    work: "Our work",
    services: "What you get",
    pricing: "Pricing",
    why: "Why a website",
    faq: "FAQ",
    contact: "Contact",
    cta: "Get free prototype",
    langLabel: "Change language",
  },
  hero: {
    badge: "Free prototype · Ready in 3 days",
    title1: "Your business.",
    title2: "Online.",
    title3: "In 3 days.",
    subtitle:
      "Firstform builds fast, modern websites for businesses in Ethiopia. You see a free prototype of your own site before you pay a single birr.",
    whatsapp: "Chat on WhatsApp",
    telegram: "Message on Telegram",
    call: "Call",
    note: "The prototype is free. You only pay when you love it.",
    stats: [
      { value: "3", unit: "days", label: "from approval to launch" },
      { value: "0", unit: "ETB", label: "to see your prototype" },
      { value: "2", unit: "languages", label: "Amharic & English" },
      { value: "24/7", unit: "", label: "your site never closes" },
    ],
    mock: {
      title: "Your Business Name",
      tag: "Addis Ababa · Open now",
      cta: "Chat on WhatsApp",
      prototype: "Free prototype",
      delivered: "Done in 3 days",
    },
  },
  proof: {
    title: "Made for businesses like yours, across Ethiopia",
    items: [
      "Furniture showrooms",
      "Restaurants & cafés",
      "Clinics & pharmacies",
      "Salons & barbershops",
      "Hotels & guest houses",
      "Real estate",
      "Schools & training",
      "Construction",
      "Retail shops",
      "Import & export",
      "Car rentals",
      "Law & consulting",
    ],
  },
  features: {
    eyebrow: "What you get",
    title: "Everything a good website needs. Nothing you don't.",
    subtitle: "A site that looks professional, loads fast, and makes it easy for customers to reach you.",
    items: [
      {
        title: "A design made for you",
        desc: "Your site is designed around your business and your customers — never a copied template.",
      },
      {
        title: "Built for phones first",
        desc: "Most of your customers use a phone. Your site is designed for phone screens first — and still looks great on everything else.",
      },
      {
        title: "One-tap WhatsApp & Telegram",
        desc: "Customers tap one button and they are chatting with you — the way people in Ethiopia already talk.",
      },
      {
        title: "Found on Google",
        desc: "We set up Google Maps and basic search settings, so people nearby can actually find you.",
      },
      {
        title: "Amharic + English",
        desc: "Your website speaks to everyone who visits — in their own language.",
      },
      {
        title: "Fast, even on slow internet",
        desc: "Your site loads quickly even on slow mobile data, so customers stay.",
      },
      {
        title: "We handle the setup",
        desc: "Domain, hosting and security certificate — we set it all up for you. You just approve.",
      },
      {
        title: "Easy to update",
        desc: "Want to change a price, a photo or your opening hours? Just message us — we do it for you.",
      },
    ],
  },
  showcase: {
    eyebrow: "Our work",
    title: "Real websites. Live online today.",
    subtitle: "These are real sites, live on the internet right now. Open one on your phone and see for yourself.",
    visit: "Visit live site",
    previewNote: "Live",
    liveNote: "These previews are taken directly from the live websites — none of it is staged.",
    openPhone: "Tap any project to open it on your phone.",
    scrollHint: "Swipe sideways to explore the work.",
    projects: [
      {
        category: "Furniture showroom",
        desc: "Landing page with product highlights, brand story and one-tap contact.",
        tags: ["Landing page", "Product highlights", "Direct contact"],
      },
      {
        category: "Furniture store · Addis Ababa",
        desc: "Bilingual site with a catalog, Google Maps and local search setup.",
        tags: ["Amharic + English", "Google Maps", "Local search"],
      },
      {
        category: "Indoor skate park",
        desc: "A playful, high-energy site for an indoor skating, gaming and snack spot in Addis Ababa.",
        tags: ["Skate & play", "Local business", "One-tap contact"],
      },
      {
        category: "Language school",
        desc: "A clean bilingual site with courses, a placement test and direct enrollment links.",
        tags: ["English courses", "Placement test", "Direct enrollment"],
      },
      {
        category: "Home furnishing store",
        desc: "Full bilingual storefront with categories, gallery and FAQ.",
        tags: ["Amharic + English", "Catalog", "Gallery", "FAQ"],
      },
      {
        category: "Company website",
        desc: "Corporate site with services overview and clear ways to get in touch.",
        tags: ["Corporate", "Services", "Contact"],
      },
    ],
  },
  compare: {
    eyebrow: "Compare",
    title: "Why businesses choose Firstform.",
    subtitle: "An honest look at your options.",
    cols: ["Firstform", "Typical agency", "Social media only"],
    rows: [
      { label: "See your site before you pay", values: ["Free prototype", "Deposit first", "—"] },
      { label: "Time to launch", values: ["3 days", "3–8 weeks", "Instant, but not yours"] },
      { label: "Price", values: ["Fixed, in birr", "Quote + extras", "Free"] },
      { label: "Found on Google", values: ["Yes, local search", "Sometimes", "Rarely"] },
      { label: "Amharic + English", values: ["Included", "Extra cost", "Manual work"] },
      { label: "You own it", values: ["Domain & site are yours", "Usually", "The platform owns it"] },
      { label: "How you reach us", values: ["WhatsApp / Telegram", "Email & meetings", "—"] },
    ],
  },
  form: {
    eyebrow: "Request your free prototype",
    title: "Tell us about your business. We'll do the rest.",
    subtitle: "Fill this in and send it with one tap. We'll reply with any questions and start on your prototype.",
    requiredHint: "Only your name, business and phone are required.",
    name: "Business name",
    namePh: "e.g. Selam Furniture",
    senderName: "Your name",
    senderNamePh: "e.g. Mahir",
    phone: "Phone / WhatsApp number",
    phonePh: "e.g. 0953 850 002",
    email: "Email (optional)",
    emailPh: "you@business.com",
    type: "Type of business",
    typePh: "Select one",
    types: [
      "Furniture / Showroom",
      "Restaurant / Café",
      "Clinic / Pharmacy",
      "Salon / Barbershop",
      "Hotel / Guest house",
      "Real estate",
      "School / Training",
      "Construction",
      "Retail shop",
      "Import / Export",
      "Other",
    ],
    city: "City",
    cityPh: "e.g. Addis Ababa",
    hasSite: "Do you have a website today?",
    hasSiteOptions: ["No, not yet", "Yes, but it needs work"],
    notes: "Anything else? (optional)",
    notesPh: "Tell us what you need, or leave this blank",
    send: "Send",
    sendWa: "Send via WhatsApp",
    sendTg: "Send via Telegram",
    formPending:
      "Your request is ready. Form delivery will be connected soon — use WhatsApp or Telegram to send it now.",
    privacy: "No account, no spam. Send with the form, or use WhatsApp or Telegram.",
    consent: "I agree to be contacted about my free website prototype.",
    msgIntro: "Hi Firstform! I'd like a free website prototype.",
    msgName: "Business",
    msgSender: "From",
    msgPhone: "Phone",
    msgEmail: "Email",
    msgType: "Type",
    msgCity: "City",
    msgSite: "Current website",
    msgNotes: "Extra details",
    msgNone: "Not provided",
  },
  process: {
    eyebrow: "How it works",
    title: "From first message to a live website in 3 days.",
    subtitle: "No meetings, no paperwork. Just a conversation on WhatsApp or Telegram.",
    steps: [
      {
        day: "Day 0",
        title: "Say hello",
        desc: "Message us on WhatsApp or Telegram. Tell us your business name and what you do. That's all.",
      },
      {
        day: "Day 1",
        title: "Get your free prototype",
        desc: "Within 24–48 hours we send you a real prototype of your website. It's free, and you are not committed to anything.",
      },
      {
        day: "Day 2–3",
        title: "Approve it, and we build",
        desc: "Love it? Pick a plan. We finish the full site — text, photos, contact buttons, Google setup.",
      },
      {
        day: "Day 3",
        title: "Go live",
        desc: "Your domain is connected, your site is live, and we show you how to share it with customers.",
      },
    ],
  },
  trust: {
    eyebrow: "Trust, earned honestly",
    title: "No fake reviews. Just proof you can check.",
    subtitle: "We're a young studio. We'd rather show you real work than invent five-star quotes — here's how we take the risk out of saying yes.",
    points: [
      {
        title: "See it before you pay",
        desc: "The free prototype is a working preview of your site — not a slideshow, not a promise.",
      },
      {
        title: "Live links, not screenshots",
        desc: "Every project we show is live on the internet. Open it on your own phone right now.",
      },
      {
        title: "Talk to the person who builds it",
        desc: "You speak directly with the person designing and building your site. No account managers, no runaround.",
      },
      {
        title: "One clear price",
        desc: "Agreed in birr before we start. No surprise costs at launch.",
      },
      {
        title: "You own everything",
        desc: "Your domain is registered in your name and the site is yours. Leave anytime — take it with you.",
      },
      {
        title: "Pay in two halves",
        desc: "50% after you approve the prototype, 50% when your site goes live.",
      },
    ],
    quoteLabel: "A note from Firstform",
    quote:
      "Most businesses in Ethiopia still don't have a website — not because they don't need one, but because it felt slow, expensive and confusing. We started Firstform to change that: you see your site first, it's ready in days, and we speak your language.",
    cta: "Ask us anything",
    ctaLine: "Still unsure? Talk to us first — no sales talk, just honest answers.",
  },
  pricing: {
    eyebrow: "Simple pricing",
    title: "One price. Everything included.",
    subtitle: "Prices in Ethiopian birr. The prototype is always free.",
    popular: "Most popular",
    perProject: "one-time",
    plans: [
      {
        name: "Launch",
        amount: 60000,
        price: "60k",
        currency: "ETB",
        desc: "Perfect for getting your business online fast.",
        cta: "Get free prototype",
        features: [
          "One-page website (up to 6 sections)",
          "Custom design made for your business",
          "WhatsApp, Telegram & call buttons",
          "Google Maps & basic Google setup",
          "Domain & hosting set up for you",
          "Ready in 3 days",
          "30 days of free changes",
        ],
      },
      {
        name: "Business",
        amount: 120000,
        price: "120k",
        currency: "ETB",
        desc: "For businesses that want to look established.",
        cta: "Get free prototype",
        features: [
          "Everything in Launch",
          "Up to 5 pages",
          "Amharic + English website",
          "Catalog for your products or services",
          "Photo gallery & contact form",
          "Google Business Profile set up",
          "Better ranking on Google locally",
          "60 days of free changes",
        ],
      },
      {
        name: "Custom Project",
        amount: 0,
        price: "Let's talk",
        currency: "",
        desc: "Online shops, booking systems, portals and more.",
        cta: "Discuss your project",
        features: [
          "E-commerce & online payments",
          "Booking & reservations",
          "Admin dashboards",
          "Multi-location businesses",
          "Integrations & automation",
          "Dedicated timeline & support",
        ],
      },
    ],
    note: "Domain & hosting renew each year — we tell you the exact yearly cost before you pay.",
    priceRange: "From 60k ETB · no hidden costs",
  },
  offer: {
    label: "Special offer",
    off: "20% off",
    offAll: "20% off all plans",
    preTitle: (h: string) => `${h} is almost here`,
    duringTitle: (g: string) => g,
    barText: (h: string) => `20% off all website plans for ${h}`,
    endsIn: "Ends in",
    ended: "Offer ended",
    claim: "Get the offer",
    claimWa: "Get it on WhatsApp",
    claimTg: "Get it on Telegram",
    heroBadge: (h: string) => `${h} · 20% off all plans`,
    pricingTitle: "Special prices. Everything included — plus gifts.",
    pricingSubtitle: (h: string) => `To celebrate ${h}, every plan is 20% off and comes with extra gifts. Prices in Ethiopian birr. The prototype is still free.`,
    was: "Regular price",
    save: "You save",
    bonusLabel: "Bonus",
    codeLabel: "Your offer code",
    codeHint: "Mention this code when you message us — or tap a button and we add it for you.",
    lockTitle: "Message us before the day ends — your price is locked.",
    lockBody:
      "You don't need to decide everything today. Send us your business name before the day ends and we lock the special price for you — even if we start building later.",
    urgency: [
      "No deposit to lock the price — just a message",
      "The prototype is free, as always",
      "20% off every plan, including Custom",
    ],
    units: { d: "days", h: "hrs", m: "min", s: "sec" },
    bonuses: [
      ["Google Business Profile set up for free (normally Business only)", "+30 extra days of free changes (60 total)"],
      ["First year of domain & hosting on us", "+30 extra days of free changes (90 total)", "Free logo refresh & brand color palette"],
      ["20% off your first payment", "Free scoping session & written proposal"],
    ],
    dockBadge: "−20%",
  },
  why: {
    eyebrow: "Why now",
    title: "Your customers are already searching. Are they finding you?",
    subtitle: "A website isn't a luxury anymore. It's how people decide who to call.",
    reasons: [
      {
        title: "Open all day, every day",
        desc: "Your shop closes at night. Your website answers questions, shows prices and takes messages while you sleep.",
      },
      {
        title: "It's yours, forever",
        desc: "Ad rules change and pages disappear. A website is yours — nobody can take it away.",
      },
      {
        title: "Look professional",
        desc: "A good website makes a small business look trusted and established — before the first call.",
      },
      {
        title: "Reach the diaspora & visitors",
        desc: "Ethiopians abroad and tourists search in English. Be there when they look.",
      },
      {
        title: "Be found on Google",
        desc: "When someone searches “furniture in Bole” or “clinic near me”, you should be the one they find.",
      },
      {
        title: "Beat your competitors",
        desc: "Few local businesses have a website. The ones that do get the call.",
      },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Everything you might want to know.",
    items: [
      {
        q: "Is the prototype really free?",
        a: "Yes. We design a working prototype of your site at no cost and with no strings attached. If you don't like it, you owe us nothing.",
      },
      {
        q: "How can you deliver in 3 days?",
        a: "We start from your approved prototype and a proven design system. We focus on what matters: clear information, fast loading and easy contact. Bigger custom projects take longer — we agree on a timeline first.",
      },
      {
        q: "What do you need from me?",
        a: "Your business name, what you offer, your phone or WhatsApp number, your location, and any photos or logo you have. No photos yet? We'll guide you on what to take with your phone.",
      },
      {
        q: "Do I need to know technology?",
        a: "Not at all. We handle the domain, hosting, setup and launch. You just chat with us on WhatsApp or Telegram, like you would with a friend.",
      },
      {
        q: "Can I update the site later?",
        a: "Yes. Small changes are free during your support period. After that, message us and we update it quickly for a small fee — or we teach you to do it yourself.",
      },
      {
        q: "How do I pay?",
        a: "Bank transfer, Telebirr or CBE Birr. 50% after you approve the prototype, 50% when your site goes live.",
      },
      {
        q: "Do you work outside Addis Ababa?",
        a: "Yes. Everything happens over WhatsApp, Telegram and phone — we work with businesses anywhere in Ethiopia.",
      },
    ],
  },
  cta: {
    eyebrow: "Start today",
    title: "Ready to see your website?",
    subtitle: "Send us your business name today. Get your free prototype in 24–48 hours.",
    whatsapp: "Chat on WhatsApp",
    telegram: "Message on Telegram",
    call: "Call us",
    micro: "Usually replies within an hour · Monday to Saturday",
  },
  footer: {
    eyebrow: "Web design studio · Addis Ababa",
    headline: "Your business, beautifully online.",
    tagline: "Fast, modern websites for businesses in Ethiopia. Free prototype, live in 3 days.",
    cta: "Start your free prototype",
    explore: "Explore",
    connect: "Connect",
    contact: "Contact",
    location: "Addis Ababa, Ethiopia",
    rights: "© 2026 Firstform. All rights reserved.",
    made: "Designed & built in Ethiopia.",
  },
  floating: {
    label: "Contact us",
  },
};

const am: typeof en = {
  nav: {
    work: "ሥራዎቻችን",
    services: "የሚያገኙት",
    pricing: "ዋጋ",
    why: "ለምን ድረ-ገጽ",
    faq: "ተደጋጋሚ ጥያቄዎች",
    contact: "ያግኙን",
    cta: "ነጻ ናሙና ያግኙ",
    langLabel: "ቋንቋ ይቀይሩ",
  },
  hero: {
    badge: "ነጻ ናሙና · በ3 ቀናት ይደርሳል",
    title1: "ንግድዎ።",
    title2: "ኦንላይን።",
    title3: "በ3 ቀናት።",
    subtitle:
      "ፈርስትፎርም በኢትዮጵያ ለሚገኙ ንግዶች ፈጣንና ዘመናዊ ድረ-ገጾችን ይሠራል። አንድ ብር ከመክፈልዎ በፊት የራስዎን ድረ-ገጽ ናሙና በነጻ ይመልከቱ።",
    whatsapp: "በዋትስአፕ ያግኙን",
    telegram: "በቴሌግራም ይላኩን",
    call: "ይደውሉ",
    note: "ናሙናው ነጻ ነው። ሲወዱት ብቻ ይከፍላሉ።",
    stats: [
      { value: "3", unit: "ቀናት", label: "ከማጽደቅ እስከ ሥራ ላይ" },
      { value: "0", unit: "ብር", label: "ናሙናዎን ለማየት" },
      { value: "2", unit: "ቋንቋዎች", label: "አማርኛ እና እንግሊዝኛ" },
      { value: "24/7", unit: "", label: "ድረ-ገጽዎ ሁልጊዜ ክፍት ነው" },
    ],
    mock: {
      title: "የንግድዎ ስም",
      tag: "አዲስ አበባ · አሁን ክፍት",
      cta: "በዋትስአፕ ያግኙን",
      prototype: "ነጻ ናሙና",
      delivered: "በ3 ቀናት ውስጥ ተጠናቋል",
    },
  },
  proof: {
    title: "ለኢትዮጵያ ንግዶች ሁሉ ተብሎ የተሠራ",
    items: [
      "የፈርኒቸር ሾውሩሞች",
      "ሬስቶራንትና ካፌዎች",
      "ክሊኒክና ፋርማሲዎች",
      "ሳሎንና ፀጉር ቤቶች",
      "ሆቴሎችና ማረፊያዎች",
      "ሪል እስቴት",
      "ትምህርት ቤቶችና ማሠልጠኛ",
      "የግንባታ ሥራዎች",
      "የችርቻሮ ሱቆች",
      "ኢምፖርትና ኤክስፖርት",
      "የመኪና ኪራይ",
      "የሕግና አማካሪ አገልግሎት",
    ],
  },
  features: {
    eyebrow: "የሚያገኙት",
    title: "የሚያስፈልገውን ሁሉ። ከዚህ የበለጠ የለም።",
    subtitle: "ሙያዊ የሚመስል፣ በፍጥነት የሚጫን፣ ደንበኞችዎ በቀላሉ እንዲያገኙዎት የሚያደርግ።",
    items: [
      {
        title: "ለእርስዎ ብቻ የተነደፈ",
        desc: "ለንግድዎ እና ለደንበኞችዎ ተብሎ ይነደፋል — ሌላ ቦታ የተወሰደ ቴምፕሌት አይደለም።",
      },
      {
        title: "በመጀመሪያ ለስልክ",
        desc: "አብዛኞቹ ደንበኞችዎ በስልክ ይመለከታሉ። ድረ-ገጽዎ ለስልክ ተብሎ ይነደፋል፤ በኮምፒዩተርም በትክክል ይታያል።",
      },
      {
        title: "በአንድ ንክኪ ዋትስአፕና ቴሌግራም",
        desc: "ደንበኛው ቁልፉን ሲነካ ወዲያው በዋትስአፕ ወይም በቴሌግራም ያነጋግርዎታል — ሰዎች በሚፈልጉት መንገድ።",
      },
      {
        title: "በጉግል ይታዩ",
        desc: "ጉግል ማፕስ እና የፍለጋ ቅንብሮችን እናዘጋጃለን፤ በአቅራቢያዎ ያሉ ደንበኞች እርስዎን ያገኛሉ።",
      },
      {
        title: "አማርኛ + እንግሊዝኛ",
        desc: "በሚመጡ ሁሉም ደንበኞች የሚመርጡትን ቋንቋ ያናገራል።",
      },
      {
        title: "በዝግተኛ ኢንተርኔትም ፈጣን",
        desc: "በዝግተኛ የሞባይል ዳታ እንኳ በፍጥነት ይጫናል፤ ደንበኛዎ አይጠፋም።",
      },
      {
        title: "ሁሉንም እናዘጋጃለን",
        desc: "ዶሜን፣ ሆስቲንግ፣ የደህንነት ሰርተፍኬት — ሁሉንም እኛ እናዘጋጃለን። እርስዎ ማጽደቅ ብቻ ነው።",
      },
      {
        title: "ለማዘመን ቀላል",
        desc: "ዋጋ፣ ፎቶ ወይም የሥራ ሰዓት ለመቀየር መልእክት ብቻ ይላኩልን — እኛ እናደርግልዎታለን።",
      },
    ],
  },
  showcase: {
    eyebrow: "ከሥራዎቻችን",
    title: "እውነተኛ ድረ-ገጾች። ዛሬ በሥራ ላይ።",
    subtitle: "እነዚህ በትክክል በኢንተርኔት ላይ እየሠሩ ያሉ ድረ-ገጾች ናቸው። በስልክዎ ከፍተው በራስዎ ይመልከቱ።",
    visit: "ድረ-ገጹን ይጎብኙ",
    previewNote: "ቀጥታ",
    liveNote: "እነዚህ ቅድመ-እይታዎች ከቀጥታ ድረ-ገጾቹ በቀጥታ የተወሰዱ ናቸው።",
    openPhone: "ፕሮጀክቱን በስልክዎ ላይ ለመመልከት ይንኩት።",
    scrollHint: "ስራዎቹን ለማየት ወደ ጎን ያንሸራትቱ።",
    projects: [
      {
        category: "የፈርኒቸር ሾውሩም",
        desc: "የምርት ማስታወቂያዎች፣ የብራንድ ታሪክ እና በአንድ ንክኪ የሚገናኝ የማረፊያ ገጽ።",
        tags: ["የማረፊያ ገጽ", "የምርት ማስታወቂያ", "ቀጥተኛ ግንኙነት"],
      },
      {
        category: "የፈርኒቸር መደብር · አዲስ አበባ",
        desc: "ካታሎግ፣ ጉግል ማፕስ እና የአካባቢ ፍለጋ ያለው ባለሁለት ቋንቋ ድረ-ገጽ።",
        tags: ["አማርኛ + እንግሊዝኛ", "ጉግል ማፕስ", "የአካባቢ ፍለጋ"],
      },
      {
        category: "የቤት ውስጥ ስኬት ፓርክ",
        desc: "በአዲስ አበባ ለሚገኝ የስኬት፣ የጨዋታ እና የመክሰስ ስፍራ የተሠራ ደማቅ ድረ-ገጽ።",
        tags: ["ስኬት እና ጨዋታ", "የአካባቢ ንግድ", "ቀጥተኛ ግንኙነት"],
      },
      {
        category: "የቋንቋ ትምህርት ቤት",
        desc: "ኮርሶች፣ የደረጃ ፈተና እና ቀጥተኛ የምዝገባ ሊንኮች ያሉት ግልጽ ባለሁለት ቋንቋ ድረ-ገጽ።",
        tags: ["የእንግሊዝኛ ኮርሶች", "የደረጃ ፈተና", "ቀጥተኛ ምዝገባ"],
      },
      {
        category: "የቤት ዕቃ መደብር",
        desc: "ምድቦች፣ ጋለሪ እና ተደጋጋሚ ጥያቄዎች ያሉት ሙሉ ባለሁለት ቋንቋ ድረ-ገጽ።",
        tags: ["አማርኛ + እንግሊዝኛ", "ካታሎግ", "ጋለሪ", "ጥያቄዎች"],
      },
      {
        category: "የድርጅት ድረ-ገጽ",
        desc: "የአገልግሎት ማጠቃለያ እና ግልጽ የመገናኛ መንገዶች ያሉት የድርጅት ገጽ።",
        tags: ["ድርጅታዊ", "አገልግሎቶች", "ግንኙነት"],
      },
    ],
  },
  compare: {
    eyebrow: "ያወዳድሩ",
    title: "ለምን ንግዶች ፈርስትፎርምን ይመርጣሉ።",
    subtitle: "አማራጮችዎን በግልጽ ይመልከቱ።",
    cols: ["ፈርስትፎርም", "የተለመደ ኤጀንሲ", "ማህበራዊ ሚዲያ ብቻ"],
    rows: [
      { label: "ከመክፈልዎ በፊት ድረ-ገጽዎን ይመልከቱ", values: ["ነጻ ናሙና", "መጀመሪያ ገንዘብ ይከፍላሉ", "—"] },
      { label: "እስከ ሥራ ላይ ድረስ ያለው ጊዜ", values: ["3 ቀናት", "3–8 ሳምንታት", "ወዲያውኑ፣ ግን የእርስዎ አይደለም"] },
      { label: "ዋጋ", values: ["ቋሚ፣ በብር", "ግምት + ተጨማሪዎች", "ነጻ"] },
      { label: "በጉግል መታየት", values: ["አዎ፣ በአቅራቢያዎ", "አንዳንዴ", "በጣም አልፎ አልፎ"] },
      { label: "አማርኛ + እንግሊዝኛ", values: ["ተካትቷል", "ተጨማሪ ክፍያ", "በእጅ የሚሠራ"] },
      { label: "ባለቤትነት", values: ["ዶሜኑ እና ድረ-ገጹ የእርስዎ", "በአብዛኛው", "የፕላትፎርሙ ነው"] },
      { label: "እንዴት ያገኙናል", values: ["በዋትስአፕ / ቴሌግራም", "በኢሜይል እና ስብሰባ", "—"] },
    ],
  },
  form: {
    eyebrow: "ነጻ ናሙናዎን ይጠይቁ",
    title: "ስለ ንግድዎ ይንገሩን — ቀሪውን እኛ እናደርጋለን።",
    subtitle: "ይህንን ሞልተው በአንድ ንክኪ ይላኩ። ጥያቄ ካለን እንመልስልዎታለን፤ ናሙናዎንም እንጀምራለን።",
    requiredHint: "ስምዎ፣ የንግድ ስም እና ስልክ ቁጥር ብቻ ያስፈልጋሉ።",
    name: "የንግድ ስም",
    namePh: "ለምሳሌ፦ ሰላም ፈርኒቸር",
    senderName: "ስምዎ",
    senderNamePh: "ለምሳሌ፦ ማሂር",
    phone: "ስልክ / ዋትስአፕ ቁጥር",
    phonePh: "ለምሳሌ፦ 0953 850 002",
    email: "ኢሜይል (አማራጭ)",
    emailPh: "you@business.com",
    type: "የንግድዎ ዓይነት",
    typePh: "አንዱን ይምረጡ",
    types: [
      "ፈርኒቸር / ሾውሩም",
      "ሬስቶራንት / ካፌ",
      "ክሊኒክ / ፋርማሲ",
      "ሳሎን / ፀጉር ቤት",
      "ሆቴል / ማረፊያ",
      "ሪል እስቴት",
      "ትምህርት ቤት / ሥልጠና",
      "የግንባታ ሥራ",
      "የችርቻሮ ሱቅ",
      "ኢምፖርት / ኤክስፖርት",
      "ሌላ",
    ],
    city: "ከተማ",
    cityPh: "ለምሳሌ፦ አዲስ አበባ",
    hasSite: "አሁን ድረ-ገጽ አለዎት?",
    hasSiteOptions: ["የለም፣ ገና", "አዎ፣ ግን መሻሻል ያስፈልገዋል"],
    notes: "ሌላ ነገር? (አማራጭ)",
    notesPh: "የሚፈልጉትን ይንገሩን፤ ወይም ባዶ ይተዉት",
    send: "ላክ",
    sendWa: "በዋትስአፕ ይላኩ",
    sendTg: "በቴሌግራም ይላኩ",
    formPending:
      "ጥያቄዎ ተዘጋጅቷል። የቅጹ ማስተላለፍ በቅርቡ ይገናኛል — አሁን ለመላክ ዋትስአፕ ወይም ቴሌግራም ይጠቀሙ።",
    privacy: "መለያ አይፈለግም፤ ስፓም የለም። በቅጹ ይላኩ፤ ወይም ዋትስአፕና ቴሌግራም ይጠቀሙ።",
    consent: "ለነጻ የድረ-ገጽ ናሙና መልስ ለመመልከት ይቀላልላችሁን እየተረጉን ነው።",
    msgIntro: "ሰላም ፈርስትፎርም! ለንግዴ ነጻ የድረ-ገጽ ናሙና እፈልጋለሁ።",
    msgName: "ንግድ",
    msgSender: "ላኪ",
    msgPhone: "ስልክ",
    msgEmail: "ኢሜይል",
    msgType: "ዓይነት",
    msgCity: "ከተማ",
    msgSite: "አሁን ያለው ድረ-ገጽ",
    msgNotes: "ተጨማሪ መረጃ",
    msgNone: "አልተሰጠም",
  },
  process: {
    eyebrow: "እንዴት እንደሚሠራ",
    title: "ከመጀመሪያ መልእክት እስከ ቀጥታ ድረ-ገጽ በ3 ቀናት።",
    subtitle: "ስብሰባ የለም፣ ወረቀት የለም። በዋትስአፕ ወይም በቴሌግራም መነጋገር ብቻ።",
    steps: [
      {
        day: "ቀን 0",
        title: "ሰላም ይበሉ",
        desc: "በዋትስአፕ ወይም በቴሌግራም ይላኩልን። የንግድዎን ስምና ምን እንደሚሠሩ ይንገሩን። ያ ብቻ።",
      },
      {
        day: "ቀን 1",
        title: "ነጻ ናሙናዎን ይቀበሉ",
        desc: "በ24–48 ሰዓት ውስጥ የእርስዎ ድረ-ገጽ ናሙና እናልክልዎታለን። ነጻ ነው፣ ግዴታ የለም።",
      },
      {
        day: "ቀን 2–3",
        title: "ያጽድቁ፤ እኛ እንገንባለን",
        desc: "ወደዱት? ዕቅድ ይምረጡ። ሙሉ ድረ-ገጹን እናጠናቅቃለን — ጽሑፍ፣ ፎቶዎች፣ አዝራሮች፣ የጉግል ቅንብሮች።",
      },
      {
        day: "ቀን 3",
        title: "በሥራ ላይ ይውላል",
        desc: "ዶሜንዎ ይገናኛል፣ ድረ-ገጽዎ ቀጥታ ይወጣል፣ እንዴት ለደንበኞች እንደሚያጋሩ እናሳይዎታለን።",
      },
    ],
  },
  trust: {
    eyebrow: "እምነት፣ በታማኝነት የተገኘ",
    title: "የውሸት ግምገማ የለም። ማረጋገጥ የሚችሉት ማስረጃ ብቻ።",
    subtitle: "ወጣት ስቱዲዮ ነን። የውሸት ግምገማ ከመደርደር ይልቅ እውነተኛ ሥራ ማሳየትን እንመርጣለን። ስጋትዎን እንዴት እንደምናስወግድልዎ ይህ ነው።",
    points: [
      {
        title: "ከመክፈልዎ በፊት ይመልከቱ",
        desc: "ነጻ ናሙናዎ የእርስዎን ድረ-ገጽ እውነተኛ ቅድመ-እይታ ነው — ስላይድ ሾው አይደለም፣ ተስፋ አይደለም።",
      },
      {
        title: "ቀጥታ ሊንኮች፣ ስክሪንሾት ብቻ አይደለም",
        desc: "የምናሳይዎ እያንዳንዱ ፕሮጀክት በኢንተርኔት ላይ በሥራ ላይ ነው። አሁን በስልክዎ ይክፈቱ።",
      },
      {
        title: "ከሚሠራው ጋር በቀጥታ",
        desc: "ድረ-ገጽዎን ከሚነድፈው ሰው ጋር በቀጥታ ይነጋገራሉ። መካከለኛ ሰው የለም፣ መዞር የለም።",
      },
      {
        title: "አንድ ግልጽ ዋጋ",
        desc: "ከመጀመራችን በፊት በብር ተስማምተን እናልፋለን። ድንገተኛ ክፍያ የለም።",
      },
      {
        title: "ሁሉም ነገር የእርስዎ ነው",
        desc: "ዶሜንዎ በስምዎ ይመዘገባል፤ ድረ-ገጹም የእርስዎ ነው። በማንኛውም ጊዜ ቢወጡም ድረ-ገጹን ይዘው ይሄዳሉ።",
      },
      {
        title: "በሁለት ግማሽ ይክፈሉ",
        desc: "ናሙናውን ካጸደቁ በኋላ 50%፣ ድረ-ገጽዎ በሥራ ላይ ሲውል 50%።",
      },
    ],
    quoteLabel: "ከፈርስትፎርም ማስታወሻ",
    quote:
      "በኢትዮጵያ ያሉ አብዛኞቹ ንግዶች አሁንም ድረ-ገጽ የላቸውም — ምክንያቱ የሚፈልጉት ስለሚጎድላቸው ሳይሆን፣ ዘገምተኛ፣ ውድ እና ግራ አጋብ ስለሚመስላቸው ነው። ፈርስትፎርምን የጀመርነው ይህንን ለመለወጥ ነው፦ ድረ-ገጽዎን መጀመሪያ ያዩታል፣ በቀናት ውስጥ ይደርሳል፣ በቋንቋዎ እንነጋገራለን።",
    cta: "ማንኛውንም ጥያቄ ይጠይቁን",
    ctaLine: "አሁንም እርግጠኛ አይደሉም? መጀመሪያ ያናግሩን — ማሳመን የለም፤ ታማኝ መልሶች ብቻ።",
  },
  pricing: {
    eyebrow: "ቀላል ዋጋ",
    title: "አንድ ዋጋ። ሁሉም ተካትቷል።",
    subtitle: "ዋጋዎች በኢትዮጵያ ብር። ናሙናው ሁልጊዜ ነጻ ነው።",
    popular: "በጣም ተወዳጅ",
    perProject: "አንድ ጊዜ",
    plans: [
      {
        name: "ላውንች",
        amount: 60000,
        price: "60k",
        currency: "ብር",
        desc: "ንግድዎን በፍጥነት ኦንላይን ለማድረግ ፍጹም።",
        cta: "ነጻ ናሙና ያግኙ",
        features: [
          "ባለአንድ ገጽ ድረ-ገጽ (እስከ 6 ክፍሎች)",
          "ለእርስዎ የተነደፈ ዲዛይን",
          "የዋትስአፕ፣ የቴሌግራም እና የጥሪ አዝራሮች",
          "ጉግል ማፕስ እና መሠረታዊ የጉግል ቅንብሮች",
          "ዶሜን እና ሆስቲንግ እናዘጋጃለን",
          "በ3 ቀናት ያልቃል",
          "ለ30 ቀናት ነጻ ማስተካከያ",
        ],
      },
      {
        name: "ቢዝነስ",
        amount: 120000,
        price: "120k",
        currency: "ብር",
        desc: "የተቋቋሙ መስለው ለመታየት የሚፈልጉ ንግዶች።",
        cta: "ነጻ ናሙና ያግኙ",
        features: [
          "በላውንች ያሉት በሙሉ",
          "እስከ 5 ገጾች",
          "አማርኛ + እንግሊዝኛ ድረ-ገጽ",
          "ለምርቶችዎ ወይም አገልግሎቶችዎ ካታሎግ",
          "የፎቶ ጋለሪ እና የግንኙነት ቅጽ",
          "ጉግል ቢዝነስ ፕሮፋይል ይዘጋጃል",
          "ለአካባቢዎ ጉግል ደረጃ ይሻሻላል",
          "ለ60 ቀናት ነጻ ማስተካከያ",
        ],
      },
      {
        name: "ብጁ ፕሮጀክት",
        amount: 0,
        price: "እንነጋገር",
        currency: "",
        desc: "ኦንላይን ሱቆች፣ የቦታ ማስያዣ ሥርዓት፣ ፖርታሎች እና ሌሎችም።",
        cta: "ፕሮጀክትዎን እንወያይ",
        features: [
          "ኦንላይን ሱቅ እና ክፍያ",
          "የቦታ ማስያዣ",
          "የአስተዳደር ዳሽቦርድ",
          "ባለብዙ ቦታ ንግድ",
          "ውህደቶች እና አውቶሜሽን",
          "የተለየ የጊዜ ሰሌዳ እና ድጋፍ",
        ],
      },
    ],
    note: "ዶሜን እና ሆስቲንግ በየዓመቱ ይታደሳሉ — ዋጋውን ከመክፈልዎ በፊት እናሳውቅዎታለን።",
    priceRange: "ከ60k ብር ጀምሮ · የተደበቀ ክፍያ የለም",
  },
  offer: {
    label: "ልዩ ቅናሽ",
    off: "20% ቅናሽ",
    offAll: "በሁሉም ዕቅዶች 20% ቅናሽ",
    preTitle: (h: string) => `${h} ተቃርቧል`,
    duringTitle: (g: string) => g,
    barText: (h: string) => `ለ${h} በሁሉም የድረ-ገጽ ዕቅዶች 20% ቅናሽ`,
    endsIn: "የሚያበቃው በ",
    ended: "ቅናሹ አብቅቷል",
    claim: "ቅናሹን ይውሰዱ",
    claimWa: "በዋትስአፕ ይውሰዱ",
    claimTg: "በቴሌግራም ይውሰዱ",
    heroBadge: (h: string) => `${h} · በሁሉም ዕቅዶች 20% ቅናሽ`,
    pricingTitle: "ልዩ ዋጋ። ሁሉም ተካትቷል — ከጉርሻ ጋር።",
    pricingSubtitle: (h: string) => `${h}ን በማክበር እያንዳንዱ ዕቅድ 20% ቅናሽ ተሰጥቶታል፣ ተጨማሪ ጉርሻም አለው። ዋጋዎች በኢትዮጵያ ብር። ናሙናው አሁንም ነጻ ነው።`,
    was: "መደበኛ ዋጋ",
    save: "የሚቆጥቡት",
    bonusLabel: "ጉርሻ",
    codeLabel: "የቅናሽ ኮድዎ",
    codeHint: "ሲልኩልን ይጥቀሱት — ወይም አዝራሩን ይጫኑ፣ እኛ እናክለዋለን።",
    lockTitle: "ቀኑ ከማለቁ በፊት ይላኩልን — ዋጋዎ ይቆለፋል።",
    lockBody:
      "ዛሬ ሁሉንም መወሰን አያስፈልግዎትም። ቀኑ ከማለቁ በፊት የንግድዎን ስም ይላኩልን፣ ልዩ ዋጋውን እንቆልፍልዎታለን — ለመገንባት በኋላ ብንጀምርም።",
    urgency: [
      "ዋጋ ለመቆለፍ ቅድመ ክፍያ አያስፈልግም — መልእክት ብቻ",
      "ናሙናው እንደ ሁልጊዜው ነጻ ነው",
      "በሁሉም ዕቅዶች ላይ 20% ቅናሽ፣ ብጁ ጨምሮ",
    ],
    units: { d: "ቀን", h: "ሰዓት", m: "ደቂቃ", s: "ሰከንድ" },
    bonuses: [
      ["ጉግል ቢዝነስ ፕሮፋይል በነጻ ይዘጋጅልዎታል (በመደበኛ በቢዝነስ ዕቅድ ብቻ)", "+30 ተጨማሪ ቀናት ነጻ ማስተካከያ (በድምሩ 60)"],
      ["የመጀመሪያ ዓመት ዶሜንና ሆስቲንግ በእኛ", "+30 ተጨማሪ ቀናት ነጻ ማስተካከያ (በድምሩ 90)", "ነጻ የሎጎ ማደስና የብራንድ ቀለም"],
      ["ለመጀመሪያ ክፍያዎ 20% ቅናሽ", "ነጻ የወሰን ውይይትና የጽሑፍ ፕሮፖዛል"],
    ],
    dockBadge: "−20%",
  },
  why: {
    eyebrow: "ለምን አሁን",
    title: "ደንበኞችዎ አስቀድመው እየፈለጉ ናቸው። እርስዎን እያገኙ ነው?",
    subtitle: "ድረ-ገጽ ከአሁን በኋላ ቅንጦት አይደለም። ሰዎች ማንን እንደሚደውሉ የሚወስኑበት መንገድ ነው።",
    reasons: [
      {
        title: "ሁልጊዜ ክፍት",
        desc: "ሱቅዎ በሌሊት ይዘጋል። ድረ-ገጽዎ ጥያቄዎችን ይመልሳል፣ ዋጋ ያሳያል፣ መልእክት ይቀበላል — እርስዎ ሲተኙም።",
      },
      {
        title: "ለዘላለም የእርስዎ",
        desc: "የፌስቡክ ገጾችና የቴሌግራም ቻናሎች ደህና የሉም። ድረ-ገጽ ግን የእርስዎ ነው — ማንም አይወስድብዎትም።",
      },
      {
        title: "ሙያዊ ይመስላሉ",
        desc: "ጥሩ ድረ-ገጽ ትንሽ ንግድንም የተቋቋመና ታማኝ ያስመስለዋል — ከመጀመሪያው ጥሪ በፊት።",
      },
      {
        title: "ዲያስፖራና ጎብኚዎችን ያግኙ",
        desc: "በውጭ ያሉ ኢትዮጵያውያንና ቱሪስቶች በእንግሊዝኛ ይፈልጋሉ። ሲፈልጉ እርስዎ እዚያ ይሁኑ።",
      },
      {
        title: "በጉግል ይታዩ",
        desc: "አንድ ሰው “ቦሌ ፈርኒቸር” ወይም “አቅራቢያዬ ክሊኒክ” ሲፈልግ፣ የሚገኘው እርስዎ መሆን አለብዎት።",
      },
      {
        title: "ከተወዳዳሪዎች ይቅደሙ",
        desc: "አብዛኞቹ የአካባቢ ንግዶች ድረ-ገጽ የላቸውም። ያላቸው ንግዶች ደንበኞችን ያገኛሉ።",
      },
    ],
  },
  faq: {
    eyebrow: "ጥያቄዎች",
    title: "ማወቅ የሚፈልጉት ሁሉ።",
    items: [
      {
        q: "ናሙናው በእውነት ነጻ ነው?",
        a: "አዎ። የድረ-ገጽዎን ናሙና ያለ ክፍያና ያለ ማንኛውም መስፈርጥ እንሠራለን። ካልወደዱት ምንም አይከፍሉም።",
      },
      {
        q: "እንዴት በ3 ቀናት ድረ-ገጽ ታደርሱ?",
        a: "ከጸደቀው ናሙናዎና ከተረጋገጠ የዲዛይን ሥርዓት እንጀምራለን። ግልጽነት፣ ፍጥነትና ቀላል ግንኙነት ላይ እናተኩራለን። ትላልቅ ፕሮጀክቶች ረዘም ያለ ጊዜ ይወስዳሉ — መጀመሪያ በጊዜ ሰሌዳ እንስማማለን።",
      },
      {
        q: "ከእኔ ምን ያስፈልጋችኋል?",
        a: "የንግድዎ ስም፣ የሚያቀርቡት፣ ስልክ ወይም ዋትስአፕ ቁጥርዎ፣ አድራሻዎ እና ያሉዎት ፎቶዎች ወይም ሎጎ። ገና ፎቶ የለም? በስልክዎ ምን እንደሚያነሱ እንመራዎታለን።",
      },
      {
        q: "ቴክኖሎጂ ማወቅ አለብኝ?",
        a: "በጭራሽ። ዶሜን፣ ሆስቲንግ፣ ማዋቀርና ማስጀመርን እኛ እንይዛለን። እርስዎ ከጓደኛ ጋር እንደሚያወያዩ በዋትስአፕ ወይም በቴሌግራም ያነጋግሩን ብቻ።",
      },
      {
        q: "በኋላ ድረ-ገጹን ማሻሻል እችላለሁ?",
        a: "አዎ። በድጋፍ ጊዜዎ ውስጥ ትናንሽ ለውጦች ነጻ ናቸው። ከዚያ በኋላ መልእክት ይላኩልን — በትንሽ ክፍያ በፍጥነት እናሻሽላለን፤ ወይም እራስዎ እንዲያደርጉ እናስተምርዎታለን።",
      },
      {
        q: "እንዴት እከፍላለሁ?",
        a: "በባንክ ዝውውር፣ በቴሌብር ወይም በሲቢኢ ብር። ናሙናውን ካጸደቁ በኋላ 50%፣ ድረ-ገጽዎ በሥራ ላይ ሲውል 50%።",
      },
      {
        q: "ከአዲስ አበባ ውጭ ትሠራላችሁ?",
        a: "አዎ። ሁሉም ነገር በዋትስአፕ፣ በቴሌግራምና በስልክ ይከናወናል — በኢትዮጵያ በማንኛውም ቦታ ካሉ ንግዶች ጋር እንሠራለን።",
      },
    ],
  },
  cta: {
    eyebrow: "ዛሬ ይጀምሩ",
    title: "ድረ-ገጽዎን ለማየት ዝግጁ ነዎት?",
    subtitle: "የንግድዎን ስም ዛሬ ይላኩልን። በ24–48 ሰዓት ውስጥ ነጻ ናሙናዎን ያግኙ።",
    whatsapp: "በዋትስአፕ ያግኙን",
    telegram: "በቴሌግራም ይላኩን",
    call: "ይደውሉልን",
    micro: "በአብዛኛው በአንድ ሰዓት ውስጥ እንመልሳለን · ሰኞ–ቅዳሜ",
  },
  footer: {
    eyebrow: "የድረ-ገጽ ዲዛይን ስቱዲዮ · አዲስ አበባ",
    headline: "ንግድዎ፣ በሚያምር ሁኔታ ኦንላይን።",
    tagline: "ለኢትዮጵያ ንግዶች ፈጣንና ዘመናዊ ድረ-ገጾች። ነጻ ናሙና፣ በ3 ቀናት ይደርሳል።",
    cta: "ነጻ ናሙናዎን ይጀምሩ",
    explore: "ያስሱ",
    connect: "ይገናኙ",
    contact: "ያግኙን",
    location: "አዲስ አበባ፣ ኢትዮጵያ",
    rights: "© 2026 Firstform። መብቱ በህግ የተጠበቀ ነው።",
    made: "በኢትዮጵያ የተነደፈና የተገነባ።",
  },
  floating: {
    label: "ያግኙን",
  },
};

export const dict: Record<Lang, typeof en> = { en, am };
export type Dict = typeof en;
