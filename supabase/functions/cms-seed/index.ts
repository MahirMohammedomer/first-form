const token = Deno.env.get("CMS_SEED_TOKEN");
const seedUrl = Deno.env.get("CMS_SEED_URL");
const supabaseUrl = Deno.env.get("SUPABASE_URL");
const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");

Deno.serve(async (req) => {
  const url = new URL(req.url);
  const reply = (status: number, data: unknown) =>
    new Response(JSON.stringify(data), {
      status,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });

  if (!token || !seedUrl || !supabaseUrl || !serviceKey) {
    return reply(500, { error: "Seed configuration missing" });
  }
  if (req.method !== "GET") return reply(405, { error: "GET required" });
  if (url.searchParams.get("token") !== token) return reply(401, { error: "Unauthorized" });

  try {
    const source = await fetch(seedUrl, { headers: { Accept: "application/json" } });
    if (!source.ok) return reply(502, { error: `Seed file returned ${source.status}` });
    const seed = await source.json();
    if (
      !seed || typeof seed !== "object" ||
      !Array.isArray(seed.content) || !Array.isArray(seed.projects) ||
      !Array.isArray(seed.packages) || !Array.isArray(seed.faqs) ||
      !seed.settings || typeof seed.settings !== "object"
    ) {
      return reply(400, { error: "Invalid seed payload" });
    }

    const baseHeaders = {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    };
    const rest = async (path: string, init: RequestInit = {}) => {
      const response = await fetch(`${supabaseUrl}/rest/v1/${path}`, {
        ...init,
        headers: { ...baseHeaders, ...(init.headers || {}) },
      });
      if (!response.ok) {
        throw new Error(`${path} returned ${response.status}: ${await response.text()}`);
      }
      return response;
    };
    const clear = (path: string) => rest(path, { method: "DELETE" });
    const upsert = (table: string, rows: unknown[]) =>
      rest(table, {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
        body: JSON.stringify(rows),
      });

    const uuid = "00000000-0000-0000-0000-000000000000";
    for (const path of [
      "site_content?key=neq.__none__",
      "projects?id=neq.__none__",
      "packages?id=neq.__none__",
      "faqs?id=neq.__none__",
      `reviews?id=neq.${uuid}`,
      `inquiries?id=neq.${uuid}`,
      `feedback?id=neq.${uuid}`,
      "submission_limits?bucket_key=neq.__none__",
      `admin_audit_log?id=neq.${uuid}`,
    ]) await clear(path);

    await upsert("site_content", seed.content);
    await upsert("projects", seed.projects);
    await upsert("packages", seed.packages);
    await upsert("faqs", seed.faqs);
    await rest("site_settings?id=eq.1", {
      method: "PATCH",
      body: JSON.stringify(seed.settings),
    });

    return reply(200, {
      ok: true,
      content: seed.content.length,
      projects: seed.projects.length,
      packages: seed.packages.length,
      faqs: seed.faqs.length,
    });
  } catch (error) {
    console.error("CMS seed failed", error);
    return reply(500, { error: error instanceof Error ? error.message : "Seed failed" });
  }
});
