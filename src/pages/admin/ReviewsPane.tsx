import { useCallback, useEffect, useMemo, useState } from "react";
import type { Review } from "../../lib/cms";
import { deleteReview, fetchReviews, setReviewStatus, updateReview } from "../../lib/adminApi";
import { cn } from "../../utils/cn";
import { Star } from "../../components/Icons";
import { Badge, Banner, Btn, Card, Empty, textareaCls } from "./ui";

type Filter = "pending" | "approved" | "rejected" | "all";

const tone: Record<Review["status"], "amber" | "emerald" | "rose"> = {
  pending: "amber",
  approved: "emerald",
  rejected: "rose",
};

function when(iso: string | null) {
  if (!iso) return "";
  return new Date(iso).toLocaleString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function Stars({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-500" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} width={15} height={15} filled={n <= value} className={n <= value ? "" : "text-ink-200"} />
      ))}
    </span>
  );
}

export function ReviewsPane({ onChanged }: { onChanged: () => void }) {
  const [rows, setRows] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("pending");
  const [notes, setNotes] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchReviews();
      setRows(data);
      setNotes(Object.fromEntries(data.map((row) => [row.id, row.admin_note ?? ""])));
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load the reviews");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const counts = useMemo(() => {
    const out: Record<string, number> = { all: rows.length };
    for (const item of ["pending", "approved", "rejected"] as const) out[item] = rows.filter((row) => row.status === item).length;
    return out;
  }, [rows]);

  const filtered = useMemo(() => (filter === "all" ? rows : rows.filter((row) => row.status === filter)), [rows, filter]);

  async function change(row: Review, status: Review["status"]) {
    try {
      await setReviewStatus(row.id, status);
      setRows((current) =>
        current.map((item) =>
          item.id === row.id
            ? { ...item, status, approved_at: status === "approved" ? new Date().toISOString() : null }
            : item,
        ),
      );
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update the review");
    }
  }

  async function saveNote(row: Review) {
    const note = notes[row.id] ?? "";
    try {
      await updateReview(row.id, { admin_note: note });
      setRows((current) => current.map((item) => (item.id === row.id ? { ...item, admin_note: note } : item)));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save the note");
    }
  }

  async function remove(row: Review) {
    if (!window.confirm(`Delete the review from ${row.name}? This cannot be undone.`)) return;
    try {
      await deleteReview(row.id);
      setRows((current) => current.filter((item) => item.id !== row.id));
      onChanged();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete");
    }
  }

  return (
    <div className="space-y-4">
      <Card
        title="Reviews"
        description="Reviews submitted on the site wait here. Approve one and it appears on the public reviews section within a reload; reject it and it stays hidden."
        actions={
          <Btn variant="secondary" size="sm" onClick={() => void load()} disabled={loading}>
            {loading ? "Refreshing…" : "Refresh"}
          </Btn>
        }
      >
        <div className="inline-flex rounded-full bg-ink-100 p-1">
          {(["pending", "approved", "rejected", "all"] as Filter[]).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={cn(
                "h-8 rounded-full px-3 text-[12.5px] font-medium capitalize transition",
                filter === item ? "bg-white text-ink-950 shadow-sm" : "text-ink-500 hover:text-ink-800",
              )}
            >
              {item} <span className="text-ink-400">{counts[item] ?? 0}</span>
            </button>
          ))}
        </div>
        {error && (
          <div className="mt-4">
            <Banner tone="error">{error}</Banner>
          </div>
        )}
      </Card>

      {filtered.length === 0 ? (
        <Card>
          <Empty>
            {filter === "pending"
              ? "Nothing waiting for you. New reviews from the site will show up here."
              : "No reviews in this list yet."}
          </Empty>
        </Card>
      ) : (
        <ul className="space-y-3">
          {filtered.map((row) => (
            <li key={row.id}>
              <Card className={cn(row.status === "pending" && "ring-1 ring-amber-200")}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={tone[row.status]}>{row.status}</Badge>
                      <Stars value={row.rating} />
                      {row.lang === "am" && <Badge tone="ink">አማርኛ</Badge>}
                      <span className="text-[11.5px] text-ink-400">sent {when(row.created_at)}</span>
                      {row.status === "approved" && row.approved_at && (
                        <span className="text-[11.5px] text-emerald-700">live since {when(row.approved_at)}</span>
                      )}
                    </div>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-800">“{row.body}”</p>
                    <p className="mt-2 text-[13px] font-medium text-ink-950">
                      {row.name}
                      {row.business ? <span className="font-normal text-ink-500"> · {row.business}</span> : null}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    {row.status !== "approved" && (
                      <Btn variant="success" size="sm" onClick={() => void change(row, "approved")}>
                        Approve
                      </Btn>
                    )}
                    {row.status !== "rejected" && (
                      <Btn variant="secondary" size="sm" onClick={() => void change(row, "rejected")}>
                        Reject
                      </Btn>
                    )}
                    {row.status === "approved" && (
                      <Btn variant="secondary" size="sm" onClick={() => void change(row, "pending")}>
                        Unpublish
                      </Btn>
                    )}
                    <Btn variant="danger" size="sm" onClick={() => void remove(row)}>
                      Delete
                    </Btn>
                  </div>
                </div>

                <label className="mt-3 block">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-ink-400">Private note</span>
                  <textarea
                    rows={2}
                    className={textareaCls}
                    value={notes[row.id] ?? ""}
                    placeholder="Only you can see this."
                    onChange={(e) => setNotes((current) => ({ ...current, [row.id]: e.target.value }))}
                    onBlur={() => {
                      if ((notes[row.id] ?? "") !== (row.admin_note ?? "")) void saveNote(row);
                    }}
                  />
                </label>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
