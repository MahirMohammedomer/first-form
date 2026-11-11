/**
 * Runs the real `studio-submit` source under Node with a stubbed Deno runtime
 * and a stubbed fetch, then asserts the behaviour we depend on:
 * validation, payload shape, CORS, honeypot, rate limiting and sizes.
 *
 *   node scripts/test/edge.test.mjs
 */
import { build } from "esbuild";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const dir = await mkdtemp(join(tmpdir(), "ff-edge-"));
const bundle = join(dir, "function.mjs");

await build({
  entryPoints: [resolve(root, "supabase/functions/studio-submit/index.ts")],
  bundle: true,
  format: "esm",
  platform: "neutral",
  outfile: bundle,
  logLevel: "warning",
});

let handler = null;
let calls = [];

globalThis.Deno = {
  env: {
    get: (key) =>
      ({
        SUPABASE_URL: "https://stub.supabase.co",
        SUPABASE_SERVICE_ROLE_KEY: "test-service-key",
      })[key],
  },
  serve: (fn) => {
    handler = fn;
  },
};

async function stubFetch(url, init) {
  calls.push({ url: String(url), body: init?.body ? JSON.parse(init.body) : null, method: init?.method });

  if (String(url).includes("consume_submission_limit")) {
    return new Response(JSON.stringify(rateAllows), { status: 200 });
  }
  if (String(url).includes("/rest/v1/inquiries") || String(url).includes("/rest/v1/reviews")) {
    return new Response(JSON.stringify([{ id: "11111111-1111-4111-8111-111111111111" }]), { status: 201 });
  }
  return new Response("{}", { status: 200 });
}

let rateAllows = true;
globalThis.fetch = stubFetch;

await import(`file://${bundle}?t=${Date.now()}`);
if (typeof handler !== "function") {
  console.error("FAIL: the function did not register a handler with Deno.serve");
  process.exit(1);
}

const results = [];
function check(name, condition, detail = "") {
  results.push({ name, pass: Boolean(condition), detail });
  if (!condition) console.error(`  ✗ ${name}${detail ? ` — ${detail}` : ""}`);
}

async function call(body, { origin = "http://localhost:5173", method = "POST", raw = null, headers = {} } = {}) {
  calls = [];
  rateAllows = true;
  const request = new Request("https://stub.supabase.co/functions/v1/studio-submit", {
    method,
    headers: { "content-type": "application/json", ...(origin ? { origin } : {}), ...headers },
    body: method === "GET" ? undefined : raw ?? JSON.stringify(body),
  });
  const response = await handler(request);
  let json = null;
  try {
    json = await response.clone().json();
  } catch {
    json = null;
  }
  return { status: response.status, json, headers: response.headers, calls };
}

const inquiry = {
  kind: "inquiry",
  name: "Mahir",
  business: "Selam Furniture",
  business_type: "Furniture / Showroom",
  existing_site: "",
  contact_method: "phone",
  contact_value: "0953 850 002",
  city: "Addis Ababa",
  message: "Need a site for my shop",
  lang: "am",
  offer_code: "EID20",
  consent: true,
};

// 1) a normal phone submission is accepted and stored correctly
{
  const res = await call(inquiry);
  const insert = res.calls.find((c) => c.url.includes("/rest/v1/inquiries"));
  check("phone inquiry accepted", res.status === 200 && res.json?.ok === true, `status ${res.status}`);
  check("phone inquiry writes to inquiries", Boolean(insert), "no insert call");
  check("phone kept verbatim", insert?.body?.contact_value === "0953 850 002", JSON.stringify(insert?.body?.contact_value));
  check("language stored", insert?.body?.lang === "am", insert?.body?.lang);
  check("status defaults to new", insert?.body?.status === "new", insert?.body?.status);
  check("offer code appended to message", String(insert?.body?.message).includes("EID20"), insert?.body?.message);
  check("display name stored in name", insert?.body?.name === "Mahir");
  check("business stored", insert?.body?.business === "Selam Furniture");
}

// 2) international phone numbers with spaces and symbols
{
  const res = await call({ ...inquiry, contact_value: "+251 95 385 0002" });
  check("+251 spaced phone accepted", res.status === 200, `status ${res.status}`);
}

// 3) email submissions
{
  const res = await call({ ...inquiry, contact_value: "sara@gmail.com", contact_method: "email" });
  check("email inquiry accepted", res.status === 200, `status ${res.status}`);
}

// 4) invalid contact details are rejected
{
  const badPhone = await call({ ...inquiry, contact_value: "hello" });
  check("gibberish phone rejected", badPhone.status === 400, `status ${badPhone.status}`);
  const badEmail = await call({ ...inquiry, contact_value: "sara@", contact_method: "email" });
  check("invalid email rejected", badEmail.status === 400, `status ${badEmail.status}`);
}

