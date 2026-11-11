// Firstform submission endpoint.
//
// The browser never writes to `inquiries` or `reviews` directly: this function
// validates the payload, applies two rate limits and then inserts the row with
// the service role. Reviews always land as `pending`, so nothing appears on the
// public site until the owner approves it in /admin.

const url = Deno.env.get("SUPABASE_URL")!;
const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const dbHeaders = {
  apikey: serviceKey,
  Authorization: `Bearer ${serviceKey}`,
  "Content-Type": "application/json",
};

/** Hosts that may call this endpoint from a browser. */
const ALLOWED_HOSTS = [
  "firstform.et",
  "www.firstform.et",
  "firstform.pro.et",
  "www.firstform.pro.et",
  "ethioweb.pro.et",
  "www.ethioweb.pro.et",
];

function originAllowed(origin: string): boolean {
  try {
    const parsed = new URL(origin);
    if (parsed.protocol === "https:") {
      const host = parsed.hostname;
      return (
        ALLOWED_HOSTS.includes(host) ||
        host.endsWith(".vercel.app") ||
        host.endsWith(".e2b.app") ||
        host.endsWith(".netlify.app")
      );
    }
    if (parsed.protocol === "http:") return host_is_local(parsed.hostname);
  } catch {
    return false;
  }
  return false;
}

function host_is_local(host: string): boolean {
  return host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0";
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[+\d\s().-]+$/;

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const cors = {
    "Access-Control-Allow-Origin": origin && originAllowed(origin) ? origin : "https://firstform.pro.et",
    "Access-Control-Allow-Headers": "apikey, content-type, authorization, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };

  const reply = (status: number, data: unknown) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" },
    });

  if (origin && !originAllowed(origin)) return reply(403, { error: "Origin not allowed" });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
  if (req.method !== "POST") return reply(405, { error: "POST required" });
  if (!req.headers.get("content-type")?.includes("application/json")) return reply(415, { error: "JSON required" });

  try {
    // ---- read the body with a hard size cap -----------------------------
    const reader = req.body?.getReader();
    if (!reader) return reply(400, { error: "Body required" });
    let size = 0;
    const chunks: Uint8Array[] = [];
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 24000) {
        await reader.cancel();
        return reply(413, { error: "Too large" });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.length;
    }

    let data: Record<string, unknown>;
    try {
      data = JSON.parse(new TextDecoder().decode(bytes));
    } catch {
      return reply(400, { error: "Invalid JSON" });
    }
    if (!data || typeof data !== "object" || Array.isArray(data)) return reply(400, { error: "Invalid data" });

    // Honeypot: bots fill the hidden field, people never see it.
    if (data.website) return reply(200, { ok: true });

    const str = (key: string, max: number, required = false): string => {
      const value = data[key];
      if (value !== undefined && value !== null && typeof value !== "string") throw new Error("Invalid field");
      const text = String(value ?? "").trim();
      if (text.length > max) throw new Error("Invalid field");
      if (required && !text) throw new Error("Invalid field");
      return text;
    };

    const kind = str("kind", 12, true);
    const consent = data.consent === true || data.consent === "on" || data.consent === "true";
    if (!consent) return reply(400, { error: "Consent required" });

    const lang = str("lang", 2) === "am" ? "am" : "en";
    const name = str("name", 120, true);
    const business = str("business", 160, true);

    let table: string;
    let payload: Record<string, unknown>;

    if (kind === "inquiry") {
      const method = str("contact_method", 20, true);
      if (!["phone", "email", "whatsapp", "telegram"].includes(method)) throw new Error("Invalid contact method");

      let contact = str("contact_value", 200, true);
      if (method === "email") {
        if (!EMAIL_RE.test(contact)) throw new Error("Invalid email");
      } else {
        contact = contact.replace(/\s+/g, " ");
        const digits = contact.replace(/\D/g, "");
        if (!PHONE_RE.test(contact) || digits.length < 7 || digits.length > 15) throw new Error("Invalid phone");
      }

      const existingSite = str("existing_site", 20);
      if (!["", "none", "needs_update"].includes(existingSite)) throw new Error("Invalid website status");

      const offerCode = str("offer_code", 40);

      table = "inquiries";
      payload = {
        name,
        business,
        business_type: str("business_type", 120),
        existing_site: existingSite,
        contact_method: method,
        contact_value: contact,
        city: str("city", 160),
        message: [str("message", 4000), offerCode ? `Offer code: ${offerCode}` : ""].filter(Boolean).join("\n\n"),
        lang,
        status: "new",
        source: "form",
        user_agent: (req.headers.get("user-agent") ?? "").slice(0, 300),
      };
    } else if (kind === "review") {
      const rating = Number(data.rating);
      const body = str("body", 2000, true);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new Error("Invalid rating");
      if (body.length < 4) throw new Error("Review too short");

      table = "reviews";
      payload = {
        name,
        business,
        rating,
        body,
        lang,
        status: "pending",
      };
    } else {
      return reply(400, { error: "Unknown submission kind" });
    }

    // ---- rate limit: 5 per 15 min per network + a global ceiling ---------
    const forwarded = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${serviceKey}:${forwarded}`));
    const key = Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");

    for (const [bucket, limit] of [[`${key}:${kind}`, 5], [`global:${kind}`, 200]] as const) {
      const rateResponse = await fetch(`${url}/rest/v1/rpc/consume_submission_limit`, {
        method: "POST",
        headers: dbHeaders,
        body: JSON.stringify({ p_key: bucket, p_limit: limit }),
      });
      if (!rateResponse.ok) return reply(503, { error: "Please try again later" });
      if ((await rateResponse.json()) !== true) return reply(429, { error: "Please wait 15 minutes" });
    }

    const saved = await fetch(`${url}/rest/v1/${table}`, {
      method: "POST",
      headers: { ...dbHeaders, Prefer: "return=representation" },
      body: JSON.stringify(payload),
    });

    if (!saved.ok) {
      console.error("Submission storage failed", saved.status, await saved.text());
      return reply(503, { error: "Please try again later" });
    }

    const rows = await saved.json().catch(() => []);
    const id = Array.isArray(rows) ? rows[0]?.id ?? null : null;

    return reply(200, { ok: true, id });
  } catch (error) {
    // Never echo internals back to the browser.
    console.error("Submission rejected", error instanceof Error ? error.message : "Error");
    return reply(400, { error: "Check your details and try again" });
  }
});
