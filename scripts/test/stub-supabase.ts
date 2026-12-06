/* A tiny in-memory stand-in for @supabase/supabase-js, used by the render test.
 * It implements only the query shapes the app actually builds. */

type Row = Record<string, unknown>;

export const TABLES: Record<string, Row[]> = {
  site_docs: [
    {
      lang: "en",
      doc: {
        hero: { title1: "Selam Furniture.", title2: "Online.", badge: "Edited in the dashboard" },
        pricing: { title: "Edited pricing headline" },
        reviews: { title: "Words from our clients." },
        // Inner pages are part of the same document, so they are editable too.
        pages: {
          pricing: { title: "Edited pricing page title" },
          "services/cms": { intro: "Edited service intro in the dashboard" },
        },
      },
    },
    { lang: "am", doc: { hero: { title1: "ሰላም ፈርኒቸር።" } } },
  ],
  site_config: [
    {
      id: 1,
      config: {
        contact: { phoneDisplay: "0911 000 111", phoneIntl: "+251911000111", whatsapp: "https://wa.me/251911000111", telegram: "https://t.me/testhandle", telegramHandle: "@testhandle" },
        sections: { compare: false },
      },
    },
  ],
  site_images: [
    { key: "hero", url: "/hero-devices.png", alt_en: "Hero alt", alt_am: "Hero alt am" },
    { key: "logo", url: "", alt_en: "Firstform logo", alt_am: "አርማ" },
    // A hero photo the owner uploaded for one page: it must win over the drawing.
    { key: "page-cms", url: "/uploads/cms-hero.webp", alt_en: "Inside the dashboard", alt_am: "ዳሽቦርዱ" },
  ],
  projects: [
    {
      id: "selam",
      name_en: "Selam Furniture",
      name_am: "ሰላም ፈርኒቸር",
      category_en: "Furniture showroom",
      category_am: "የፈርኒቸር ሾውሩም",
      description_en: "A storefront that turns browsers into walk-ins.",
      description_am: "ጎብኚዎችን ወደ ሱቅ የሚቀይር ድረ-ገጽ።",
      tags_en: ["Catalog"],
      tags_am: ["ካታሎግ"],
      url: "https://example.com",
      image_url: "",
      accent: "from-amber-100 via-orange-50 to-white",
      featured: true,
      visible: true,
      sort_order: 0,
    },
    {
      id: "hidden-one",
      name_en: "Hidden Project",
      name_am: "የተደበቀ",
      category_en: "Draft",
      category_am: "ረቂቅ",
      description_en: "Should not appear",
      description_am: "መታየት የለበትም",
      tags_en: [],
      tags_am: [],
      url: "",
      image_url: "",
      accent: "",
      featured: false,
      visible: false,
      sort_order: 1,
    },
  ],
  packages: [
    {
      id: "launch",
      name_en: "Launch",
      name_am: "ላውንች",
      amount: 60000,
      price_en: "60k",
      price_am: "60k",
      currency_en: "ETB",
      currency_am: "ብር",
      description_en: "Get online fast.",
      description_am: "በፍጥነት ኦንላይን።",
      cta_en: "Start",
      cta_am: "ጀምር",
      features_en: ["One page", "Free prototype"],
      features_am: ["አንድ ገጽ", "ነጻ ናሙና"],
      featured: true,
      visible: true,
      sort_order: 0,
    },
    {
      id: "custom-project",
      name_en: "Custom Project",
      name_am: "ብጁ",
      amount: 0,
      price_en: "Let's talk",
      price_am: "እንነጋገር",
      currency_en: "",
      currency_am: "",
      description_en: "Bigger builds.",
      description_am: "ትልቅ ፕሮጀክቶች።",
      cta_en: "Talk to us",
      cta_am: "ያነጋግሩን",
      features_en: ["Shops"],
      features_am: ["ሱቆች"],
      featured: false,
      visible: true,
      sort_order: 1,
    },
  ],
  faqs: [
    {
      id: "00000000-0000-4000-8000-000000000001",
      question_en: "Is the prototype free?",
      question_am: "ናሙናው ነጻ ነው?",
      answer_en: "Yes, completely.",
      answer_am: "አዎ፣ ሙሉ በሙሉ።",
      visible: true,
      sort_order: 0,
    },
    {
      id: "00000000-0000-4000-8000-000000000002",
      question_en: "Hidden question",
      question_am: "የተደበቀ ጥያቄ",
      answer_en: "nope",
      answer_am: "አይ",
      visible: false,
      sort_order: 1,
    },
  ],
  reviews: [
    {
      id: "00000000-0000-4000-8000-00000000aaaa",
      name: "Abebe",
      business: "Abebe Motors",
      rating: 5,
      body: "They delivered in three days and the site looks great.",
      lang: "en",
      status: "approved",
      admin_note: "",
      approved_at: "2026-11-10T10:00:00.000Z",
      created_at: "2026-11-09T10:00:00.000Z",
    },
    {
      id: "00000000-0000-4000-8000-00000000bbbb",
      name: "Pending Person",
      business: "",
      rating: 4,
      body: "This review is waiting for approval.",
      lang: "en",
      status: "pending",
      admin_note: "",
      approved_at: null,
      created_at: "2026-11-11T10:00:00.000Z",
    },
  ],
  inquiries: [
    {
      id: "00000000-0000-4000-8000-00000000cccc",
      name: "Hanna",
      business: "Hanna Bakery",
      business_type: "Cafe",
      existing_site: "none",
      contact_method: "phone",
      contact_value: "0953 850 002",
      package_slug: null,
      city: "Addis Ababa",
      message: "I need a website for my bakery.",
      lang: "en",
      status: "new",
      admin_note: "",
      source: "form",
      user_agent: null,
      created_at: "2026-11-11T08:00:00.000Z",
    },
  ],
  cms_drafts: [
    {
      id: "copy:en",
      entity: "copy",
      record_key: "en",
      payload: { hero: { title1: "Staged headline, not live.", title2: "Online." } },
      updated_at: "2026-11-11T09:00:00.000Z",
    },
  ],
  admins: [{ user_id: "00000000-0000-4000-8000-00000000dddd", email: "owner@firstform.et" }],
};

