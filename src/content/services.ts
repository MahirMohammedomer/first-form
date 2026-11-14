import type { Lang } from "../i18n";
import type { ServiceId } from "../lib/routes";

/**
 * Copy for the service pages. Kept out of `i18n.ts` because these are long
 * SEO pages rather than UI strings: each one is written once, in both
 * languages, and rendered by the same template.
 */

export interface ServiceBlock {
  title: string;
  body: string;
  bullets?: string[];
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ServiceCopy {
  id: ServiceId;
  /** Short label used in navigation and cards. */
  name: string;
  /** One line for the services grid. */
  summary: string;
  eyebrow: string;
  h1: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  highlights: ServiceBlock[];
  includes: string[];
  sections: ServiceBlock[];
  faqs: ServiceFaq[];
  cta: { title: string; body: string };
  art: number;
  icon: "globe" | "code" | "cms" | "school" | "app" | "cart" | "calendar";
  related: ServiceId[];
}

const en: Record<ServiceId, ServiceCopy> = {
  "business-websites": {
    id: "business-websites",
    name: "Business websites",
    summary: "A fast, bilingual website that makes a small business look as good as it is — live in 3 days.",
    eyebrow: "Service · Business websites",
    h1: "A business website in Ethiopia, online in 3 days",
    intro:
      "A fast, bilingual website that shows what you sell, where you are and how to reach you — designed for the phone screen your customers actually use. You see a working prototype of your own site first, free.",
    metaTitle: "Business Website Design in Ethiopia — Free Sample, Live in 3 Days",
    metaDescription:
      "Web design for Ethiopian businesses: bilingual Amharic and English websites, Google setup and WhatsApp contact, live in 3 days. See a free sample of your own site first.",
    keywords: [
      "business website Ethiopia",
      "website design Addis Ababa",
      "free website sample Ethiopia",
      "small business website Ethiopia",
      "bilingual website Amharic English",
    ],
    highlights: [
      {
        title: "Designed for phones first",
        body: "Most customers here arrive on a phone, on mobile data. Every page is built for that: small images, instant taps, WhatsApp one thumb away.",
      },
      {
        title: "Amharic and English together",
        body: "One tap switches language. Your prices, opening hours and address are written once and shown correctly in both.",
      },
      {
        title: "Found on Google",
        body: "Real page titles, descriptions, a sitemap and Google Business setup — so people searching your name or your service can find you.",
      },
    ],
    includes: [
      "A free working prototype of your own site in 24–48 hours",
      "Three to five pages: home, services, about, gallery, contact",
      "Amharic and English on every page",
      "WhatsApp, Telegram, phone and email buttons",
      "Google Maps and basic local search setup (SEO)",
      "Domain, hosting and SSL certificate handled for you",
      "A speed budget: under one second on a normal 3G phone",
      "30 days of free text and photo changes after launch",
    ],
    sections: [
      {
        title: "What a good business website actually does",
        body: "Your website is the moment a customer decides whether to trust you. Before they call, they check: do you exist, do you do what they need, where are you, what do others say. A good site answers all four in a few seconds, in the customer's own language, without a single broken link. That is why we start with your real information — prices, hours, photos, location — and not with a template.",
        bullets: [
          "One clear action per page: message, call or visit",
          "Prices and hours that are always current",
          "Photos that load even on a slow connection",
        ],
      },
      {
        title: "Built to be found: the SEO work we include",
        body: "Every page gets its own title, description and address, a correct heading structure and a link from the home page. We add structured data so Google understands your business, its location and its services, connect your Google Business Profile, and keep the pages fast enough for the mobile-first index. Nothing about that is a monthly extra.",
        bullets: [
          "Unique titles and descriptions on every page",
          "XML sitemap, robots.txt and clean URLs",
          "Local business structured data with your city and phone",
          "Images compressed and sized for mobile data",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a business website cost in Ethiopia?",
        a: "The Launch plan is 60,000 ETB for a focused one-page site. The Business plan is 120,000 ETB for a multi-page, bilingual site with the Google and SEO setup described above. Both include the free prototype, domain setup and 30 days of changes. Payments are 50% after you approve the prototype and 50% when the site goes live.",
      },
      {
        q: "Can I see a sample of my own website before paying?",
        a: "Yes — that is the whole point. We build a prototype with your business name, your services and your photos, and send it to you on WhatsApp. You pay nothing until you approve it, and you are free to walk away.",
      },
      {
        q: "How fast can my website be online?",
        a: "Three days from approval for the Launch and Business plans. Day one we write and design, day two you review on your own phone, day three the domain, hosting and contact buttons go live.",
      },
      {
        q: "Do I own the website and the domain?",
        a: "Yes. The domain is registered in your name, the content is yours, and we hand over the hosting and code if you ever want to move.",
      },
    ],
    cta: {
      title: "Send your business name",
      body: "We will have a prototype of your own website in your hands within 24–48 hours. No payment, no contract.",
    },
    art: 0,
    icon: "globe",
    related: ["cms", "custom-software", "mobile-apps"],
  },

  "custom-software": {
    id: "custom-software",
    name: "Custom software",
    summary: "Dashboards, inventory, bookings and internal tools shaped around the way your team already works.",
    eyebrow: "Service · Custom software",
    h1: "Custom software development in Ethiopia",
    intro:
      "Off-the-shelf tools assume someone else's process. We design and build software around yours — inventory, bookings, rentals, approvals, reporting — and keep it simple enough for the staff who use it every day.",
    metaTitle: "Custom Software Development in Ethiopia & Addis Ababa | Firstform",
    metaDescription:
      "We build custom web software for Ethiopian businesses: inventory, bookings, rentals, approvals and reporting. One database, no licence fees, clear fixes. Based in Addis Ababa.",
    keywords: [
      "custom software development Ethiopia",
      "software company Addis Ababa",
      "inventory software Ethiopia",
      "booking system Ethiopia",
      "business software development",
    ],
    highlights: [
      {
        title: "Built around your workflow",
        body: "We start with how work moves through your team today — the paper book, the Excel file, the WhatsApp order — then remove the steps that cost you hours.",
      },
      {
        title: "One database, no double entry",
        body: "Sales, stock, customers and payments live in one place, so the numbers agree and nobody retypes the same figure twice.",
      },
      {
        title: "Runs on what you own",
        body: "A browser on a laptop or a phone is enough. No server room, no per-seat licences, no installation visits.",
      },
    ],
    includes: [
      "A discovery workshop and a written scope before we code",
      "A web application with staff roles and permissions",
      "The dashboards and reports you actually asked for",
      "Data imported from Excel, Access or your old system",
      "Training for your team, in person or on video",
      "Hosting, backups and security handled for you",
      "30 days of fixes and small changes after launch",
      "The source code handed over — the software is yours",
    ],
    sections: [
      {
        title: "When custom software is the cheaper choice",
        body: "If three people retype the same numbers into three spreadsheets every day, the licence is not your biggest cost — the hours are. Custom software earns its place when a business has a process nobody else has: a rental desk with deposits, a clinic with patient files, a distributor with route stock. You pay once to fit the tool to the work instead of paying every month to fit the work to the tool.",
        bullets: [
          "Rules that live in someone's head, written down in the system",
          "One version of the truth for stock and money",
          "Reports you can open before a meeting, not after",
        ],
      },
      {
        title: "How a project runs",
        body: "One week of discovery, where we sit with the people who do the work. Then short build cycles — two to six weeks for most internal tools — with a demo every week, so you correct us early instead of at the end. Launch is a normal working day: we import your data, train the team, and stay close for the first month.",
        bullets: [
          "Week 1: scope, screens and a fixed price",
          "Weeks 2–5: build and weekly demos",
          "Launch week: data import, training, go-live",
          "After: support, small changes, a clear maintenance plan",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does custom software cost in Ethiopia?",
        a: "Focused internal tools usually start in the low six figures in birr and are quoted as a fixed price after one discovery call. We send a written scope with the price, the timeline and what is not included, so there are no surprises.",
      },
      {
        q: "How long does it take to build?",
        a: "Three to six weeks for most business tools. Larger systems — school management, rental operations, multi-branch inventory — run eight to twelve weeks with weekly demos so you see progress from the first week.",
      },
      {
        q: "Can it connect to our website or mobile app?",
        a: "Yes. The website, the app and the internal tool can share one database, so a product added in the office shows up on the site and in the app without anyone copying it.",
      },
      {
        q: "Who owns the code and the data?",
        a: "You do. We hand over the repository, the database and the accounts at the end of the project, and we document how to run it.",
      },
    ],
    cta: {
      title: "Describe the process that slows you down",
      body: "Send us the spreadsheet, the paper form or the messy WhatsApp thread. We will tell you honestly whether software fixes it.",
    },
    art: 4,
    icon: "code",
    related: ["cms", "mobile-apps", "school-management-system"],
  },

  cms: {
    id: "cms",
    name: "CMS & website management",
    summary: "A private dashboard where you edit your own words, photos and prices — with drafts before publishing.",
    eyebrow: "Service · CMS",
    h1: "CMS development: a website you can change yourself",
    intro:
      "We build a private dashboard where you edit the words, prices, photos and pages yourself — in Amharic and English, with drafts, so nothing goes live until you press publish. No developer on call, no monthly licence.",
    metaTitle: "CMS Development in Ethiopia — Edit Your Own Website | Firstform",
    metaDescription:
      "Content management systems built for Ethiopian businesses: edit text, prices and photos in Amharic and English, save drafts, publish when ready. No developer needed.",
    keywords: [
      "CMS development Ethiopia",
      "content management system Addis Ababa",
      "website management Ethiopia",
      "bilingual CMS Amharic",
      "edit website content yourself",
    ],
    highlights: [
      {
        title: "Edit in both languages",
        body: "Every field exists in Amharic and English. Change one language without touching the other, and the layout still holds.",
      },
      {
        title: "Drafts before publishing",
        body: "Work on a new price or a new page, preview it, then publish. The live site never shows a half-finished edit.",
      },
      {
        title: "Photos without a designer",
        body: "Upload a picture straight from your phone. The site serves the right size to every visitor automatically.",
      },
    ],
    includes: [
      "A private dashboard on your own domain, behind your login",
      "Every heading, paragraph, price and label editable",
      "Amharic and English side by side",
      "Draft, preview and publish workflow",
      "Image uploads with automatic resizing and WebP",
      "Pages, projects, packages and FAQs you can add or hide",
      "Enquiries and reviews collected in the same place",
      "Owner-only access rules, so nobody else can edit",
    ],
    sections: [
      {
        title: "Why we build a CMS instead of asking you to email us",
        body: "A website that needs a developer to change a price slowly stops being accurate. Prices change, hours change, staff change. A CMS turns those edits into a two-minute job on your phone: open the dashboard, change the field, save the draft, publish. The site stays current, and you stop paying for small changes you could do yourself.",
        bullets: [
          "Change a price or an opening time in under a minute",
          "Add a new project or service without a new page build",
          "Leave a draft open for weeks — the live site is untouched",
        ],
      },
      {
        title: "Built like software, not a plugin",
        body: "Our dashboards are small applications with real permissions, not a page builder bolted onto a theme. Content lives in a database with row-level security, images live in object storage, and the public site reads the published values only. That is why a draft cannot leak, an image cannot break the layout, and the site stays fast while you edit.",
        bullets: [
          "Separate stored draft and published content",
          "Owner-only sign-in with revocable accounts",
          "Backups and history for every edit",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I really edit the site without knowing code?",
        a: "Yes. The dashboard has plain labelled fields — “phone number as shown”, “hero headline” — not HTML. We record a short video walkthrough for your team and stay available on WhatsApp for the first month.",
      },
      {
        q: "Is a CMS included with my website?",
        a: "The Business plan includes the copy, image and settings dashboard. Project showcases and pricing tables can be added to any plan. Custom multi-author systems with approval steps are quoted separately.",
      },
      {
        q: "What happens if I make a mistake?",
        a: "Drafts let you look before you publish, and every published change can be reverted from the dashboard. If something still looks wrong, message us and we fix it.",
      },
      {
        q: "Do I pay a monthly fee for the CMS?",
        a: "No licence fee. You pay the hosting and database costs directly (usually a few dollars a month) and anything you ask us to build on top later.",
      },
    ],
    cta: {
      title: "See the dashboard before you commit",
      body: "We will show you the exact screens on a call and set up a demo dashboard with your own content.",
    },
    art: 6,
    icon: "cms",
    related: ["business-websites", "custom-software", "school-management-system"],
  },

  "school-management-system": {
    id: "school-management-system",
    name: "School management systems",
    summary: "Students, attendance, marks, fees and parent messages in one bilingual system.",
    eyebrow: "Service · Schools",
    h1: "A school management system built for Ethiopian schools",
    intro:
      "Students, attendance, marks, fees and parent messages in one bilingual system — on the phones your teachers already carry, with a paper-friendly fallback when the network drops.",
    metaTitle: "School Management System in Ethiopia — Students, Marks & Fees | Firstform",
    metaDescription:
      "School management software for Ethiopian schools: student records, attendance, marks and report cards, fee tracking and parent messages, in Amharic and English.",
    keywords: [
      "school management system Ethiopia",
      "student information system Addis Ababa",
      "school software Ethiopia",
      "attendance and report cards software",
      "school fees management system",
    ],
    highlights: [
      {
        title: "Attendance in seconds",
        body: "A teacher opens the class list on a phone and taps present or absent. The office sees the day's totals without collecting a single paper.",
      },
      {
        title: "Marks, averages and report cards",
        body: "Enter a mark once; totals, ranks and report cards are calculated for you, in the format your school already prints.",
      },
      {
        title: "Fees and parent messages",
        body: "See who has paid, print a receipt, and send a reminder to parents by SMS or Telegram — no more calling thirty families.",
      },
    ],
    includes: [
      "Student registry with guardians and contact numbers",
      "Grades, sections, streams and academic years",
      "Daily and period attendance",
      "Marks, averages, ranks and printable report cards",
      "Fee schedules, payments, balances and receipts",
      "Parent notices by SMS or Telegram",
      "Staff accounts for director, registrar and teachers",
      "Excel import for your existing student list",
    ],
    sections: [
      {
        title: "Built for real classrooms, not a demo",
        body: "Most school software is designed for a fast office connection and a clerk with a full keyboard. Ours starts from the opposite end: a teacher on a mid-range Android phone, in a room with weak Wi-Fi, who has ninety seconds between periods. That is why attendance is one tap per student, marks can be entered offline and synced later, and every screen works in Amharic as well as English.",
        bullets: [
          "Works on cheap Android phones and office laptops",
          "Offline entry that syncs when the connection returns",
          "Amharic and English labels",
        ],
      },
      {
        title: "Your data stays yours",
        body: "Student records are the most sensitive data a school holds. Each school gets its own database, staff see only their own classes, and every change is logged with a name and a time. We can host it for you, or install it on infrastructure you control and hand over the keys.",
        bullets: [
          "Separate database per school",
          "Role-based access for teachers, registrars and directors",
          "Exports to Excel and PDF whenever you need them",
          "Backups you can restore the same day",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a school management system cost?",
        a: "It depends on the size of the school and how many modules you need. Most schools start with students, attendance, marks and fees, and add parent messaging later. We quote a fixed price after seeing your current process and your student list.",
      },
      {
        q: "Can it work in Amharic?",
        a: "Yes — the interface, report cards and parent messages all work in Amharic, and you can switch between Amharic and English per user.",
      },
      {
        q: "What if our internet is unreliable?",
        a: "Attendance and marks can be entered offline on a phone and synchronised when a connection is available. The office keeps a printed fallback for the first weeks of rollout.",
      },
      {
        q: "Can you import our existing records?",
        a: "Yes. Send us the Excel file or the paper registers and we import students, guardians and classes before launch, then check a sample with your registrar.",
      },
    ],
    cta: {
      title: "Show us your current process",
      body: "A register, a report card, a fee receipt — that is enough for us to scope your system and give you a fixed price.",
    },
    art: 3,
    icon: "school",
    related: ["custom-software", "cms", "business-websites"],
  },

  "mobile-apps": {
    id: "mobile-apps",
    name: "Mobile apps",
    summary: "Android and iOS apps from one codebase — including Rolldesk, our own rental operations app.",
    eyebrow: "Service · Mobile apps",
    h1: "Mobile app development in Ethiopia",
    intro:
      "We build Android and iOS apps with React Native — one codebase, two stores. Our own product, Rolldesk, runs the day-to-day of a skate rental business: rentals, boards, returns and overdue reminders.",
    metaTitle: "Mobile App Development in Ethiopia — iOS & Android | Firstform",
    metaDescription:
      "Android and iOS app development in Addis Ababa. React Native apps with offline data, push notifications and Telebirr payments. See Rolldesk, our skate rental app.",
    keywords: [
      "mobile app development Ethiopia",
      "app developers Addis Ababa",
      "React Native developer Ethiopia",
      "Android app development Ethiopia",
      "iOS app development Addis Ababa",
    ],
    highlights: [
      {
        title: "One codebase, two stores",
        body: "Android and iPhone from the same React Native project — one budget, one set of fixes, both stores submitted by us.",
      },
      {
        title: "Offline first",
        body: "Networks drop. Rentals, check-ins and notes are saved on the phone and sync the moment the connection returns.",
      },
      {
        title: "Built to be operated",
        body: "Push notifications, receipts, roles for staff and a web dashboard behind the app — not just a pretty screen.",
      },
    ],
    includes: [
      "Product design and clickable prototype before code",
      "Android and iOS builds from one React Native codebase",
      "Offline storage and background sync",
      "Push notifications for staff and customers",
      "Telebirr / CBE Birr payment flows where available",
      "App Store and Play Store submission handled for you",
      "Admin dashboard and analytics",
      "30 days of fixes after release, then a clear support plan",
    ],
    sections: [
      {
        title: "Rolldesk: an app we built for a real shop",
        body: "Rolldesk started on a skate rental counter: who has which board, for how long, what is due back, and what happens when someone is late. Paper and memory stop working after twenty boards. Rolldesk puts the whole desk in a phone — tap a board, take a deposit, start the timer, and get a reminder before the rental is overdue.",
        bullets: [
          "Board inventory with sizes, condition and photos",
          "Rental check-out, deposits and return in three taps",
          "Overdue reminders and daily takings",
          "Staff accounts so every rental has a name on it",
        ],
      },
      {
        title: "How an app project runs here",
        body: "We start with the flow, not the screens: what does the person holding the phone need to do in the next ten seconds? Then a clickable prototype, then the build, then store submission. Most business apps take six to ten weeks, and you get a test build on your own phone every week.",
        bullets: [
          "Week 1: product flow and prototype",
          "Weeks 2–7: build with a weekly test build",
          "Week 8: store submission and staff training",
          "After: monitoring, fixes and new features on request",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a mobile app cost in Ethiopia?",
        a: "A focused business app — rentals, orders, bookings, field data — usually starts in the mid six figures in birr and is quoted as a fixed price after a scoping call. Consumer apps with payments and accounts cost more.",
      },
      {
        q: "Do you build for both Android and iPhone?",
        a: "Yes, from one React Native codebase. Android reaches almost everyone in Ethiopia, and the same project gives you an App Store build when you need it.",
      },
      {
        q: "Can the app use Telebirr or CBE Birr?",
        a: "We integrate payment flows where the APIs are available to your business, and fall back to a recorded manual payment when they are not.",
      },
      {
        q: "Will you maintain it after launch?",
        a: "Yes. Thirty days of fixes are included. After that we agree a simple monthly support plan or bill new features as small projects.",
      },
    ],
    cta: {
      title: "Tell us what the app should do",
      body: "Send three sentences about the job. We will reply with a flow, a rough timeline and a price range.",
    },
    art: 1,
    icon: "app",
    related: ["custom-software", "cms", "business-websites"],
  },
  "ecommerce-websites": {
    id: "ecommerce-websites",
    name: "E-commerce websites",
    summary: "An online shop that takes orders and payments the way your customers already buy — on their phone.",
    eyebrow: "Service · E-commerce",
    h1: "E-commerce website development in Ethiopia",
    intro:
      "A shop that never closes: your products, your prices, your delivery areas, and a checkout that works on a mid-range Android phone with a slow connection. We build the storefront and the back office that runs it — orders, stock, delivery notes and daily sales.",
    metaTitle: "E-commerce Website Development in Ethiopia — Online Shop | Firstform",
    metaDescription:
      "We build online shops for Ethiopian businesses: product catalog, cart, Telebirr & Chapa payments, delivery zones, order dashboard and bilingual pages. Fixed price, live in weeks.",
    keywords: [
      "ecommerce website Ethiopia",
      "online shop Ethiopia",
      "sell online Addis Ababa",
      "Telebirr payment website",
      "Chapa payment integration",
      "online store developer Ethiopia",
    ],
    highlights: [
      {
        title: "A checkout built for here",
        body: "Telebirr and Chapa, cash on delivery, or a bank transfer with the reference written down — whichever your customers actually use. The order still reaches you if they close the app halfway.",
      },
      {
        title: "Stock you can trust",
        body: "Every product has a price, photos and a quantity. When something sells out it leaves the catalogue instead of becoming an apology on the phone.",
      },
      {
        title: "Orders in one place",
        body: "New orders land in a private dashboard — not scattered across WhatsApp screenshots. Mark them packed, delivered or cancelled, and see what the day earned.",
      },
    ],
    includes: [
      "Product catalogue with categories, sizes and photos",
      "Cart, checkout and order confirmation on WhatsApp",
      "Telebirr, Chapa or cash-on-delivery payment flow",
      "Delivery zones and fees set by you",
      "Private order dashboard with status tracking",
      "Bilingual Amharic and English shop pages",
      "SEO setup: product titles, descriptions, sitemap",
      "Training call so your team can add products",
    ],
    sections: [
      {
        title: "Why an online shop, and why now",
        body: "Your customers already scroll through shops on Instagram and Telegram, then send a message asking for the price, the size and whether it is in stock. Every one of those messages costs you time, and some of them never get answered. A shop turns that conversation into a list you can work through: real products, real prices, real orders — and the same catalogue showing up when someone searches for what you sell.",
        bullets: [
          "Orders arrive with the phone number and address already written",
          "Your catalogue is indexable, so people find the product on Google",
          "Stock and prices update once, everywhere",
        ],
      },
      {
        title: "How we build it",
        body: "We start with your ten best-selling products, not your whole warehouse. The first version is a working shop you can open on your phone and click through: add to cart, choose delivery, see the confirmation. Once the flow is right we load the rest of the catalogue, connect payments, and set up the dashboard your team will use every day. Most shops go live within two to four weeks.",
        bullets: [
          "Fast pages: compressed images, no bloated plugins",
          "Works on 3G and on a 5,000-birr phone",
          "You keep the catalogue, the domain and the customer list",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I take payments online in Ethiopia?",
        a: "Yes. We connect Telebirr, Chapa or a bank-transfer flow, depending on what your business can open. Many shops start with cash on delivery plus a transfer option and add a gateway later — the dashboard handles both.",
      },
      {
        q: "How many products can the shop hold?",
        a: "There is no hard limit. We load your first catalogue (often 20–200 products) and train your team to add the rest. Photos are compressed automatically so the shop stays fast as it grows.",
      },
      {
        q: "Do I need a delivery team?",
        a: "You need a way to deliver, not a fleet. We set delivery zones and fees, print or share the address, and the dashboard tracks which orders are out and which are done.",
      },
    ],
    cta: {
      title: "Thinking about selling online?",
      body: "Send us three products you would sell first. We will tell you what the shop needs, what it costs, and what we would launch with.",
    },
    art: 5,
    icon: "cart",
    related: ["business-websites", "custom-software", "cms"],
  },

  "booking-systems": {
    id: "booking-systems",
    name: "Booking systems",
    summary: "Appointments and reservations your customers book themselves — no phone calls at nine at night.",
    eyebrow: "Service · Booking",
    h1: "Booking and reservation systems for Ethiopian businesses",
    intro:
      "A booking system replaces the notebook at the front desk: your real availability, a link customers can open, automatic confirmations, and a reminder before the appointment. Built for clinics, salons, guest houses, restaurants, tutors and anyone who sells time.",
    metaTitle: "Booking System Development in Ethiopia — Appointments & Reservations | Firstform",
    metaDescription:
      "Custom booking systems for Ethiopian clinics, salons, hotels, restaurants and tutors: live availability, WhatsApp confirmations, reminders, deposits and a staff dashboard.",
    keywords: [
      "booking system Ethiopia",
      "appointment booking website Addis Ababa",
      "hotel booking system Ethiopia",
      "clinic appointment system",
      "restaurant reservation system",
      "salon booking app",
    ],
    highlights: [
      {
        title: "Real availability, not a form",
        body: "The calendar knows your opening hours, your staff and your service lengths. A slot that is taken disappears, so you stop double-booking and stop telling people to call back.",
      },
      {
        title: "Confirmations on WhatsApp",
        body: "The customer gets the time, the address and what to bring, then a reminder the day before. No-shows drop sharply when the reminder is automatic.",
      },
      {
        title: "The front desk sees one screen",
        body: "Today's list, who is coming, who paid a deposit, who cancelled. Staff check people in with one tap — on a phone if there is no computer.",
      },
    ],
    includes: [
      "Public booking page with live availability",
      "Services, staff, durations and buffers",
      "Automated confirmation and reminder messages",
      "Deposits or full prepayment, optional",
      "Staff calendar and check-in screen",
      "Daily and weekly reports you can export",
      "Amharic and English customer pages",
      "Works on the phone at the front desk",
    ],
    sections: [
      {
        title: "The cost of a paper appointment book",
        body: "A paper book works until two staff write in it at once. Then appointments collide, someone is told to come at a time that is already full, and the customer who travelled across Addis is the one who pays for it. A booking system is the same book, kept in one place, that you can read from anywhere — and that answers the customer at 9pm without waking anyone up.",
        bullets: [
          "Fewer no-shows, because reminders are automatic",
          "Fewer phone calls, because the answer is a link",
          "A record of who booked, who came and who paid",
        ],
      },
      {
        title: "Built around your day, not a template",
        body: "Some businesses sell 30-minute slots, some sell whole days, some need a deposit before the slot is held. We map your real flow first — walk-ins, waits, cancellations, repeat customers — and then build the calendar to match it. If your team already uses WhatsApp to confirm, the system sends the message for them.",
        bullets: [
          "Custom rules: deposit, cancellation window, buffer time",
          "Staff logins so each person sees their own day",
          "Reporting that shows your busiest hours and services",
        ],
      },
    ],
    faqs: [
      {
        q: "Can customers book without an app?",
        a: "Yes. The booking page is a normal web page — they open the link, pick a time, and get a confirmation. No download, no account, no app store.",
      },
      {
        q: "Does it work for a hotel or guest house?",
        a: "Yes. For rooms we add date ranges, room types, nightly rates and an availability calendar; for restaurants it is table and time slot instead of staff and service.",
      },
      {
        q: "What happens to bookings made by phone?",
        a: "Staff add them to the same calendar in a few taps, so the online page and the front desk never disagree.",
      },
    ],
    cta: {
      title: "Want fewer phone calls and fewer no-shows?",
      body: "Tell us how bookings work today. We will map the flow and show you the screen your front desk would use.",
    },
    art: 6,
    icon: "calendar",
    related: ["custom-software", "mobile-apps", "business-websites"],
  },

};

const am: Record<ServiceId, ServiceCopy> = {
  "business-websites": {
    id: "business-websites",
    name: "የንግድ ድረ-ገጾች",
    summary: "ፈጣን፣ በአማርኛና በእንግሊዝኛ የሚሠራ ድረ-ገጽ — በ3 ቀናት ውስጥ በመስመር ላይ።",
    eyebrow: "አገልግሎት · የንግድ ድረ-ገጾች",
    h1: "የንግድ ድረ-ገጽ በኢትዮጵያ፣ በ3 ቀናት በመስመር ላይ",
    intro:
      "ምን እንደሚሸጡ፣ የት እንደሚገኙና እንዴት እንደሚደረስባቸው በግልጽ የሚያሳይ ፈጣንና በሁለት ቋንቋ የሚሠራ ድረ-ገጽ — ደንበኞችዎ ለሚጠቀሙበት ስልክ ማያ ተብሎ የተነደፈ። መጀመሪያ የራስዎን ገጽ ናሙና በነጻ ያያሉ።",
    metaTitle: "የንግድ ድረ-ገጽ ዲዛይን በኢትዮጵያ — ነጻ ናሙና፣ በ3 ቀናት | Firstform",
    metaDescription:
      "ለኢትዮጵያ ንግዶች የድረ-ገጽ ዲዛይን፦ በአማርኛና በእንግሊዝኛ፣ የGoogle ማስተካከያና የዋትስአፕ ቁልፎች፣ በ3 ቀናት ውስጥ። መጀመሪያ ነጻ ናሙና ይመልከቱ።",
    keywords: ["ድረ-ገጽ ዲዛይን አዲስ አበባ", "የንግድ ድረ-ገጽ ኢትዮጵያ", "ነጻ ድረ-ገጽ ናሙና"],
    highlights: [
      {
        title: "ለስልክ ቀድሞ የተነደፈ",
        body: "ብዙ ደንበኞች በስልክና በሞባይል ኢንተርኔት ይመጣሉ። ገጹ ለዚህ ተሠርቷል፦ ቀላል ምስሎች፣ ፈጣን ንክኪ፣ ዋትስአፕ በአንድ ጣት።",
      },
      {
        title: "አማርኛና እንግሊዝኛ አብረው",
        body: "በአንድ ንክኪ ቋንቋ ይቀየራል። ዋጋዎች፣ የሥራ ሰዓትና አድራሻ አንድ ጊዜ ተጽፈው በሁለቱም በትክክል ይታያሉ።",
      },
      {
        title: "በGoogle ይገኛሉ",
        body: "እውነተኛ የገጽ አርዕስቶች፣ መግለጫዎች፣ የጣቢያ ካርታና የGoogle Business ማስተካከያ — በስምዎ ወይም በአገልግሎትዎ ሲፈለጉ እንዲገኙ።",
      },
    ],
    includes: [
      "በ24–48 ሰዓት ውስጥ ነጻ የራስዎ ድረ-ገጽ ናሙና",
      "ከ3 እስከ 5 ገጾች፦ መግቢያ፣ አገልግሎቶች፣ ስለ እኛ፣ ፎቶዎች፣ አድራሻ",
      "በየገጹ አማርኛና እንግሊዝኛ",
      "የዋትስአፕ፣ ቴሌግራም፣ ስልክና ኢሜይል ቁልፎች",
      "የGoogle Mapsና የአካባቢ ፍለጋ ማስተካከያ",
      "ዶሜይን፣ ሆስቲንግና የደህንነት ሰርተፊኬት በእኛ",
      "በመደበኛ 3G ስልክ ከአንድ ሰከንድ በታች ይከፈታል",
      "ከስራ መጀመር በኋላ 30 ቀን ነጻ ማሻሻያ",
    ],
    sections: [
      {
        title: "ጥሩ የንግድ ድረ-ገጽ በትክክል ምን ይሠራል",
        body: "ድረ-ገጽዎ ደንበኛው ሊያምንዎት የሚወስንበት ቅጽበት ነው። ከመደወላቸው በፊት ይፈትሻሉ፦ ትኖራለህ? የምፈልገውን ታደርጋለህ? የት ነህ? ሌሎች ምን ይላሉ? ጥሩ ገጽ እነዚህን አራቱን በጥቂት ሰከንዶች ይመልሳል። ስለዚህ ከአብነት ሳይሆን ከእውነተኛ መረጃዎ እንጀምራለን።",
        bullets: [
          "በየገጹ አንድ ግልጽ ተግባር፦ መልእክት፣ መደወል ወይም መጎብኘት",
          "ሁልጊዜ ወቅታዊ የሆኑ ዋጋዎችና ሰዓቶች",
          "በዝግ ኢንተርኔትም የሚከፈቱ ፎቶዎች",
        ],
      },
      {
        title: "እንዲገኙ የሚደረግ ሥራ፦ የSEO መሠረቶች",
        body: "እያንዳንዱ ገጽ የራሱ አርዕስት፣ መግለጫና አድራሻ ያገኛል፤ ከመግቢያ ገጹም የሚወስድ አገናኝ አለው። Google ንግድዎን፣ አካባቢዎንና አገልግሎቶችዎን እንዲረዳ የተዋቀረ መረጃ እንጨምራለን፣ የGoogle Business መገለጫዎን እናገናኛለን፣ ገጾቹንም በስልክ ፍጥነት እንጠብቃለን። ይህ ተጨማሪ ወርሃዊ ክፍያ አይደለም።",
        bullets: [
          "ለየራሱ የሆነ አርዕስትና መግለጫ በየገጹ",
          "የXML ጣቢያ ካርታ፣ robots.txtና ንጹህ አድራሻዎች",
          "የአካባቢ ንግድ መረጃ ለGoogle",
          "ለሞባይል የተጨመቁ ምስሎች",
        ],
      },
    ],
    faqs: [
      {
        q: "ድረ-ገጽ በኢትዮጵያ ምን ያስከፍላል?",
        a: "የLaunch እቅድ ለአንድ ገጽ 60,000 ብር ነው፤ የBusiness እቅድ ለብዙ ገጽና ለሁለት ቋንቋ 120,000 ብር። ሁለቱም ነጻ ናሙና፣ የዶሜይን ማስተካከያና 30 ቀን ማሻሻያ ያካትታሉ። ክፍያ 50% ናሙናውን ሲያጸድቁ፣ 50% ገጹ ሲከፈት።",
      },
      {
        q: "ከመክፈል በፊት የራሴን ገጽ ናሙና ማየት እችላለሁ?",
        a: "አዎ — ዋናው ነጥብ ይኸው ነው። በንግድዎ ስም፣ በአገልግሎቶችዎና በፎቶዎችዎ ናሙና ሠርተን በዋትስአፕ እንልክልዎታለን። እስኪያጸድቁት ምንም አይከፍሉም።",
      },
      {
        q: "ድረ-ገጼ በምን ያህል ፍጥነት ይከፈታል?",
        a: "ካጸደቁ በ3 ቀናት ውስጥ። ቀን አንድ ጽሑፉና ዲዛይኑ፣ ቀን ሁለት በስልክዎ ያዩታል፣ ቀን ሦስት ዶሜይኑ፣ ሆስቲንጉና የመገኛ ቁልፎች ይከፈታሉ።",
      },
      {
        q: "ድረ-ገጹና ዶሜይኑ የእኔ ናቸው?",
        a: "አዎ። ዶሜይኑ በስምዎ ይመዘገባል፣ ይዘቱ የእርስዎ ነው፣ ሆስቲንጉና ኮዱንም በፈለጉት ጊዜ እናስተላልፋለን።",
      },
    ],
    cta: {
      title: "የንግድዎን ስም ይላኩ",
      body: "በ24–48 ሰዓት ውስጥ የራስዎን ድረ-ገጽ ናሙና ያያሉ። ክፍያም ሆነ ውል አያስፈልግም።",
    },
    art: 0,
    icon: "globe",
    related: ["cms", "custom-software", "mobile-apps"],
  },

  "custom-software": {
    id: "custom-software",
    name: "ብጁ ሶፍትዌር",
    summary: "ለቡድንዎ አሠራር የተቀረጹ ዳሽቦርዶች፣ ክምችት፣ ቦታ ማስያዝና የውስጥ መሣሪያዎች።",
    eyebrow: "አገልግሎት · ብጁ ሶፍትዌር",
    h1: "ብጁ ሶፍትዌር ልማት በኢትዮጵያ",
    intro:
      "ዝግጁ ሶፍትዌሮች የሌላ ሰው አሠራር ይዘዋል። እኛ በእርስዎ አሠራር ዙሪያ እንሠራለን — ክምችት፣ ቦታ ማስያዝ፣ ኪራይ፣ ማጽደቅና ሪፖርት — በየቀኑ ለሚጠቀመው ሠራተኛም ቀላል ይሆናል።",
    metaTitle: "ብጁ ሶፍትዌር ልማት በኢትዮጵያና አዲስ አበባ | Firstform",
    metaDescription:
      "ለኢትዮጵያ ንግዶች ብጁ የድረ-ሶፍትዌር ልማት፦ ክምችት፣ ቦታ ማስያዝ፣ ኪራይ፣ ማጽደቅና ሪፖርት። አንድ ዳታቤዝ፣ የፍቃድ ክፍያ የለም። በአዲስ አበባ።",
    keywords: ["ብጁ ሶፍትዌር ኢትዮጵያ", "ሶፍትዌር ኩባንያ አዲስ አበባ", "የክምችት ሶፍትዌር"],
    highlights: [
      {
        title: "በእርስዎ አሠራር ዙሪያ",
        body: "ዛሬ ሥራው በቡድንዎ ውስጥ እንዴት እንደሚዘዋወር እንጀምራለን — የወረቀት መዝገቡ፣ የExcel ፋይሉ፣ የዋትስአፕ ትዕዛዙ — ከዚያ ሰዓት የሚወስዱትን ደረጃዎች እናስወግዳለን።",
      },
      {
        title: "አንድ ዳታቤዝ፣ ድርብ ምዝገባ የለም",
        body: "ሽያጭ፣ ክምችት፣ ደንበኞችና ክፍያዎች በአንድ ቦታ ይኖራሉ፤ ቁጥሮቹ ይስማማሉ፣ ማንም አንድን ቁጥር ሁለት ጊዜ አይጽፍም።",
      },
      {
        title: "ባለዎትን መሣሪያ ይጠቀማል",
        body: "በላፕቶፕ ወይም በስልክ ላይ ብራውዘር በቂ ነው። ሰርቨር ክፍል የለም፣ ለእያንዳንዱ ተጠቃሚ ፍቃድ ክፍያ የለም።",
      },
    ],
    includes: [
      "ከመጻፍ በፊት የመስክ ጥናትና የጽሑፍ ወሰን",
      "በሠራተኛ ሚናና ፈቃድ የተዋቀረ የድረ-መተግባር",
      "በትክክል የፈለጉት ሪፖርቶችና ዳሽቦርዶች",
      "ከExcel ወይም ከቀድሞ ሲስተምዎ የውሂብ ሽግግር",
      "ለቡድንዎ ስልጠና — በአካል ወይም በቪዲዮ",
      "ሆስቲንግ፣ ባክአፕና ደህንነት በእኛ",
      "ከስራ መጀመር በኋላ 30 ቀን ማስተካከያ",
      "የኮዱ ባለቤትነት ለእርስዎ ይተላለፋል",
    ],
    sections: [
      {
        title: "ብጁ ሶፍትዌር መቼ ርካሽ ይሆናል",
        body: "ሦስት ሰዎች በየቀኑ ተመሳሳይ ቁጥሮችን በሦስት ሉሆች የሚጽፉ ከሆነ፣ ትልቁ ወጪዎ ፍቃዱ ሳይሆን ሰዓቱ ነው። ብጁ ሶፍትዌር ዋጋውን የሚያገኘው ንግዱ ሌላ ሰው የሌለው አሠራር ሲኖረው ነው፦ የኪራይ ዴስክ፣ የክሊኒክ ፋይሎች፣ የመንገድ ክምችት።",
      },
      {
        title: "ፕሮጀክት እንዴት ይካሄዳል",
        body: "አንድ ሳምንት ጥናት፣ ሥራውን ከሚሠሩት ሰዎች ጋር። ከዚያ አጭር የግንባታ ዑደቶች — ለአብዛኞቹ የውስጥ መሣሪያዎች ከሁለት እስከ ስድስት ሳምንት — በየሳምንቱ ማሳያ ጋር። ስህተትን በመጨረሻ ሳይሆን ቀድመን እናርማለን።",
        bullets: [
          "ሳምንት 1፦ ወሰን፣ ማያዎችና ቋሚ ዋጋ",
          "ሳምንት 2–5፦ ግንባታና ሳምንታዊ ማሳያ",
          "የስራ ማስጀመሪያ ሳምንት፦ ውሂብ፣ ስልጠና፣ ምረቃ",
          "ከዚያ በኋላ፦ ድጋፍና ግልጽ የጥገና እቅድ",
        ],
      },
    ],
    faqs: [
      {
        q: "ብጁ ሶፍትዌር በኢትዮጵያ ምን ያስከፍላል?",
        a: "አብዛኞቹ የውስጥ መሣሪያዎች ከስድስት አሃዝ ብር ዝቅተኛ ይጀምራሉ፤ ከአንድ የጥናት ውይይት በኋላ በቋሚ ዋጋ ይጠቀሳሉ። ወሰን፣ ዋጋ፣ ጊዜና ያልተካተተውን ጽፈን እንልካለን።",
      },
      {
        q: "ለመሥራት ምን ያህል ጊዜ ይወስዳል?",
        a: "ለአብዛኞቹ የንግድ መሣሪያዎች ከሦስት እስከ ስድስት ሳምንት። ትላልቅ ሲስተሞች — የትምህርት ቤት አስተዳደር፣ የኪራይ ሥራ፣ ብዙ ቅርንጫፍ ክምችት — ከስምንት እስከ አስራ ሁለት ሳምንት ይወስዳሉ።",
      },
      {
        q: "ከድረ-ገጻችን ወይም ከአፑ ጋር ይገናኛል?",
        a: "አዎ። ድረ-ገጹ፣ አፑና የውስጥ መሣሪያው አንድ ዳታቤዝ ሊጋሩ ይችላሉ፤ በቢሮ የተጨመረ ምርት ወዲያውኑ በገጹና በአፑ ይታያል።",
      },
      {
        q: "የኮዱና የውሂቡ ባለቤት ማን ነው?",
        a: "እርስዎ ነዎት። በፕሮጀክቱ መጨረሻ ማከማቻውን፣ ዳታቤዙንና መለያዎቹን እናስተላልፋለን።",
      },
    ],
    cta: {
      title: "ሥራዎን የሚያበዛውን ሂደት ይግለጹ",
      body: "ሉሁን፣ የወረቀት ቅጹን ወይም የተዘበራረቀውን የዋትስአፕ ውይይት ይላኩ። ሶፍትዌር ይፈታዋል እንደሆነ በታማኝነት እንነግርዎታለን።",
    },
    art: 4,
    icon: "code",
    related: ["cms", "mobile-apps", "school-management-system"],
  },

  cms: {
    id: "cms",
    name: "CMS እና የገጽ አስተዳደር",
    summary: "የራስዎን ቃላት፣ ፎቶዎችና ዋጋዎች በራስዎ የሚያስተካክሉበት የግል ዳሽቦርድ — ከመልቀቅ በፊት ረቂቅ።",
    eyebrow: "አገልግሎት · CMS",
    h1: "CMS ልማት፦ ራስዎ የሚያስተካክሉት ድረ-ገጽ",
    intro:
      "ቃላትን፣ ዋጋዎችን፣ ፎቶዎችንና ገጾችን በራስዎ የሚያስተካክሉበት የግል ዳሽቦርድ እንሠራለን — በአማርኛና በእንግሊዝኛ፣ በረቂቅ ሁኔታ። “አትም” እስኪሉ ምንም በሕዝብ ገጹ ላይ አይወጣም። ዴቨሎፐር መጥራት አያስፈልግም።",
    metaTitle: "CMS ልማት በኢትዮጵያ — ድረ-ገጽዎን ራስዎ ያስተካክሉ | Firstform",
    metaDescription:
      "ለኢትዮጵያ ንግዶች የይዘት አስተዳደር ስርዓት፦ ጽሑፍ፣ ዋጋና ፎቶዎችን በአማርኛና በእንግሊዝኛ ያስተካክሉ፣ ረቂቅ ያስቀምጡ፣ ሲዘጋጅ ያትሙ። ዴቨሎፐር አያስፈልግም።",
    keywords: ["CMS ኢትዮጵያ", "የይዘት አስተዳደር ስርዓት", "ድረ-ገጽ ማስተዳደር አዲስ አበባ"],
    highlights: [
      {
        title: "በሁለቱም ቋንቋዎች ያስተካክሉ",
        body: "እያንዳንዱ መስክ በአማርኛና በእንግሊዝኛ አለ። ሌላውን ሳይነኩ አንዱን ይቀይሩ፤ አቀራረቡም አይሸረሸርም።",
      },
      {
        title: "ከመልቀቅ በፊት ረቂቅ",
        body: "አዲስ ዋጋ ወይም ገጽ ላይ ይሥሩ፣ ይመልከቱ፣ ዝግጁ ሲሆን ያትሙ። በሕዝብ ገጹ ላይ ግማሽ ሥራ አይታይም።",
      },
      {
        title: "ዲዛይነር ሳያስፈልግ ፎቶ",
        body: "ከስልክዎ ፎቶ ይስቀሉ። ገጹ ለየራሱ ጎብኚ ትክክለኛውን መጠን በራሱ ያቀርባል።",
      },
    ],
    includes: [
      "በራስዎ ዶሜይን ላይ የግል ዳሽቦርድ፣ በእርስዎ መግቢያ ጀርባ",
      "ሁሉም አርዕስት፣ አንቀጽ፣ ዋጋና መለያ የሚታረም",
      "አማርኛና እንግሊዝኛ ጎን ለጎን",
      "ረቂቅ፣ ቅድመ እይታና የማተም ሂደት",
      "ምስል መስቀል ከራስ-ሰር መጠን አስተካከያ ጋር",
      "ገጾች፣ ፕሮጀክቶች፣ እቅዶችና ጥያቄዎች ማከል ወይም መደበቅ",
      "ጥያቄዎችና አስተያየቶች በአንድ ቦታ",
      "ለባለቤት ብቻ የሆነ መግቢያ",
    ],
    sections: [
      {
        title: "ዴቨሎፐር እንዲጠራ ሳይሆን CMS የምንሠራበት ምክንያት",
        body: "ዋጋ ለመቀየር ዴቨሎፐር የሚፈልግ ድረ-ገጽ ቀስ በቀስ ትክክል መሆን ይቆማል። ዋጋ ይቀየራል፣ ሰዓት ይቀየራል፣ ሠራተኛ ይቀየራል። CMS እነዚህን በስልክ ላይ የሁለት ደቂቃ ሥራ ያደርጋል፦ ዳሽቦርዱን ይክፈቱ፣ መስኩን ይቀይሩ፣ ረቂቁን ያስቀምጡ፣ ያትሙ።",
        bullets: [
          "ዋጋ ወይም የመክፈቻ ሰዓት ከአንድ ደቂቃ በታች",
          "አዲስ ፕሮጀክት ወይም አገልግሎት ሳይገነባ ማከል",
          "ረቂቁ ለሳምንታት ሊቆይ ይችላል — ገጹ አይነካም",
        ],
      },
      {
        title: "እንደ ሶፍትዌር የተሠራ፣ እንደ ተሰኪ አይደለም",
        body: "ዳሽቦርዶቻችን እውነተኛ ፈቃድ ያላቸው ትናንሽ መተግባሪዎች ናቸው። ይዘቱ በዳታቤዝ፣ ምስሎቹ በማከማቻ ይኖራሉ፤ ሕዝባዊው ገጽ የታተመውን ብቻ ያነባል። ስለዚህ ረቂቅ አይወጣም፣ ምስል አቀራረቡን አይሰብርም።",
        bullets: [
          "የተለየ የተከማቸ ረቂቅና የታተመ ይዘት",
          "ለባለቤት ብቻ የሆነ መግቢያ",
          "ባክአፕና የእያንዳንዱ ለውጥ ታሪክ",
        ],
      },
    ],
    faqs: [
      {
        q: "ኮድ ሳላውቅ ገጹን ማስተካከል እችላለሁ?",
        a: "አዎ። ዳሽቦርዱ ተራ የተሰየሙ መስኮች አሉት — “የስልክ ቁጥር እንደሚታየው”፣ “የመግቢያ አርዕስት” — HTML አይደለም። ለቡድንዎ አጭር ቪዲዮ እናዘጋጃለን።",
      },
      {
        q: "CMS ከድረ-ገጼ ጋር ይካተታል?",
        a: "የBusiness እቅድ የጽሑፍ፣ የምስልና የማስተካከያ ዳሽቦርድ ያካትታል። የፕሮጀክትና የዋጋ ሰንጠረዦች በማንኛውም እቅድ ላይ ሊጨመሩ ይችላሉ።",
      },
      {
        q: "ስህተት ከሠራሁ ምን ይሆናል?",
        a: "ረቂቅ ከመልቀቅ በፊት እንዲያዩ ያስችልዎታል፣ የታተመ ለውጥም ከዳሽቦርዱ ሊመለስ ይችላል። አሁንም ችግር ካለ ይንገሩን፣ እናስተካክላለን።",
      },
      {
        q: "ለCMS ወርሃዊ ክፍያ አለ?",
        a: "የፍቃድ ክፍያ የለም። የሆስቲንግና የዳታቤዝ ወጪን በቀጥታ ይከፍላሉ (በወር ጥቂት ዶላር)።",
      },
    ],
    cta: {
      title: "ከመወሰንዎ በፊት ዳሽቦርዱን ይመልከቱ",
      body: "በውይይት ጊዜ ትክክለኛዎቹን ማያዎች እናሳይዎታለን፣ በይዘትዎም የሙከራ ዳሽቦርድ እናዘጋጃለን።",
    },
    art: 6,
    icon: "cms",
    related: ["business-websites", "custom-software", "school-management-system"],
  },

  "school-management-system": {
    id: "school-management-system",
    name: "የትምህርት ቤት አስተዳደር",
    summary: "ተማሪዎች፣ መገኘት፣ ውጤት፣ ክፍያና የወላጅ መልእክት በአንድ ሁለት-ቋንቋ ስርዓት።",
    eyebrow: "አገልግሎት · ትምህርት ቤቶች",
    h1: "ለኢትዮጵያ ትምህርት ቤቶች የተሠራ የትምህርት ቤት አስተዳደር ስርዓት",
    intro:
      "ተማሪዎች፣ መገኘት፣ ውጤቶች፣ ክፍያዎችና የወላጅ መልእክቶች በአንድ ስርዓት — አስተማሪዎችዎ በሚይዙት ስልክ ላይ፣ ኢንተርኔት ሲቋረጥ በወረቀት ሊቀጥል የሚችል።",
    metaTitle: "የትምህርት ቤት አስተዳደር ስርዓት በኢትዮጵያ | Firstform",
    metaDescription:
      "ለኢትዮጵያ ትምህርት ቤቶች የአስተዳደር ሶፍትዌር፦ የተማሪ መዝገብ፣ መገኘት፣ ውጤትና ሪፖርት ካርድ፣ የክፍያ ክትትልና የወላጅ መልእክት — በአማርኛና በእንግሊዝኛ።",
    keywords: ["የትምህርት ቤት አስተዳደር ስርዓት", "የተማሪ መረጃ ስርዓት", "ሪፖርት ካርድ ሶፍትዌር"],
    highlights: [
      {
        title: "መገኘት በሰከንዶች",
        body: "አስተማሪው የክፍሉን ዝርዝር በስልክ ከፍቶ ተገኝ/ተቀመጠ ይነካል። ቢሮው የቀኑን ድምር ወረቀት ሳይሰበስብ ያያል።",
      },
      {
        title: "ውጤት፣ አማካይና ሪፖርት ካርድ",
        body: "ውጤቱን አንድ ጊዜ ያስገቡ፤ ድምር፣ ደረጃና ሪፖርት ካርድ በትምህርት ቤትዎ ቅርጸት በራሱ ይሰራል።",
      },
      {
        title: "ክፍያና የወላጅ መልእክት",
        body: "ማን እንደከፈለ ይመልከቱ፣ ደረሰኝ ያትሙ፣ ለወላጆች በSMS ወይም በቴሌግራም አስታውሱ — ሠላሳ ቤተሰብን መደወል አያስፈልግም።",
      },
    ],
    includes: [
      "የተማሪ መዝገብ ከወላጆችና ስልክ ቁጥሮች ጋር",
      "ክፍሎች፣ ስትሪሞችና የትምህርት ዓመታት",
      "የቀንና የክፍለ-ጊዜ መገኘት",
      "ውጤት፣ አማካይ፣ ደረጃና ሊታተም የሚችል ሪፖርት ካርድ",
      "የክፍያ እቅድ፣ ክፍያዎች፣ ቀሪ ሂሳብና ደረሰኝ",
      "ለወላጆች በSMS ወይም በቴሌግራም ማሳወቂያ",
      "ለዳይሬክተር፣ ለመዝገብ ቤትና ለአስተማሪዎች የተለያዩ መተግባሪያዎች",
      "ከExcel የተማሪ ዝርዝር ማስገባት",
    ],
    sections: [
      {
        title: "ለእውነተኛ ክፍሎች የተሠራ",
        body: "ብዙ የትምህርት ቤት ሶፍትዌሮች ለፈጣን ቢሮ ኢንተርኔትና ሙሉ ኪቦርድ ላለው ጸሐፊ የተነደፉ ናቸው። የእኛ ከተቃራኒው ይጀምራል፦ መካከለኛ የAndroid ስልክ ይዞ፣ ደካማ Wi-Fi ባለበት ክፍል ውስጥ፣ በክፍለ-ጊዜ መካከል 90 ያለው አስተማሪ።",
        bullets: [
          "በተመጣጣኝ የAndroid ስልኮችና በቢሮ ላፕቶፖች ይሠራል",
          "ኢንተርኔት ሲመጣ በራሱ የሚመሳሰል ከመስመር ውጭ ምዝገባ",
          "የአማርኛና የእንግሊዝኛ መለያዎች",
        ],
      },
      {
        title: "ውሂብዎ የእርስዎ ነው",
        body: "የተማሪ መዝገብ ትምህርት ቤት ከሚይዘው ውሂብ በጣም ሚስጥራዊው ነው። እያንዳንዱ ትምህርት ቤት የራሱ ዳታቤዝ አለው፣ ሠራተኞች የራሳቸውን ክፍል ብቻ ያያሉ፣ እያንዳንዱ ለውጥም በስምና በሰዓት ይመዘገባል።",
        bullets: [
          "ለየያንዳንዱ ትምህርት ቤት የተለየ ዳታቤዝ",
          "በሚና የተወሰነ መዳረሻ",
          "ወደ Excel እና PDF በፈለጉት ጊዜ ማውጣት",
        ],
      },
    ],
    faqs: [
      {
        q: "የትምህርት ቤት አስተዳደር ስርዓት ምን ያስከፍላል?",
        a: "በትምህርት ቤቱ መጠንና በሚያስፈልጉት ክፍሎች ይወሰናል። ብዙ ትምህርት ቤቶች በተማሪ፣ በመገኘት፣ በውጤትና በክፍያ ይጀምራሉ፣ በኋላ የወላጅ መልእክት ይጨምራሉ። አሠራርዎን አይተን ቋሚ ዋጋ እንሰጣለን።",
      },
      {
        q: "በአማርኛ ይሠራል?",
        a: "አዎ — በይነገጹ፣ ሪፖርት ካርዱና የወላጅ መልእክቶች በአማርኛ ይሠራሉ፤ በተጠቃሚ ልክ ወደ እንግሊዝኛ መቀየርም ይችላሉ።",
      },
      {
        q: "ኢንተርኔታችን ደካማ ከሆነ?",
        a: "መገኘትና ውጤት ከመስመር ውጭ በስልክ ተመዝግበው ግንኙነት ሲኖር ይመሳሰላሉ። በመጀመሪያዎቹ ሳምንታት የወረቀት አማራጭም ይቀጥላል።",
      },
      {
        q: "ያለንን መዝገብ ማስገባት ይቻላል?",
        a: "አዎ። የExcel ፋይሉን ወይም የወረቀት መዝገቡን ይላኩ፤ ከመከፈቱ በፊት ተማሪዎችን፣ ወላጆችንና ክፍሎችን እናስገባለን።",
      },
    ],
    cta: {
      title: "የአሁኑን ሂደትዎን ያሳዩን",
      body: "መዝገብ፣ ሪፖርት ካርድ፣ የክፍያ ደረሰኝ — ስርዓትዎን ለመለካትና ቋሚ ዋጋ ለመስጠት ይህ በቂ ነው።",
    },
    art: 3,
    icon: "school",
    related: ["custom-software", "cms", "business-websites"],
  },

  "mobile-apps": {
    id: "mobile-apps",
    name: "የሞባይል አፕሊኬሽኖች",
    summary: "Android እና iOS አፖች ከአንድ ኮድ — የእኛው Rolldesk የኪራይ አስተዳደር አፕ ጨምሮ።",
    eyebrow: "አገልግሎት · ሞባይል አፖች",
    h1: "የሞባይል አፕ ልማት በኢትዮጵያ",
    intro:
      "በReact Native የAndroid እና የiOS አፖችን እንሠራለን — አንድ ኮድ፣ ሁለት መደብሮች። የራሳችን ምርት Rolldesk የስኬት ኪራይ ንግድን የዕለት ተዕለት ሥራ ያስተዳድራል፦ ኪራይ፣ ሰሌዳዎች፣ መመለስና የዘገየ ማስታወሻ።",
    metaTitle: "የሞባይል አፕ ልማት በኢትዮጵያ — iOS እና Android | Firstform",
    metaDescription:
      "በአዲስ አበባ የAndroid እና iOS አፕ ልማት። ከመስመር ውጭ የሚሠሩ፣ ማሳወቂያና የTelebirr ክፍያ ያላቸው React Native አፖች። የእኛን Rolldesk አፕ ይመልከቱ።",
    keywords: ["የሞባይል አፕ ልማት ኢትዮጵያ", "አፕ ልማት አዲስ አበባ", "React Native ኢትዮጵያ"],
    highlights: [
      {
        title: "አንድ ኮድ፣ ሁለት መደብሮች",
        body: "Android እና iPhone ከአንድ React Native ፕሮጀክት — አንድ በጀት፣ አንድ የማስተካከያ ስብስብ፣ ሁለቱም መደብሮች በእኛ።",
      },
      {
        title: "ከመስመር ውጭ ቀድሞ",
        body: "ኢንተርኔት ይቋረጣል። ኪራዮች፣ ምዝገባዎችና ማስታወሻዎች በስልኩ ተቀምጠው ግንኙነት ሲመጣ ይመሳሰላሉ።",
      },
      {
        title: "ለመስራት የተሠራ",
        body: "ማሳወቂያዎች፣ ደረሰኞች፣ የሠራተኛ ሚናዎችና ከአፑ ጀርባ የድረ ዳሽቦርድ — ውብ ማያ ብቻ አይደለም።",
      },
    ],
    includes: [
      "ከኮድ በፊት የምርት ዲዛይንና የሚነካ ናሙና",
      "Android እና iOS ከአንድ React Native ኮድ",
      "ከመስመር ውጭ ማከማቻና በስራ ላይ ማመሳሰል",
      "ለሠራተኞችና ለደንበኞች ማሳወቂያ",
      "የTelebirr / CBE Birr የክፍያ ወራጅ በሚቻልበት",
      "የApp Store እና Play Store ማቅረቢያ በእኛ",
      "የአስተዳደር ዳሽቦርድና ትንታኔ",
      "ከመልቀቅ በኋላ 30 ቀን ማስተካከያ",
    ],
    sections: [
      {
        title: "Rolldesk፦ ለእውነተኛ ሱቅ የሠራነው አፕ",
        body: "Rolldesk የጀመረው በስኬት ኪራይ ዴስክ ላይ ነው፦ ማን የትኛውን ሰሌዳ ይዟል፣ ለምን ያህል ጊዜ፣ ምን መመለስ አለበት፣ ሰው ሲዘገይስ? ከሃያ ሰሌዳ በኋላ ወረቀትና ትውስታ አይሠሩም። Rolldesk ዴስኩን በስልክ ያስቀምጣል — ሰሌዳ ይንኩ፣ ተቀማጭ ይውሰዱ፣ ሰዓቱን ይጀምሩ፣ ከመዘግየቱ በፊት ማስታወሻ ያግኙ።",
        bullets: [
          "የሰሌዳ ክምችት ከመጠን፣ ከሁኔታና ከፎቶ ጋር",
          "ኪራይ፣ ተቀማጭና መመለስ በሦስት ንክኪ",
          "የዘገየ ማስታወሻና የቀን ገቢ",
          "የሠራተኛ መለያ — እያንዳንዱ ኪራይ በስም ይመዘገባል",
        ],
      },
      {
        title: "የአፕ ፕሮጀክት እንዴት ይካሄዳል",
        body: "የስልኩ ባለቤት በሚቀጥሉት አስር ሰከንዶች ውስጥ ምን ማድረግ እንዳለበት ከማያ ሳይሆን ከሂደቱ እንጀምራለን። ከዚያ የሚነካ ናሙና፣ ከዚያ ግንባታ፣ ከዚያ ለመደብሮች ማቅረብ። አብዛኞቹ የንግድ አፖች ከስድስት እስከ አስር ሳምንት ይወስዳሉ፤ በየሳምንቱ በስልክዎ ላይ የሙከራ ግንባታ ያገኛሉ።",
      },
    ],
    faqs: [
      {
        q: "የሞባይል አፕ በኢትዮጵያ ምን ያስከፍላል?",
        a: "ያተኮረ የንግድ አፕ — ኪራይ፣ ትዕዛዝ፣ ቦታ ማስያዝ፣ የመስክ መረጃ — ከመካከለኛ ስድስት አሃዝ ብር ይጀምራል፤ ከጥናት ውይይት በኋላ በቋሚ ዋጋ ይጠቀሳል።",
      },
      {
        q: "ለAndroidም ለiPhoneም ትሠራላችሁ?",
        a: "አዎ፣ ከአንድ React Native ኮድ። Android በኢትዮጵያ ሁሉንም ይደርሳል፤ ተመሳሳዩ ፕሮጀክት ለApp Store ግንባታም ይሰጣል።",
      },
      {
        q: "አፑ Telebirr ወይም CBE Birr መጠቀም ይችላል?",
        a: "ለንግድዎ የሚገኙበት የኤፒአይ ካለ እናገናኛለን፤ ካልሆነ በእጅ የተመዘገበ ክፍያ ወደ ሥርዓቱ ይገባል።",
      },
      {
        q: "ከመልቀቅ በኋላ ትጠግናላችሁ?",
        a: "አዎ። 30 ቀን ማስተካከያ ይካተታል። ከዚያ በኋላ ቀላል ወርሃዊ የድጋፍ እቅድ እንስማማለን ወይም አዳዲስ ባህሪያትን እንደ ትንሽ ፕሮጀክት እናስሰራለን።",
      },
    ],
    cta: {
      title: "አፑ ምን ማድረግ እንዳለበት ይንገሩን",
      body: "ስለ ሥራው ሦስት ዓረፍተ ነገሮች ይላኩ። በሂደት፣ በጊዜ ግምትና በዋጋ ክልል እንመልስልዎታለን።",
    },
    art: 1,
    icon: "app",
    related: ["custom-software", "cms", "business-websites"],
  },
  "ecommerce-websites": {
    id: "ecommerce-websites",
    name: "የኢ-ኮሜርስ ድረ-ገጾች",
    summary: "ደንበኞችዎ በስልካቸው እንደሚገዙት መንገድ ትዕዛዝና ክፍያ የሚቀበል የመስመር ላይ ሱቅ።",
    eyebrow: "አገልግሎት · ኢ-ኮሜርስ",
    h1: "በኢትዮጵያ የኢ-ኮሜርስ ድረ-ገጽ ግንባታ",
    intro:
      "ፈጽሞ የማይዘጋ ሱቅ፦ ምርቶችዎ፣ ዋጋዎችዎ፣ የማድረሻ አካባቢዎችዎ እና በመካከለኛ የAndroid ስልክ ላይ በዝቅተኛ ግንኙነትም የሚሠራ የክፍያ ሂደት። ሱቁንም ሆነ የሚያስተዳድረውን ዳሽቦርድ እኛ እንሠራለን — ትዕዛዞች፣ ክምችት፣ የማድረሻ ወረቀቶችና የቀን ሽያጭ።",
    metaTitle: "የኢ-ኮሜርስ ድረ-ገጽ ግንባታ በኢትዮጵያ — የመስመር ላይ ሱቅ | Firstform",
    metaDescription:
      "ለኢትዮጵያ ንግዶች የመስመር ላይ ሱቅ እንሠራለን፦ የምርት ዝርዝር፣ ጋሪ፣ የቴሌብርና የChapa ክፍያ፣ የማድረሻ አካባቢ፣ የትዕዛዝ ዳሽቦርድና በሁለት ቋንቋ ገጾች።",
    keywords: ["የመስመር ላይ ሱቅ", "ኢ-ኮሜርስ ኢትዮጵያ", "የቴሌብር ክፍያ ድረ-ገጽ"],
    highlights: [
      {
        title: "ለእዚህ የተሠራ የክፍያ ሂደት",
        body: "ቴሌብር፣ Chapa፣ በማድረሻ ጊዜ ክፍያ ወይም የባንክ ዝውውር — ደንበኞችዎ በተግባር የሚጠቀሙበትን መንገድ። ደንበኛው አፑን በመንገድ ላይ ቢዘጋውም ትዕዛዙ ይደርስዎታል።",
      },
      {
        title: "የሚታመን ክምችት",
        body: "እያንዳንዱ ምርት ዋጋ፣ ፎቶና ብዛት አለው። አንድ ምርት ሲያልቅ ከዝርዝሩ ይወጣል፤ በስልክ ይቅርታ መንገር አያስፈልግም።",
      },
      {
        title: "ትዕዛዞች በአንድ ቦታ",
        body: "አዲስ ትዕዛዞች በግል ዳሽቦርድ ውስጥ ይገባሉ — በዋትስአፕ ቅጽበታዊ ምስሎች ተበትነው አይደለም። ተጠቅልሏል፣ ተደርሷል ወይም ተሰርዟል ብለው ያመልክቱ፤ የቀኑን ገቢም ይመልከቱ።",
      },
    ],
    includes: [
      "የምርት ዝርዝር ከምድብ፣ ከመጠንና ከፎቶ ጋር",
      "ጋሪ፣ ክፍያና በዋትስአፕ የትዕዛዝ ማረጋገጫ",
      "የቴሌብር፣ የChapa ወይም የማድረሻ ጊዜ ክፍያ ሂደት",
      "በእርስዎ የሚወሰኑ የማድረሻ አካባቢዎችና ክፍያዎች",
      "የትዕዛዝ ዳሽቦርድ ከሁኔታ ክትትል ጋር",
      "በአማርኛና በእንግሊዝኛ የሱቅ ገጾች",
      "የSEO ዝግጅት፦ የምርት ርዕሶች፣ መግለጫዎች፣ sitemap",
      "ቡድንዎ ምርት እንዲጨምር የሥልጠና ጥሪ",
    ],
    sections: [
      {
        title: "ለምን የመስመር ላይ ሱቅ፣ ለምንስ አሁን",
        body: "ደንበኞችዎ ቀድመው በInstagramና በቴሌግራም ሱቆችን ያስሱና ዋጋውን፣ መጠኑንና ክምችቱን እያለ መልእክት ይልካሉ። እያንዳንዱ መልእክት ጊዜዎን ይወስዳል፤ አንዳንዱም መልስ አያገኝም። ሱቅ ያንን ውይይት ማስኬድ ወደሚችሉት ዝርዝር ይቀይራል፦ እውነተኛ ምርቶች፣ እውነተኛ ዋጋዎች፣ እውነተኛ ትዕዛዞች — እና ሰው ሲፈልገው በGoogle ላይ የሚታየው ዝርዝር።",
        bullets: [
          "ትዕዛዞች ስልክ ቁጥርና አድራሻ አስቀድመው ተጽፈው ይመጣሉ",
          "ዝርዝሩ በGoogle ላይ ይታያል፤ ሰዎች ምርቱን ያገኙታል",
          "ክምችትና ዋጋ በአንድ ቦታ ተቀይረው በሁሉም ቦታ ይታያሉ",
        ],
      },
      {
        title: "እንዴት እንሠራዋለን",
        body: "ከጠቅላላ መጋዘንዎ ሳይሆን ከምርጥ አሥር ምርቶችዎ እንጀምራለን። የመጀመሪያው ስሪት በስልክዎ ከፍተው የሚጫኑት ሥራ ላይ ያለ ሱቅ ነው፦ ወደ ጋሪ ጨምር፣ ማድረሻ ምረጥ፣ ማረጋገጫ ተመልከት። ሂደቱ ሲስተካከል ቀሪውን ዝርዝር እንጭናለን፣ ክፍያ እናገናኛለን፣ ቡድንዎ በየቀኑ የሚጠቀመውን ዳሽቦርድ እናዘጋጃለን። አብዛኞቹ ሱቆች በሁለት እስከ አራት ሳምንት ውስጥ ይከፈታሉ።",
        bullets: [
          "ፈጣን ገጾች፦ የተጨመቁ ምስሎች፣ ከባድ ተጨማሪ ፕላጊኖች የሉም",
          "በ3G እና በ5,000 ብር ስልክ ላይ ይሠራል",
          "ዝርዝሩ፣ ጎራውና የደንበኛ ዝርዝሩ የእርስዎ ናቸው",
        ],
      },
    ],
    faqs: [
      {
        q: "በኢትዮጵያ በመስመር ላይ ክፍያ መቀበል ይቻላል?",
        a: "አዎ። እንደ ንግድዎ አቅም ቴሌብር፣ Chapa ወይም የባንክ ዝውውር እናገናኛለን። ብዙ ሱቆች በማድረሻ ጊዜ ክፍያና በዝውውር ይጀምራና በኋላ ጌትዌይ ይጨምራሉ፤ ዳሽቦርዱ ሁለቱንም ይይዛል።",
      },
      {
        q: "ሱቁ ስንት ምርቶችን ማስተናገድ ይችላል?",
        a: "ቋሚ ገደብ የለም። የመጀመሪያውን ዝርዝር (ብዙውን ጊዜ 20–200 ምርቶች) እንጭናለን፤ ቀሪውን ቡድንዎ እንዲጨምር እናሠለጥናለን። ፎቶዎች በራስ-ሰር ይጨመቃሉ፤ ሱቁ ሲያድግም ፈጣን ሆኖ ይቆያል።",
      },
      {
        q: "የማድረሻ ቡድን ያስፈልገኛል?",
        a: "የማድረሻ መንገድ ያስፈልግዎታል፣ መኪና ሰልፍ አይደለም። አካባቢዎችንና ክፍያዎችን እናዘጋጃለን፣ አድራሻውን እናሳያለን፣ ዳሽቦርዱም የወጡና የተጠናቀቁ ትዕዛዞችን ይከታተላል።",
      },
    ],
    cta: {
      title: "በመስመር ላይ መሸጥ ያስባሉ?",
      body: "በመጀመሪያ የሚሸጧቸውን ሦስት ምርቶች ይላኩልን። ሱቁ ምን እንደሚፈልግ፣ ወጪውና በምን እንደምንጀምር እንነግርዎታለን።",
    },
    art: 5,
    icon: "cart",
    related: ["business-websites", "custom-software", "cms"],
  },

  "booking-systems": {
    id: "booking-systems",
    name: "የቦታ ማስያዣ ስርዓቶች",
    summary: "ደንበኞች ራሳቸው የሚያስይዙት ቀጠሮና ማስያዣ — ሌሊቱ ዘጠኝ ሰዓት ስልክ መደወል የለም።",
    eyebrow: "አገልግሎት · ማስያዣ",
    h1: "ለኢትዮጵያ ንግዶች የቦታ ማስያዣ ስርዓቶች",
    intro:
      "የቦታ ማስያዣ ስርዓት በፊት ጠረጴዛው ላይ ያለውን ደብተር ይተካል፦ እውነተኛ ክፍት ሰዓቶችዎ፣ ደንበኞች ሊከፍቱት የሚችሉ አገናኝ፣ ራስ-ሰር ማረጋገጫና ከቀጠሮው በፊት ማስታወሻ። ለክሊኒኮች፣ ለሳሎኖች፣ ለእንግዳ ማረፊያዎች፣ ለምግብ ቤቶችና ለአስተማሪዎች የተሠራ።",
    metaTitle: "የቦታ ማስያዣ ስርዓት ግንባታ በኢትዮጵያ — ቀጠሮና ማስያዣ | Firstform",
    metaDescription:
      "ለክሊኒኮች፣ ሳሎኖች፣ ሆቴሎች፣ ምግብ ቤቶችና አስተማሪዎች የቦታ ማስያዣ ስርዓት፦ ክፍት ሰዓት፣ የዋትስአፕ ማረጋገጫ፣ ማስታወሻ፣ ቅድሚያ ክፍያና የሠራተኛ ዳሽቦርድ።",
    keywords: ["የቀጠሮ ስርዓት", "የቦታ ማስያዣ ድረ-ገጽ", "የሆቴል ማስያዣ ስርዓት"],
    highlights: [
      {
        title: "የቅጽ ሳይሆን እውነተኛ ክፍት ሰዓት",
        body: "የቀን መርሃግብሩ የመክፈቻ ሰዓትዎን፣ ሠራተኞችዎንና የአገልግሎት ቆይታዎን ያውቃል። የተያዘው ሰዓት ከዝርዝሩ ይጠፋል፤ በአንድ ጊዜ ሁለት ሰው አይያዝም።",
      },
      {
        title: "በዋትስአፕ ማረጋገጫ",
        body: "ደንበኛው ሰዓቱን፣ አድራሻውንና ምን መያዝ እንዳለበት ይቀበላል፤ ከአንድ ቀን በፊት ማስታወሻ ይደርሰዋል። ማስታወሻው ራስ-ሰር ሲሆን የማይመጡ ሰዎች በእጅጉ ይቀንሳሉ።",
      },
      {
        title: "ፊት ጠረጴዛው አንድ ማያ ገጽ ብቻ",
        body: "የዛሬ ዝርዝር፣ ማን እንደሚመጣ፣ ማን ቅድሚያ እንደከፈለና ማን እንደሰረዘ። ሠራተኞች በአንድ ንክኪ ያስመዘግባሉ — ኮምፒውተር ከሌለ በስልክ።",
      },
    ],
    includes: [
      "እውነተኛ ክፍት ሰዓት የሚያሳይ የሕዝብ ማስያዣ ገጽ",
      "አገልግሎቶች፣ ሠራተኞች፣ ቆይታና የጊዜ ልዩነቶች",
      "ራስ-ሰር ማረጋገጫና ማስታወሻ መልእክቶች",
      "ቅድሚያ ክፍያ ወይም ሙሉ ቅድሚያ ክፍያ (አማራጭ)",
      "የሠራተኛ ቀን መርሃግብርና የምዝገባ ማያ ገጽ",
      "በየቀኑና በየሳምንቱ የሚወጡ ሪፖርቶች",
      "በአማርኛና በእንግሊዝኛ የደንበኛ ገጾች",
      "በፊት ጠረጴዛ ስልክ ላይ ይሠራል",
    ],
    sections: [
      {
        title: "የወረቀት ደብተር ዋጋ",
        body: "የወረቀት ደብተር ሁለት ሠራተኞች በአንድ ጊዜ እስኪጽፉ ድረስ ይሠራል። ከዚያ ቀጠሮዎች ይጋጫሉ፣ አንድ ሰው አስቀድሞ የሞላ ሰዓት ይነገረዋል፣ እና መላውን አዲስ አበባ የተሻገረው ደንበኛ ይቀጣል። የቦታ ማስያዣ ስርዓት ያው ደብተር በአንድ ቦታ ተይዞ ከየትኛውም ቦታ የሚነበብ ነው — ሌሊቱ ዘጠኝ ሰዓት ማንንም ሳያስተኛ ደንበኛውን ይመልስለታል።",
        bullets: [
          "ማስታወሻ ራስ-ሰር ስለሆነ የማይመጡ ሰዎች ይቀንሳሉ",
          "መልሱ አገናኝ ስለሆነ የስልክ ጥሪ ይቀንሳል",
          "ማን እንደያዘ፣ ማን እንደመጣና ማን እንደከፈለ መዝገብ ይኖራል",
        ],
      },
      {
        title: "በቀንዎ ላይ የተመሠረተ፣ በአብነት ላይ ያልተመሠረተ",
        body: "አንዳንድ ንግዶች የ30 ደቂቃ ክፍተት ይሸጣሉ፣ አንዳንዱ ሙሉ ቀን፣ ሌሎች ደግሞ ሰዓቱ ከመያዙ በፊት ቅድሚያ ክፍያ ይፈልጋሉ። በመጀመሪያ እውነተኛ ሂደትዎን እናርሳለን — ያለቀጠሮ የመጡ፣ መጠበቅ፣ መሰረዝ፣ ተደጋጋሚ ደንበኞች — ከዚያ የቀን መርሃግብሩን እንሠራለን። ቡድንዎ ለማረጋገጫ ዋትስአፕን የሚጠቀም ከሆነ፣ ስርዓቱ መልእክቱን ይልካል።",
        bullets: [
          "ብጁ ሕጎች፦ ቅድሚያ ክፍያ፣ የመሰረዝ ጊዜ፣ የጊዜ ልዩነት",
          "የሠራተኛ መለያዎች፤ እያንዳንዱ የራሱን ቀን ያያል",
          "የበዛባቸው ሰዓቶችና አገልግሎቶች የሚታዩበት ሪፖርት",
        ],
      },
    ],
    faqs: [
      {
        q: "ደንበኞች አፕ ሳይኖራቸው ማስያዝ ይችላሉ?",
        a: "አዎ። የማስያዣ ገጹ የተለመደ ድረ-ገጽ ነው — አገናኙን ይከፍታሉ፣ ሰዓት ይመርጣሉ፣ ማረጋገጫ ይቀበላሉ። ማውረድ፣ መለያ መክፈት ወይም አፕ ስቶር አያስፈልግም።",
      },
      {
        q: "ለሆቴል ወይም ለእንግዳ ማረፊያ ይሠራል?",
        a: "አዎ። ለክፍሎች የቀን ክልል፣ የክፍል ዓይነት፣ የሌሊት ዋጋና የክፍት ሁኔታ መርሃግብር እንጨምራለን፤ ለምግብ ቤቶች ደግሞ ከሠራተኛና አገልግሎት ይልቅ ጠረጴዛና ሰዓት።",
      },
      {
        q: "በስልክ የተደረጉ ቀጠሮዎችስ?",
        a: "ሠራተኞች በጥቂት ንክኪዎች በዚያው መርሃግብር ውስጥ ያስገቡዋቸዋል፤ የመስመር ላይ ገጹና ፊት ጠረጴዛው አይጋጩም።",
      },
    ],
    cta: {
      title: "የስልክ ጥሪ እና የማይመጡ ሰዎች እንዲቀንሱ ይፈልጋሉ?",
      body: "ዛሬ ማስያዣ እንዴት እንደሚሠራ ይንገሩን። ሂደቱን እናርሳለን፣ ፊት ጠረጴዛዎ የሚጠቀመውን ማያ ገጽ እናሳይዎታለን።",
    },
    art: 6,
    icon: "calendar",
    related: ["custom-software", "mobile-apps", "business-websites"],
  },

};

export const SERVICES: Record<Lang, Record<ServiceId, ServiceCopy>> = { en, am };

export function serviceCopy(id: ServiceId, lang: Lang): ServiceCopy {
  return SERVICES[lang][id];
}
