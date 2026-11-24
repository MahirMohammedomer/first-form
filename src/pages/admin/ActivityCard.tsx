import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { fetchActivity, type CmsActivity } from "../../lib/adminApi";
import { Btn, Card } from "./ui";

/**
 * "Who changed what, and when" — read from the audit trigger on the content
 * tables. It answers the question the dashboard could not answer before: did
 * my save actually reach the database, and was it me?
 */

const TABLE_LABELS: Record<string, string> = {
  site_docs: "Site text",
  site_config: "Settings",
  site_images: "Images",
  projects: "Projects",
  packages: "Plans",
  faqs: "FAQ",
};

const OP_LABELS: Record<string, string> = { INSERT: "added", UPDATE: "edited", DELETE: "removed" };

function relative(iso: string): string {
  const then = new Date(iso).getTime();
  if (!Number.isFinite(then)) return iso;
  const seconds = Math.round((Date.now() - then) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86_400) return `${Math.floor(seconds / 3600)} h ago`;
  if (seconds < 604_800) return `${Math.floor(seconds / 86_400)} d ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

function who(row: CmsActivity, me?: string | null): string {
  if (row.actor && me && row.actor === me) return "You";
  if (row.actor) return `Admin ${row.actor.slice(0, 6)}`;
  return "A key or script";
}

export function ActivityCard() {
  const { user } = useAuth();
  const [rows, setRows] = useState<CmsActivity[] | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setBusy(true);
    try {
      setRows(await fetchActivity(12));
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <Card
      title="Recent database activity"
      description="Every write to the site's content tables, newest first. If a save ever looks like it did nothing, this is the first place to look."
      actions={
        <Btn variant="secondary" size="sm" onClick={() => void load()} disabled={busy}>
          {busy ? "Checking…" : "Refresh"}
        </Btn>
      }
    >
      {rows === null ? (
        <p className="text-[12.5px] text-ink-400">Reading the log…</p>
      ) : rows.length === 0 ? (
        <p className="text-[12.5px] leading-relaxed text-ink-500">
          No writes recorded yet. The log fills up as soon as you save text, settings, images, projects, plans or a FAQ — including writes made
          from outside this dashboard.
        </p>
      ) : (
        <ul className="divide-y divide-ink-100">
          {rows.map((row) => (
            <li key={row.id} className="flex flex-wrap items-baseline gap-x-2 gap-y-1 py-2 text-[12.5px]">
              <span className="font-medium text-ink-900">{TABLE_LABELS[row.tbl] ?? row.tbl}</span>
              <span className="text-ink-500">{OP_LABELS[row.op] ?? row.op}</span>
              {row.row_key && <span className="max-w-[14ch] truncate font-mono text-[11.5px] text-ink-400">{row.row_key}</span>}
              <span className="ml-auto shrink-0 text-[11.5px] text-ink-400">
                {who(row, user?.id)} · {relative(row.at)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}
