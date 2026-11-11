import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCMS } from "../context/CMSContext";
import { supabase } from "../lib/supabase";
import { navigate } from "../lib/router";

type Tab = "inbox" | "content" | "projects" | "packages" | "faqs";

const TABS: { id: Tab; label: string }[] = [
  { id: "inbox", label: "Inbox" },
  { id: "content", label: "Site copy" },
  { id: "projects", label: "Projects" },
  { id: "packages", label: "Packages" },
  { id: "faqs", label: "FAQs" },
];

interface InquiryRow {
  id: string;
  name: string;
  business: string;
  business_type: string;
  existing_site: string;
  contact_method: string;
  contact_value: string;
  city: string;
  package_slug: string | null;
  message: string;
  status: string;
  created_at: string;
}

interface ContentRow {
  key: string;
  lang: string;
  value: string;
  group_label: string;
  field_type: string;
  sort_order: number;
}

interface ProjectRow {
  id: string;
  title: string;
  category_en: string;
  category_am: string;
  description_en: string;
  description_am: string;
  url: string;
  palette: string;
  visible: boolean;
  sort_order: number;
}

interface PackageRow {
  id: string;
  slug: string;
  name_en: string;
  name_am: string;
  price_etb: number | null;
  visible: boolean;
  sort_order: number;
}

interface FAQRow {
  id: string;
  question_en: string;
  question_am: string;
  answer_en: string;
  answer_am: string;
  visible: boolean;
  sort_order: number;
}

const inputCls =
  "w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-sm text-ink-900 focus:border-ink-950 focus:ring-2 focus:ring-ink-950/10 focus:outline-none";

const INQUIRY_STATUSES = ["new", "contacted", "won", "lost"];

function Status({ value }: { value: { ok: boolean; msg: string } | null }) {
  if (!value) return null;
  return (
    <p
      className={`mb-4 rounded-lg border p-3 text-sm ${
        value.ok
          ? "border-green-100 bg-green-50 text-green-700"
          : "border-red-100 bg-red-50 text-red-700"
      }`}
    >
      {value.msg}
    </p>
  );
}