const ADMIN_USER = {
  id: "00000000-0000-4000-8000-00000000dddd",
  email: "owner@firstform.et",
  app_metadata: {},
  user_metadata: {},
  aud: "authenticated",
  created_at: "2026-01-01T00:00:00.000Z",
};

class Query {
  private table: string;
  private filters: Array<[string, unknown]> = [];
  private headOnly = false;
  private countMode = false;
  private deleting = false;
  private patch: Row | null = null;

  constructor(table: string) {
    this.table = table;
  }

  select(_columns?: string, options?: { count?: string; head?: boolean }) {
    this.headOnly = Boolean(options?.head);
    this.countMode = Boolean(options?.count);
    return this;
  }
  eq(column: string, value: unknown) {
    this.filters.push([column, value]);
    return this;
  }
  order() {
    return this;
  }
  limit() {
    return this;
  }
  maybeSingle() {
    return this.run(true);
  }
  single() {
    return this.run(true);
  }
  insert(row: Row | Row[]) {
    const rows = Array.isArray(row) ? row : [row];
    TABLES[this.table] = [...(TABLES[this.table] ?? []), ...rows];
    return Promise.resolve({ data: rows, error: null });
  }
  upsert(row: Row | Row[]) {
    const rows = Array.isArray(row) ? row : [row];
    for (const item of rows) {
      const key = this.table === "site_images" ? "key" : this.table === "site_config" ? "id" : "id";
      const existing = TABLES[this.table] ?? [];
      const index = existing.findIndex((candidate) => candidate[key] === item[key]);
      if (index >= 0) existing[index] = { ...existing[index], ...item };
      else existing.push(item);
      TABLES[this.table] = existing;
    }
    return Promise.resolve({ data: rows, error: null });
  }
  update(patch: Row) {
    this.patch = patch;
    return this;
  }
  /** PostgREST builds lazily: `.delete().eq(...)` is one chain, so wait for it. */
  delete() {
    this.deleting = true;
    return this;
  }

  private async run(single: boolean) {
    const rows = (TABLES[this.table] ?? []).filter((row) =>
      this.filters.every(([column, value]) => row[column] === value),
    );
    if (this.deleting) {
      TABLES[this.table] = (TABLES[this.table] ?? []).filter((row) => !rows.includes(row));
      return { data: null, error: null, count: null };
    }
    if (this.patch) {
      for (const row of rows) Object.assign(row, this.patch);
      // PostgREST returns the affected rows when `.select()` is chained; the
      // dashboard relies on that to notice a write that matched nothing.
      return { data: this.headOnly ? null : rows, error: null, count: rows.length };
    }
    if (this.headOnly) return { data: null, error: null, count: rows.length };
    return { data: single ? rows[0] ?? null : rows, error: null, count: this.countMode ? rows.length : null };
  }

  then(resolve: (value: unknown) => unknown, reject?: (reason: unknown) => unknown) {
    return this.run(false).then(resolve, reject);
  }
}

export const supabaseConfigured = true;
export const supabaseUrl = "https://stub.supabase.co";
export const functionsUrl = (slug: string) => `https://stub.supabase.co/functions/v1/${slug}`;

export const supabase = {
  from: (table: string) => new Query(table),
  auth: {
    getUser: async () => ({ data: { user: ADMIN_USER }, error: null }),
    getSession: async () => ({ data: { session: { user: ADMIN_USER } }, error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => undefined } } }),
    signInWithPassword: async () => ({ data: { user: ADMIN_USER }, error: null }),
    signOut: async () => ({ error: null }),
  },
  storage: {
    from: () => ({
      upload: async () => ({ data: { path: "x.png" }, error: null }),
      getPublicUrl: (path: string) => ({ data: { publicUrl: `https://stub.supabase.co/storage/v1/object/public/site-images/${path}` } }),
      list: async () => ({ data: [], error: null }),
    }),
  },
};
