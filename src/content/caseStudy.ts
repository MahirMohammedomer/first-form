import type { Lang } from "../i18n";

/** The Rolldesk case study — our own mobile app for skate rental businesses. */

export interface CaseStudy {
  name: string;
  tagline: string;
  eyebrow: string;
  h1: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  screens: Array<{ title: string; caption: string }>;
  features: Array<{ title: string; body: string }>;
  story: { title: string; body: string }[];
  stack: string[];
  faqs: Array<{ q: string; a: string }>;
  cta: { title: string; body: string };
}

export const ROLDLESK: Record<Lang, CaseStudy> = {
  en: {
    name: "Rolldesk",
    tagline: "Rental operations for skate shops, in your pocket.",
    eyebrow: "Case study · Mobile app",
    h1: "Rolldesk — a rental app built for skate shops",
    intro:
      "Rolldesk is our own product: a phone app that runs the counter of a skate rental business. Who has which board, what is due back, what is overdue, and what the day earned — without a paper book or a spreadsheet at the door.",
    metaTitle: "Rolldesk — Skate Rental Management App | Built by Firstform",
    metaDescription:
      "Rolldesk is a mobile app for skate rental businesses: board inventory, rental check-out, deposits, returns, overdue reminders and daily takings. Built in Addis Ababa by Firstform.",
    keywords: [
      "skate rental app",
      "rental management app",
      "board rental software",
      "Rolldesk",
      "mobile app development Ethiopia",
    ],
    screens: [
      { title: "Today's desk", caption: "Rentals out, deposits held, and what is due back within the hour." },
      { title: "Boards", caption: "Every board with its size, condition and current renter." },
      { title: "New rental", caption: "Pick a board, take a deposit, start the timer in three taps." },
    ],
    features: [
      {
        title: "Check-out in three taps",
        body: "Choose the board, the renter and the duration. Rolldesk starts the timer, records the deposit and prints or shares a receipt.",
      },
      {
        title: "Inventory that stays honest",
        body: "Every board has a size, a condition note and a photo. Damaged boards are flagged so they cannot be rented out again by mistake.",
      },
      {
        title: "Overdue before it happens",
        body: "A reminder fires before the rental is due. Late returns show up at the top of the desk with the minutes they are over.",
      },
      {
        title: "The day closes itself",
        body: "Daily takings, deposits held and boards still out are counted for you at closing time, so the counter and the cash agree.",
      },
    ],
    story: [
      {
        title: "Why we built it",
        body: "A skate shop in Addis Ababa was running its rentals from a notebook: board numbers, a name, a time, and a deposit written in the margin. It worked until it didn't — twenty boards out, three people at the counter, and one board nobody could account for. We built Rolldesk around that desk, not around a generic booking template.",
      },
      {
        title: "How it works",
        body: "The app is offline-first. Rentals are saved on the phone immediately and synchronised when the shop's connection returns, so a dropped network never stops a rental. Staff sign in with their own accounts, so every rental, refund and damaged board carries a name.",
      },
    ],
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "Expo Notifications"],
    faqs: [
      {
        q: "Is Rolldesk available for other rental businesses?",
        a: "Rolldesk is built for skate and board rental first. The same engine — inventory, deposits, timers, returns — fits bike, gear and equipment rental with a different catalogue. Talk to us if you run one.",
      },
      {
        q: "Is Rolldesk for sale or is it your own product?",
        a: "It is our own product, and we build apps like it for other businesses. If you want the same model applied to your shop, we scope it as a custom app project.",
      },
      {
        q: "Which phones does it run on?",
        a: "Android and iOS, from one React Native codebase. It is designed for mid-range Android phones, because that is what a rental counter actually uses.",
      },
    ],
    cta: {
      title: "Want an app like Rolldesk?",
      body: "Tell us what your counter looks like today. We will show you the flow we would build and what it costs.",
    },
  },

  am: {
    name: "Rolldesk",
    tagline: "የስኬት ኪራይ ሱቆች አስተዳደር በስልክዎ።",
    eyebrow: "የስራ ጥናት · ሞባይል አፕ",
    h1: "Rolldesk — ለስኬት ኪራይ ሱቆች የተሠራ አፕ",
    intro:
      "Rolldesk የራሳችን ምርት ነው፦ የስኬት ኪራይ ንግድን ዴስክ በስልክ የሚያስተዳድር አፕ። ማን የትኛውን ሰሌዳ ይዟል፣ ምን መመለስ አለበት፣ ምን ዘግይቷል፣ ቀኑስ ምን አገኘ — ወረቀት ወይም ሉህ ሳያስፈልግ።",
    metaTitle: "Rolldesk — የስኬት ኪራይ አስተዳደር አፕ | በFirstform የተሠራ",
    metaDescription:
      "Rolldesk ለስኬት ኪራይ ንግዶች የሞባይል አፕ ነው፦ የሰሌዳ ክምችት፣ ኪራይ፣ ተቀማጭ፣ መመለስ፣ የዘገየ ማስታወሻና የቀን ገቢ። በአዲስ አበባ በFirstform የተሠራ።",
    keywords: ["የስኬት ኪራይ አፕ", "የኪራይ አስተዳደር አፕ", "Rolldesk"],
    screens: [
      { title: "የዛሬ ዴስክ", caption: "በኪራይ ያሉ፣ ተቀማጭ የተያዘና በዚህ ሰዓት መመለስ ያለባቸው።" },
      { title: "ሰሌዳዎች", caption: "እያንዳንዱ ሰሌዳ ከመጠኑ፣ ከሁኔታውና ከአሁኑ ተከራይ ጋር።" },
      { title: "አዲስ ኪራይ", caption: "ሰሌዳ ይምረጡ፣ ተቀማጭ ይውሰዱ፣ ሰዓቱን በሦስት ንክኪ ይጀምሩ።" },
    ],
    features: [
      {
        title: "ኪራይ በሦስት ንክኪ",
        body: "ሰሌዳውን፣ ተከራዩንና ቆይታውን ይምረጡ። Rolldesk ሰዓቱን ይጀምራል፣ ተቀማጩን ይመዘግባል፣ ደረሰኝ ያጋራል።",
      },
      {
        title: "ትክክለኛ ክምችት",
        body: "እያንዳንዱ ሰሌዳ መጠን፣ የሁኔታ ማስታወሻና ፎቶ አለው። የተበላሹ ሰሌዳዎች ምልክት ተደርጎባቸው በስህተት እንዳይከራዩ ይጠበቃል።",
      },
      {
        title: "ከመዘግየቱ በፊት ማስታወሻ",
        body: "ኪራዩ ሊጠናቀቅ ሲል ማስታወሻ ይደርሳል። የዘገዩ መመለሶች በላይኛው ክፍል ከተጨማሪ ደቂቃዎቻቸው ጋር ይታያሉ።",
      },
      {
        title: "ቀኑ ራሱን ይዘጋል",
        body: "የቀኑ ገቢ፣ የተያዘ ተቀማጭና አሁንም ውጭ ያሉ ሰሌዳዎች በመዝጊያ ሰዓት ይቆጠራሉ፤ ዴስኩና ጥሬ ገንዘቡ ይስማማሉ።",
      },
    ],
    story: [
      {
        title: "ለምን ሠራነው",
        body: "በአዲስ አበባ አንድ የስኬት ሱቅ ኪራዩን በማስታወሻ ደብተር ያስተዳድር ነበር፦ የሰሌዳ ቁጥር፣ ስም፣ ሰዓትና በጎኑ የተጻፈ ተቀማጭ። ሃያ ሰሌዳ ውጭ ሲሆን፣ በዴስኩ ሦስት ሰው ሲጠብቅና አንድ ሰሌዳ ማንም ማወቅ ሲያቅተው ይቆማል። Rolldesk ከአጠቃላይ አብነት ሳይሆን ከዚያ ዴስክ ተነስቶ ተሠራ።",
      },
      {
        title: "እንዴት ይሠራል",
        body: "አፑ ከመስመር ውጭ ቀድሞ ይሠራል። ኪራዮች ወዲያውኑ በስልኩ ተቀምጠው ግንኙነት ሲመጣ ይመሳሰላሉ፤ የኢንተርኔት መቋረጥ ኪራይን አያቆምም። ሠራተኞች በራሳቸው መለያ ይገባሉ፤ እያንዳንዱ ኪራይ፣ ተመላሽና የተበላሸ ሰሌዳ በስም ይመዘገባል።",
      },
    ],
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "PostgreSQL", "Expo Notifications"],
    faqs: [
      {
        q: "Rolldesk ለሌሎች የኪራይ ንግዶች ይገኛል?",
        a: "Rolldesk በመጀመሪያ ለስኬትና ለቦርድ ኪራይ የተሠራ ነው። ተመሳሳዩ አንገብጋቢ — ክምችት፣ ተቀማጭ፣ ሰዓት፣ መመለስ — ለብስክሌትና ለመሣሪያ ኪራይም በሌላ ዝርዝር ይሠራል። ካለዎት ያነጋግሩን።",
      },
      {
        q: "Rolldesk የሚሸጥ ነው ወይስ የእናንተ ምርት?",
        a: "የራሳችን ምርት ነው፣ ለሌሎችም እንደዚህ አፖችን እንሠራለን። ተመሳሳዩን ሞዴል ለሱቅዎ ከፈለጉ እንደ ብጁ አፕ ፕሮጀክት እንቀርጻለን።",
      },
      {
        q: "በየትኞቹ ስልኮች ይሠራል?",
        a: "Android እና iOS ከአንድ React Native ኮድ። የኪራይ ዴስክ በተግባር ስለሚጠቀመው መካከለኛ የAndroid ስልኮችን ግምት ውስጥ አስገብቶ ተነድፏል።",
      },
    ],
    cta: {
      title: "እንደ Rolldesk አፕ ይፈልጋሉ?",
      body: "ዛሬ ዴስክዎ ምን እንደሚመስል ይንገሩን። የምንሠራውን ሂደትና ወጪውን እናሳይዎታለን።",
    },
  },
};