export function AdminDashboard() {
  const { user, loading, signOut } = useAuth();
  const { refresh } = useCMS();

  const [tab, setTab] = useState<Tab>("inbox");
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [content, setContent] = useState<ContentRow[]>([]);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [packages, setPackages] = useState<PackageRow[]>([]);
  const [faqs, setFaqs] = useState<FAQRow[]>([]);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [langFilter, setLangFilter] = useState<"en" | "am">("en");
  const [search, setSearch] = useState("");

  const loadAll = useCallback(async () => {
    setBusy(true);
    try {
      const [iRes, cRes, pRes, pkRes, fRes] = await Promise.all([
        supabase.from("inquiries").select("*").order("created_at", { ascending: false }).limit(300),
        supabase.from("site_content").select("*").order("group_label").order("sort_order"),
        supabase.from("projects").select("*").order("sort_order"),
        supabase.from("packages").select("*").order("sort_order"),
        supabase.from("faqs").select("*").order("sort_order"),
      ]);
      setInquiries((iRes.data as InquiryRow[]) || []);
      setContent((cRes.data as ContentRow[]) || []);
      setProjects((pRes.data as ProjectRow[]) || []);
      setPackages((pkRes.data as PackageRow[]) || []);
      setFaqs((fRes.data as FAQRow[]) || []);
      const err = iRes.error || cRes.error || pRes.error || pkRes.error || fRes.error;
      if (err) setStatus({ ok: false, msg: err.message });
    } finally {
      setBusy(false);
    }
  }, []);

  // Wait for the restored session: an anonymous read would be filtered by RLS.
  useEffect(() => {
    if (user) void loadAll();
  }, [user, loadAll]);

  // Runs after every hook — never leave a conditional early return above them.
  useEffect(() => {
    if (!loading && !user) navigate("/admin/login");
  }, [loading, user]);

  /** Persist one field, then refresh so the public site picks it up. */
  const save = useCallback(
    async (
      table: "site_content" | "projects" | "packages" | "faqs" | "inquiries",
      match: Record<string, string>,
      patch: Record<string, unknown>,
      successMsg = "Saved",
    ) => {
      let query = supabase.from(table).update(patch);
      for (const [k, v] of Object.entries(match)) query = query.eq(k, v);
      const { error } = await query;
      setStatus(error ? { ok: false, msg: error.message } : { ok: true, msg: successMsg });
      if (!error) {
        await loadAll();
        await refresh();
      }
      return !error;
    },
    [loadAll, refresh],
  );

  const groups = useMemo(() => {
    const rows = content.filter((r) => r.lang === langFilter);
    const q = search.trim().toLowerCase();
    const filtered = q
      ? rows.filter(
          (r) => r.key.toLowerCase().includes(q) || r.value.toLowerCase().includes(q),
        )
      : rows;
    const map = new Map<string, ContentRow[]>();
    for (const row of filtered) {
      const g = row.group_label || "other";
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push(row);
    }
    return [...map.entries()];
  }, [content, langFilter, search]);

  const newInquiries = inquiries.filter((i) => i.status === "new").length;

  if (loading) return null;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-ink-50/50">
      <nav className="sticky top-0 z-20 border-b border-ink-900/10 bg-white">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="grid h-8 w-8 place-items-center rounded-full bg-accent-500 text-white">
              <span className="text-[18px]">F</span>
            </div>
            <span className="text-[16px] font-semibold text-ink-950">Firstform Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="/" className="text-sm font-medium text-accent-600 hover:text-accent-700">
              View site
            </a>
            <span className="hidden text-sm text-ink-500 sm:block">{user.email}</span>
            <button
              type="button"
              onClick={() => signOut()}
              className="rounded-full border border-ink-200 px-4 py-2 text-sm font-medium text-ink-700 hover:border-ink-400"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <div className="container-x px-4 py-8">
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => {
                setTab(t.id);
                setStatus(null);
              }}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                tab === t.id
                  ? "bg-ink-950 text-white"
                  : "border border-ink-200 bg-white text-ink-700 hover:border-ink-400"
              }`}
            >
              {t.label}
              {t.id === "inbox" && newInquiries > 0 && (
                <span className="ml-2 rounded-full bg-accent-500 px-1.5 py-0.5 text-[11px] font-bold text-white">
                  {newInquiries}
                </span>
              )}
            </button>
          ))}
          <button
            type="button"
            onClick={() => loadAll()}
            disabled={busy}
            className="ml-auto rounded-full border border-ink-200 bg-white px-4 py-2 text-sm font-medium text-ink-700 hover:border-ink-400 disabled:opacity-60"
          >
            {busy ? "Refreshing…" : "Refresh"}
          </button>
        </div>

        <Status value={status} />

        {tab === "inbox" && (
          <div className="space-y-3">
            {inquiries.length === 0 && (
              <p className="rounded-2xl border border-ink-900/10 bg-white p-8 text-center text-sm text-ink-500">
                No enquiries yet. Submissions from the site land here.
              </p>
            )}
            {inquiries.map((row) => (
              <article key={row.id} className="rounded-2xl border border-ink-900/10 bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[16px] font-semibold text-ink-950">
                      {row.business}
                      <span className="ml-2 text-sm font-normal text-ink-500">· {row.name}</span>
                    </h3>
                    <p className="mt-1 text-sm text-ink-500">
                      {[row.business_type, row.city, row.existing_site && `site: ${row.existing_site}`]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={row.status}
                      onChange={(e) => save("inquiries", { id: row.id }, { status: e.target.value }, "Enquiry updated")}
                      className="rounded-xl border border-ink-200 bg-white px-3 py-1.5 text-sm"
                    >
                      {INQUIRY_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <p className="mt-3 whitespace-pre-wrap rounded-xl bg-ink-50 p-3 text-sm text-ink-700">
                  {row.message || "—"}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
                  <a
                    href={
                      row.contact_method === "email"
                        ? `mailto:${row.contact_value}`
                        : `tel:${row.contact_value}`
                    }
                    className="font-medium text-accent-600 hover:text-accent-700"
                  >
                    {row.contact_value}
                  </a>
                  <span className="text-ink-400">{row.contact_method}</span>
                  <span className="ml-auto text-xs text-ink-400">
                    {new Date(row.created_at).toLocaleString()}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "content" && (
          <>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <div className="flex rounded-full border border-ink-200 bg-white p-1">
                {(["en", "am"] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLangFilter(l)}
                    className={`rounded-full px-3 py-1 text-sm font-medium ${
                      langFilter === l ? "bg-ink-950 text-white" : "text-ink-600"
                    }`}
                  >
                    {l === "en" ? "English" : "አማርኛ"}
                  </button>
                ))}
              </div>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search keys or text…"
                className={`${inputCls} max-w-xs`}
              />
              <span className="text-xs text-ink-400">
                {content.filter((r) => r.lang === langFilter).length} strings
              </span>
            </div>

            <div className="space-y-4">
              {groups.map(([group, rows]) => (
                <details
                  key={group}
                  open={group === "hero" || group === "pricing"}
                  className="overflow-hidden rounded-2xl border border-ink-900/10 bg-white"
                >
                  <summary className="cursor-pointer select-none px-5 py-3 text-sm font-semibold text-ink-950">
                    {group}
                    <span className="ml-2 text-xs font-normal text-ink-400">{rows.length}</span>
                  </summary>
                  <div className="space-y-3 border-t border-ink-900/10 p-5">
                    {rows.map((row) => (
                      <ContentField
                        key={`${row.key}-${row.lang}`}
                        row={row}
                        onSave={(value) =>
                          save("site_content", { key: row.key, lang: row.lang }, { value }, "Copy updated")
                        }
                      />
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </>
        )}

        {tab === "projects" && (
          <div className="overflow-x-auto rounded-2xl border border-ink-900/10 bg-white">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-ink-900/15 text-sm text-ink-500">
                  <th className="px-4 py-3">Title</th>
                  <th className="px-4 py-3">Live URL</th>
                  <th className="px-4 py-3">Category (EN)</th>
                  <th className="px-4 py-3">Sort</th>
                  <th className="px-4 py-3">Visible</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((row) => (
                  <tr key={row.id} className="border-b border-ink-900/8 align-top last:border-0">
                    <td className="px-4 py-3">
                      <EditableCell
                        value={row.title}
                        onSave={(v) => save("projects", { id: row.id }, { title: v })}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <EditableCell
                        value={row.url}
                        onSave={(v) => save("projects", { id: row.id }, { url: v })}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <EditableCell
                        value={row.category_en}
                        onSave={(v) => save("projects", { id: row.id }, { category_en: v })}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <EditableCell
                        value={String(row.sort_order)}
                        onSave={(v) =>
                          save("projects", { id: row.id }, { sort_order: Number(v) || 0 })
                        }
                      />
                    </td>
                    <td className="px-4 py-3">
                      <Toggle
                        checked={row.visible}
                        onChange={(next) => save("projects", { id: row.id }, { visible: next })}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "packages" && (
          <div className="overflow-x-auto rounded-2xl border border-ink-900/10 bg-white">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-ink-900/15 text-sm text-ink-500">
                  <th className="px-4 py-3">Slug</th>
                  <th className="px-4 py-3">Name (EN)</th>
                  <th className="px-4 py-3">Name (AM)</th>
                  <th className="px-4 py-3">Price (ETB)</th>
                  <th className="px-4 py-3">Sort</th>
                  <th className="px-4 py-3">Visible</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((row) => (
                  <tr key={row.id} className="border-b border-ink-900/8 align-top last:border-0">
                    <td className="px-4 py-3 text-sm font-mono text-ink-700">{row.slug}</td>
                    <td className="px-4 py-3">
                      <EditableCell
                        value={row.name_en}
                        onSave={(v) => save("packages", { id: row.id }, { name_en: v })}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <EditableCell
                        value={row.name_am}
                        onSave={(v) => save("packages", { id: row.id }, { name_am: v })}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <EditableCell
                        value={row.price_etb === null ? "" : String(row.price_etb)}
                        onSave={(v) =>
                          save("packages", { id: row.id }, {
                            price_etb: v.trim() === "" ? null : Number(v) || 0,
                          })
                        }
                      />
                    </td>
                    <td className="px-4 py-3">
                      <EditableCell
                        value={String(row.sort_order)}
                        onSave={(v) =>
                          save("packages", { id: row.id }, { sort_order: Number(v) || 0 })
                        }
                      />
                    </td>
                    <td className="px-4 py-3">
                      <Toggle
                        checked={row.visible}
                        onChange={(next) => save("packages", { id: row.id }, { visible: next })}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {tab === "faqs" && (
          <div className="space-y-3">
            {faqs.map((row) => (
              <div key={row.id} className="rounded-2xl border border-ink-900/10 bg-white p-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-mono text-ink-400">{row.id}</span>
                  <label className="flex items-center gap-2 text-sm text-ink-600">
                    Visible
                    <Toggle
                      checked={row.visible}
                      onChange={(next) => save("faqs", { id: row.id }, { visible: next })}
                    />
                  </label>
                </div>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  <TextAreaField
                    label="Question (EN)"
                    value={row.question_en}
                    onSave={(v) => save("faqs", { id: row.id }, { question_en: v })}
                  />
                  <TextAreaField
                    label="Question (AM)"
                    value={row.question_am}
                    onSave={(v) => save("faqs", { id: row.id }, { question_am: v })}
                  />
                  <TextAreaField
                    label="Answer (EN)"
                    value={row.answer_en}
                    onSave={(v) => save("faqs", { id: row.id }, { answer_en: v })}
                  />
                  <TextAreaField
                    label="Answer (AM)"
                    value={row.answer_am}
                    onSave={(v) => save("faqs", { id: row.id }, { answer_am: v })}
                  />
                </div>
              </div>
            ))}
            {faqs.length === 0 && (
              <p className="rounded-2xl border border-ink-900/10 bg-white p-8 text-center text-sm text-ink-500">
                No FAQ rows found.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/** A single site_content row: plain text input, or JSON textarea that validates. */
function ContentField({ row, onSave }: { row: ContentRow; onSave: (v: string) => Promise<boolean> }) {
  const [value, setValue] = useState(row.value);
  const [error, setError] = useState<string | null>(null);
  const isJson = row.field_type === "json";

  useEffect(() => setValue(row.value), [row.value]);

  async function commit() {
    if (value === row.value) return;
    if (isJson) {
      try {
        JSON.parse(value);
      } catch {
        setError("Invalid JSON — not saved");
        return;
      }
    }
    setError(null);
    await onSave(value);
  }

  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <label className="text-xs font-mono text-ink-500">{row.key}</label>
        {isJson && <span className="text-[10px] uppercase tracking-wide text-ink-400">json</span>}
      </div>
      {isJson ? (
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={commit}
          rows={3}
          className={`${inputCls} font-mono text-xs`}
          spellCheck={false}
        />
      ) : (
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.currentTarget.blur();
          }}
          className={inputCls}
        />
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function EditableCell({ value, onSave }: { value: string; onSave: (v: string) => Promise<boolean> }) {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);
  return (
    <input
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={() => {
        if (draft !== value) onSave(draft);
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter") e.currentTarget.blur();
      }}
      className="w-full min-w-[8rem] rounded-lg border border-ink-200 bg-white px-2 py-1.5 text-sm focus:border-ink-950 focus:outline-none"
    />
  );
}

function TextAreaField({
  label,
  value,
  onSave,
}: {
  label: string;
  value: string;
  onSave: (v: string) => Promise<boolean>;
}) {
  const [draft, setDraft] = useState(value);
  useEffect(() => setDraft(value), [value]);
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-ink-500">{label}</label>
      <textarea
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={() => {
          if (draft !== value) onSave(draft);
        }}
        rows={2}
        className={inputCls}
      />
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (next: boolean) => void }) {
  return (
    <label className="relative inline-flex cursor-pointer items-center">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <div className="h-5 w-9 rounded-full bg-ink-200 peer-checked:bg-ink-950 after:absolute after:left-[2px] after:top-[2px] after:h-3 after:w-3 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:after:translate-x-4" />
    </label>
  );
}
