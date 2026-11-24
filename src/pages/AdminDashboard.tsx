import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../lib/supabase";
import { AdminLogin } from "./AdminLogin";
import { CopyEditor } from "./admin/CopyEditor";
import { DraftsProvider } from "./admin/DraftsProvider";
import { ImagesPane } from "./admin/ImagesPane";
import { ImportPane } from "./admin/ImportPane";
import { InboxPane } from "./admin/InboxPane";
import { ReviewsPane } from "./admin/ReviewsPane";
import { FaqPane, PlansPane, ProjectsPane } from "./admin/RecordsPane";
import { SettingsPane } from "./admin/SettingsPane";
import { StudioShell, type TabId } from "./admin/Shell";
import { Btn } from "./admin/ui";

export function AdminDashboard() {
  const { user, loading, isAdmin, signOut } = useAuth();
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

  // Panes stay mounted once opened: switching tabs never loses a half-written field.
  const open = useCallback((next: TabId) => {
    setTab(next);
    setVisited((current) => (current.includes(next) ? current : [...current, next]));
  }, []);

  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f4f5f7] text-[14px] text-ink-500">Checking your session…</div>
    );
  }

  if (!user) return <AdminLogin />;

  if (!isAdmin) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f4f5f7] px-5">
        <div className="w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-[0_24px_60px_-40px_rgba(16,24,40,0.5)] ring-1 ring-ink-900/5">
          <h1 className="text-[20px] font-semibold text-ink-950">This account cannot edit the site</h1>
          <p className="mt-2 text-[14px] leading-relaxed text-ink-600">
            You are signed in as <span className="font-medium text-ink-900">{user.email}</span>, but that account is not on the owner
            list. Ask the site owner to add it.
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Btn variant="secondary" onClick={() => void signOut()}>
              Sign out
            </Btn>
            <Btn onClick={() => (window.location.href = "/")}>Back to the website</Btn>
          </div>
        </div>
      </div>
    );
  }

  return (
    <DraftsProvider>
      <StudioShell tab={tab} onTab={open} counts={{ inbox: counts.newInquiries, reviews: counts.pendingReviews }}>
        <div className={tab === "inbox" ? "" : "hidden"}>
          <InboxPane onChanged={loadCounts} />
        </div>
        {visited.includes("reviews") && (
          <div className={tab === "reviews" ? "" : "hidden"}>
            <ReviewsPane onChanged={loadCounts} />
          </div>
        )}
        {visited.includes("import") && (
          <div className={tab === "import" ? "" : "hidden"}>
            <ImportPane />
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
            <SettingsPane />
          </div>
        )}
      </StudioShell>
    </DraftsProvider>
  );
}
