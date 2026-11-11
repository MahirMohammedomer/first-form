import { useCallback, useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useCMS } from "../context/CMSContext";
import { supabase } from "../lib/supabase";
import { cn } from "../utils/cn";
import { AdminLogin } from "./AdminLogin";
import { CopyEditor } from "./admin/CopyEditor";
import { ImagesPane } from "./admin/ImagesPane";
import { InboxPane } from "./admin/InboxPane";
import { ReviewsPane } from "./admin/ReviewsPane";
import { FaqPane, PlansPane, ProjectsPane } from "./admin/RecordsPane";
import { SettingsPane } from "./admin/SettingsPane";
import { Btn } from "./admin/ui";

type TabId = "inbox" | "reviews" | "text" | "images" | "projects" | "plans" | "faq" | "settings";

const TABS: Array<{ id: TabId; label: string; hint: string }> = [
  { id: "inbox", label: "Inbox", hint: "Prototype requests" },
  { id: "reviews", label: "Reviews", hint: "Approve or reject" },
  { id: "text", label: "Text", hint: "Every word, EN + አማ" },
  { id: "images", label: "Images", hint: "Pictures & logo" },
  { id: "projects", label: "Projects", hint: "Work showcase" },
  { id: "plans", label: "Plans", hint: "Prices & features" },
  { id: "faq", label: "FAQ", hint: "Questions" },
  { id: "settings", label: "Settings", hint: "Contact & sections" },
];

export function AdminDashboard() {
  const { user, loading, isAdmin, signOut } = useAuth();
  const { live, error, refresh } = useCMS();
  const [tab, setTab] = useState<TabId>("inbox");
  const [visited, setVisited] = useState<TabId[]>(["inbox"]);
  const [counts, setCounts] = useState<{ newInquiries: number; pendingReviews: number }>({ newInquiries: 0, pendingReviews: 0 });

  const loadCounts = useCallback(async () => {
    if (!supabase) return;
    const [inquiries, reviews] = await Promise.all([
      supabase.from("inquiries").select("id", { count: "exact", head: true }).eq("status", "new"),
      supabase.from("reviews").select("id", { count: "exact", head: true }).eq("status", "pending"),
    ]);
    setCounts({ newInquiries: inquiries.count ?? 0, pendingReviews: reviews.count ?? 0 });
  }, []);

  useEffect(() => {
    if (isAdmin) void loadCounts();
  }, [isAdmin, loadCounts]);

  const open = useCallback((next: TabId) => {
    setTab(next);
    setVisited((current) => (current.includes(next) ? current : [...current, next]));
  }, []);

  const badge = useMemo(
    () => ({ inbox: counts.newInquiries, reviews: counts.pendingReviews }) as Partial<Record<TabId, number>>,
    [counts],
  );

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-50 text-[14px] text-ink-500">
        Checking your session…
      </div>
    );
  }

  if (!user) return <AdminLogin />;

  if (!isAdmin) {
    return (
      <div className="grid min-h-screen place-items-center bg-ink-50 px-5">
        <div className="w-full max-w-md rounded-2xl border border-ink-900/8 bg-white p-7 text-center shadow-soft">
          <h1 className="text-[20px] font-semibold text-ink-950">This account cannot edit the site</h1>
          <p className="mt-2 text-[14px] leading-relaxed text-ink-600">
            You are signed in as <span className="font-medium text-ink-900">{user.email}</span>, but that account is not on the
            owner list. Ask the site owner to add it.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Btn variant="secondary" onClick={() => void signOut()}>
              Sign out
            </Btn>
            <a href="/" className="inline-flex h-10 items-center rounded-full bg-ink-950 px-4 text-[13.5px] font-medium text-white">
              Back to the website
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink-50/80">
      <header className="sticky top-0 z-30 border-b border-ink-900/8 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-950 text-[13px] font-bold text-white">FF</span>
            <div>
              <p className="text-[14.5px] font-semibold leading-tight text-ink-950">Firstform dashboard</p>
              <p className="text-[11.5px] leading-tight text-ink-500">{user.email}</p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <span
              className={cn(
                "hidden items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium sm:inline-flex",
                live ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800",
              )}
              title={error ?? undefined}
            >
              <span className={cn("h-1.5 w-1.5 rounded-full", live ? "bg-emerald-500" : "bg-amber-500")} />
              {live ? "Database connected" : error ? "Database error" : "Offline copy"}
            </span>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center rounded-full border border-ink-200 bg-white px-3.5 text-[12.5px] font-medium text-ink-700 transition hover:border-ink-400"
            >
              View site
            </a>
            <Btn variant="ghost" size="sm" onClick={() => void signOut()}>
              Sign out
            </Btn>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-2 sm:px-4">
          <nav aria-label="Dashboard sections" className="no-scrollbar -mb-px flex gap-1 overflow-x-auto px-2">
            {TABS.map((item) => {
              const active = tab === item.id;
              const count = badge[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => open(item.id)}
                  className={cn(
                    "group relative inline-flex shrink-0 items-center gap-2 rounded-t-xl border-b-2 px-3 py-2.5 text-[13px] font-medium transition",
                    active ? "border-ink-950 text-ink-950" : "border-transparent text-ink-500 hover:text-ink-900",
                  )}
                >
                  {item.label}
                  {count ? (
                    <span className="rounded-full bg-accent-500 px-1.5 py-0.5 text-[10px] font-bold text-white">{count}</span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
        {error && (
          <div role="alert" className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] leading-relaxed text-rose-800">
            <p className="font-semibold">The database answered with an error</p>
            <p className="mt-0.5">{error}</p>
            <p className="mt-1 text-[12px]">Edits will not save until this is fixed. Run the migration in supabase/migrations and reload.</p>
          </div>
        )}

        <div className={tab === "inbox" ? "" : "hidden"}>
          <InboxPane onChanged={loadCounts} />
        </div>
        {visited.includes("reviews") && (
          <div className={tab === "reviews" ? "" : "hidden"}>
            <ReviewsPane onChanged={loadCounts} />
          </div>
        )}
        {visited.includes("text") && (
          <div className={tab === "text" ? "" : "hidden"}>
            <CopyEditor />
          </div>
        )}
        {visited.includes("images") && (
          <div className={tab === "images" ? "" : "hidden"}>
            <ImagesPane />
          </div>
        )}
        {visited.includes("projects") && (
          <div className={tab === "projects" ? "" : "hidden"}>
            <ProjectsPane />
          </div>
        )}
        {visited.includes("plans") && (
          <div className={tab === "plans" ? "" : "hidden"}>
            <PlansPane />
          </div>
        )}
        {visited.includes("faq") && (
          <div className={tab === "faq" ? "" : "hidden"}>
            <FaqPane />
          </div>
        )}
        {visited.includes("settings") && (
          <div className={tab === "settings" ? "" : "hidden"}>
            <SettingsPane onRefresh={() => void refresh()} />
          </div>
        )}
      </main>
    </div>
  );
}