// 5) consent is required
{
  const res = await call({ ...inquiry, consent: false });
  check("missing consent rejected", res.status === 400, `status ${res.status}`);
}

// 6) reviews land as pending
{
  const res = await call({ kind: "review", name: "Sara", business: "Sara Salon", rating: 5, body: "Great work, fast and clear.", lang: "en", consent: true }, { origin: "https://firstform.et" });
  const insert = res.calls.find((c) => c.url.includes("/rest/v1/reviews"));
  check("review accepted", res.status === 200, `status ${res.status}`);
  check("review is pending", insert?.body?.status === "pending", insert?.body?.status);
  check("review rating stored", insert?.body?.rating === 5, String(insert?.body?.rating));
}

// 7) review validation
{
  const tooHigh = await call({ kind: "review", name: "Sara", rating: 6, body: "Nice work here", consent: true });
  check("rating above 5 rejected", tooHigh.status === 400, `status ${tooHigh.status}`);
  const short = await call({ kind: "review", name: "Sara", rating: 4, body: "ok", consent: true });
  check("too-short review rejected", short.status === 400, `status ${short.status}`);
  const noRating = await call({ kind: "review", name: "Sara", body: "Nice work here", consent: true });
  check("missing rating rejected", noRating.status === 400, `status ${noRating.status}`);
}

// 8) unknown kinds
{
  const res = await call({ kind: "spam", name: "x", business: "y", consent: true });
  check("unknown kind rejected", res.status === 400, `status ${res.status}`);
}

// 9) honeypot short-circuits without touching the database
{
  const res = await call({ ...inquiry, website: "http://spam.example" });
  check("honeypot returns ok", res.status === 200, `status ${res.status}`);
  check("honeypot writes nothing", res.calls.length === 0, `${res.calls.length} calls`);
}

// 10) origin allow-list
{
  const allowed = await call(inquiry, { origin: "https://firstform.et" });
  check("firstform.et allowed", allowed.status === 200, `status ${allowed.status}`);
  const preview = await call(inquiry, { origin: "https://5173-abc123.e2b.app" });
  check("e2b preview allowed", preview.status === 200, `status ${preview.status}`);
  const vercel = await call(inquiry, { origin: "https://firstform.vercel.app" });
  check("vercel preview allowed", vercel.status === 200, `status ${vercel.status}`);
  const evil = await call(inquiry, { origin: "https://evil.example.com" });
  check("foreign origin blocked", evil.status === 403, `status ${evil.status}`);
  const cors = evil.headers.get("access-control-allow-origin");
  check("blocked origin gets no CORS grant", cors === "https://firstform.pro.et", String(cors));
  const allowedCors = allowed.headers.get("access-control-allow-origin");
  check("allowed origin echoed in CORS", allowedCors === "https://firstform.et", String(allowedCors));
}

// 11) protocol + method handling
{
  const opts = await call(null, { method: "OPTIONS" });
  check("OPTIONS preflight 204", opts.status === 204, `status ${opts.status}`);
  const get = await call(null, { method: "GET" });
  check("GET rejected", get.status === 405, `status ${get.status}`);
  const text = await call(inquiry, { headers: { "content-type": "text/plain" } });
  check("non-JSON rejected", text.status === 415, `status ${text.status}`);
}

// 12) body guards
{
  const huge = await call(null, { raw: JSON.stringify({ ...inquiry, message: "x".repeat(30000) }) });
  check("oversized body rejected", huge.status === 413, `status ${huge.status}`);
  const broken = await call(null, { raw: "{not json" });
  check("broken JSON rejected", broken.status === 400, `status ${broken.status}`);
  const missing = await call({ ...inquiry, name: "  " });
  check("blank name rejected", missing.status === 400, `status ${missing.status}`);
}

// 13) rate limit
{
  calls = [];
  rateAllows = false;
  const res = await handler(
    new Request("https://stub.supabase.co/functions/v1/studio-submit", {
      method: "POST",
      headers: { "content-type": "application/json", origin: "https://firstform.et" },
      body: JSON.stringify(inquiry),
    }),
  );
  check("rate limit honoured", res.status === 429, `status ${res.status}`);
}

// 14) no internals leak in error messages
{
  const res = await call({ ...inquiry, contact_value: "123" });
  check("error text is generic", res.json?.error === "Check your details and try again", JSON.stringify(res.json));
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
if (failed.length) {
  console.error(`\n${failed.length} FAILED:`);
  for (const f of failed) console.error(` - ${f.name}${f.detail ? ` (${f.detail})` : ""}`);
  process.exit(1);
}
console.log("edge function behaves correctly.");
