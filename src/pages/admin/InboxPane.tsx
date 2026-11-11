import { useCallback, useEffect, useMemo, useState } from "react";
import type { Inquiry } from "../../lib/cms";
import { deleteInquiry, fetchInquiries, updateInquiry } from "../../lib/adminApi";
import { cn } from "../../utils/cn";
import { Badge, Banner, Btn, Card, Empty, inputCls, selectCls, textareaCls } from "./ui";

const STATUSES: Inquiry["status"][] = ["new", "read", "replied", "archived"];

const statusTone: Record<Inquiry["status"], "amber" | "sky" | "emerald" | "ink"> = {
  new: "amber",
  read: "sky",
  replied: "emerald",
  archived: "ink",
};

function when(iso: string) {
  return new Date(iso).toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function contactHref(row: Inquiry) {
  const value = row.contact_value;
  if (row.contact_method === "email") return `mailto:${value}`;
  if (row.contact_method === "telegram") {
    return value.startsWith("http") ? value : `https://t.me/${value.replace(/^@/, "")}`;
  }
  return `tel:${value.replace(/[^\d+]/g, "")}`;
}

function toCsv(rows: Inquiry[]) {
  const head = ["received", "name", "business", "type", "city", "contact method", "contact", "existing site", "status", "message", "note"];
  const body = rows.map((row) =>
    [
      when(row.created_at),
      row.name,
      row.business,
      row.business_type,
      row.city,
      row.contact_method,
      row.contact_value,
      row.existing_site,
      row.status,
      row.message,
      row.admin_note,
    ]
      .map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`)
      .join(","),
  );
  return [head.join(","), ...body].join("\n");
}

export function InboxPane({ onChanged }: { onChanged: () => void }) {
  const [rows, setRows] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"all" | Inquiry["status"]>("all");
  const [query, setQuery] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchInquiries();
      setRows(data);
      setNotes(Object.fromEntries(data.map((row) => [row.id, row.admin_note ?? ""])));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the inbox");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      if (status !== "all" && row.status !== status) return false;
      if (!needle) return true;
      return [row.name, row.business, row.city, row.contact_value, row.message, row.business_type]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [rows, status, query]);

  async function setStatusFor(row: Inquiry, next: Inquiry["status"]) {
    setRows((current) => current.map((item) => (item.id === row.id ? { ...item, status: next } : item)));
    try {
      await updateInquiry(row.id, { status: next });
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update the status");
      void load();
    }
  }

  async function saveNote(row: Inquiry) {
    const note = notes[row.id] ?? "";
    try {
      await updateInquiry(row.id, { admin_note: note });
      setRows((current) => current.map((item) => (item.id === row.id ? { ...item, admin_note: note } : item)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the note");
    }
  }

  async function remove(row: Inquiry) {
    if (!window.confirm(`Delete the request from ${row.name || row.business}? This cannot be undone.`)) return;
    try {
      await deleteInquiry(row.id);
      setRows((current) => current.filter((item) => item.id !== row.id));
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete");
    }
  }

  function download() {
    const blob = new Blob([toCsv(filtered)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `firstform-requests-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  const counts = useMemo(() => {
    const out: Record<string, number> = { all: rows.length };
    for (const item of STATUSES) out[item] = rows.filter((row) => row.status === item).length;
    return out;
  }, [rows]);

  return (
    <div className="space-y-4">
      <Card
        title="Prototype requests"
        description="Everyone who filled in the form on the site. New requests appear here; open WhatsApp or email straight from a row."
        actions={
          <>
            <Btn variant="secondary" size="sm" onClick={() => void load()} disabled={loading}>
              {loading ? "Refreshing…" : "Refresh"}
            </Btn>
            <Btn variant="secondary" size="sm" onClick={download} disabled={!filtered.length}>
              Download CSV
            </Btn>
          </>
        }
      >
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-full bg-ink-100 p-1">
            {(["all", ...STATUSES] as Array<"all" | Inquiry["status"]>).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setStatus(item)}
                className={cn(
                  "h-8 rounded-full px-3 text-[12.5px] font-medium capitalize transition",
                  status === item ? "bg-white text-ink-950 shadow-sm" : "text-ink-500 hover:text-ink-800",
                )}
              >
                {item} <span className="text-ink-400">{counts[item] ?? 0}</span>
              </button>
            ))}
          </div>
          <input
            className={cn(inputCls, "max-w-xs")}
            placeholder="Search name, phone, city, message…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {error && (
          <div className="mt-4">
            <Banner tone="error">{error}</Banner>
          </div>
        )}
      </Card>

      {loading && !rows.length ? (
        <Card>
          <div className="space-y-2" aria-hidden>
            {[0, 1, 2].map((i) => (
              <div key={i} className="shimmer h-24 rounded-xl border border-ink-100" />
            ))}
          </div>
        </Card>
      ) : filtered.length === 0 ? (
        <Card>
          <Empty>
            {rows.length
              ? "No requests match this filter."
              : "No requests yet. When someone sends the form on the site, their details land here."}
          </Empty>
        </Card>
      ) : (
        <ul className="space-y-3">
          {filtered.map((row) => (
            <li key={row.id}>
              <Card className={cn(row.status === "new" && "ring-1 ring-accent-200")}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={statusTone[row.status]}>{row.status}</Badge>
                      {row.lang === "am" && <Badge tone="ink">አማርኛ</Badge>}
                      <span className="text-[11.5px] text-ink-400">{when(row.created_at)}</span>
                    </div>
                    <h3 className="mt-2 text-[16px] font-semibold leading-tight text-ink-950">
                      {row.name}
                      {row.business ? <span className="font-normal text-ink-600"> · {row.business}</span> : null}
                    </h3>
                    <p className="mt-1 text-[12.5px] text-ink-500">
                      {[row.business_type, row.city, row.existing_site === "none" ? "no website yet" : row.existing_site === "needs_update" ? "has a site, wants better" : null]
                        .filter(Boolean)
                        .join(" · ") || "—"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      className={cn(selectCls, "w-auto")}
                      value={row.status}
                      onChange={(e) => void setStatusFor(row, e.target.value as Inquiry["status"])}
                      aria-label="Status"
                    >
                      {STATUSES.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    <Btn variant="danger" size="sm" onClick={() => void remove(row)}>
                      Delete
                    </Btn>
                  </div>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl bg-ink-50 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">Reach them</p>
                    <a href={contactHref(row)} className="mt-1 block break-all text-[14px] font-medium text-accent-600 hover:underline" target="_blank" rel="noopener noreferrer">
                      {row.contact_value}
                    </a>
                    <p className="mt-1 text-[11.5px] capitalize text-ink-500">via {row.contact_method}</p>
                  </div>
                  <div className="rounded-xl bg-ink-50 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-400">What they wrote</p>
                    <p className="mt-1 text-[13.5px] leading-relaxed whitespace-pre-wrap text-ink-700">{row.message || "—"}</p>
                  </div>
                </div>

                <div className="mt-3">
                  <label className="block">
                    <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-ink-400">Private note</span>
                    <textarea
                      rows={2}
                      className={textareaCls}
                      value={notes[row.id] ?? ""}
                      placeholder="Called on Tuesday, wants a quote for 5 pages…"
                      onChange={(e) => setNotes((current) => ({ ...current, [row.id]: e.target.value }))}
                      onBlur={() => {
                        if ((notes[row.id] ?? "") !== (row.admin_note ?? "")) void saveNote(row);
                      }}
                    />
                  </label>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
