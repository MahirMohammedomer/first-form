import { useCallback, useMemo, useState, type ComponentType, type ReactNode, type SVGProps } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Folder,
  HelpCircle,
  Inbox,
  LogOut,
  Pen,
  Picture,
  Settings,
  Sparkle,
  Star,
  Tag,
  X,
} from "../../components/Icons";
import { useAuth } from "../../context/AuthContext";
import { useCMS } from "../../context/CMSContext";
import { draftLabel, relativeTime } from "../../lib/drafts";
import { cn } from "../../utils/cn";
import { useDrafts } from "./DraftsProvider";
import { Btn } from "./ui";

export type TabId = "inbox" | "reviews" | "import" | "text" | "images" | "projects" | "plans" | "faq" | "settings";

type NavItem = {
  id: TabId;
  label: string;
  hint: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const GROUPS: Array<{ title: string; items: NavItem[] }> = [
  {
    title: "Reply",
    items: [
      { id: "inbox", label: "Inbox", hint: "Prototype requests sent from the website.", icon: Inbox },
      { id: "reviews", label: "Reviews", hint: "Approve the reviews you want on the site.", icon: Star },
    ],
  },
  {
    title: "Content",
    items: [
      {
        id: "import",
        label: "AI import",
        hint: "Rewrite the whole site from one JSON file — prompt, upload, publish.",
        icon: Sparkle,
      },
      { id: "text", label: "Text", hint: "Every heading, paragraph and button label — English and Amharic.", icon: Pen },
      { id: "images", label: "Images", hint: "Pictures, feature media and the browser icon.", icon: Picture },
      { id: "projects", label: "Projects", hint: "The work shown in “Our work”.", icon: Folder },
      { id: "plans", label: "Plans", hint: "Prices, features and the plan cards.", icon: Tag },
      { id: "faq", label: "FAQ", hint: "Questions and answers.", icon: HelpCircle },
    ],
  },
  {
    title: "Site",
    items: [{ id: "settings", label: "Settings", hint: "Contact details, sections and search engines.", icon: Settings }],
  },
];

const NAV = GROUPS.flatMap((group) => group.items);

export function pageTitle(tab: TabId): { title: string; hint: string } {
  const item = NAV.find((entry) => entry.id === tab);
  return { title: item?.label ?? "Studio", hint: item?.hint ?? "" };
}

/* ---------------------------------------------------------------- the shell */

export function StudioShell({
  tab,
  onTab,
  counts,
  children,
}: {
  tab: TabId;
  onTab: (next: TabId) => void;
  counts: Partial<Record<TabId, number>>;
  children: ReactNode;
}) {
  const { user, signOut } = useAuth();
  const { live, error } = useCMS();
  const drafts = useDrafts();
  const [dialog, setDialog] = useState(false);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const heading = pageTitle(tab);

  const newest = useMemo(() => (drafts.drafts[0] ? relativeTime(drafts.drafts[0].updatedAt) : ""), [drafts.drafts]);

  const publish = useCallback(async () => {
    setBusy(true);
    setProblem(null);
    try {
      const published = await drafts.publish();
      setDialog(false);
      setToast(`Published ${published} ${published === 1 ? "change" : "changes"} — the live site is updated.`);
      window.setTimeout(() => setToast(null), 5000);
    } catch (err) {
      setProblem(err instanceof Error ? err.message : "Could not publish");
    } finally {
      setBusy(false);
    }
  }, [drafts]);

  const discardAll = useCallback(async () => {
    setBusy(true);
    setProblem(null);
    try {
      await drafts.discardAll();
      setDialog(false);
      setToast("Drafts discarded. The live site was not touched.");
      window.setTimeout(() => setToast(null), 5000);
    } catch (err) {
      setProblem(err instanceof Error ? err.message : "Could not discard the drafts");
    } finally {
      setBusy(false);
    }
  }, [drafts]);

  const statusPill = (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium",
        live ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-800",
      )}
      title={error ?? undefined}
    >
      <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", live ? "bg-emerald-500" : "bg-amber-500")} />
      {live ? "Database connected" : error ? "Database error" : "Offline copy"}
    </span>
  );

  return (
    <div className="min-h-screen bg-[#f4f5f7] text-ink-950">
      <div className="mx-auto flex w-full max-w-[1500px] flex-col lg:flex-row">
        {/* ------------------------------------------------ desktop sidebar */}
        <aside className="sticky top-0 z-30 hidden h-screen w-[264px] shrink-0 flex-col px-3 py-6 lg:flex xl:w-[280px]">
          <div className="flex items-center gap-2.5 px-2 pb-5">
            <span className="grid h-9 w-9 place-items-center rounded-[11px] bg-ink-950 text-[12px] font-bold tracking-tight text-white">FF</span>
            <span className="min-w-0">
              <span className="block truncate text-[14px] font-semibold leading-tight">Firstform</span>
              <span className="block text-[11.5px] leading-tight text-ink-500">Studio</span>
            </span>
          </div>

          <nav aria-label="Studio sections" className="flex-1 space-y-5 overflow-y-auto pb-4">
            {GROUPS.map((group) => (
              <div key={group.title}>
                <p className="px-3 pb-1.5 text-[10.5px] font-bold tracking-[0.16em] text-ink-400 uppercase">{group.title}</p>
                <ul className="space-y-0.5">
                  {group.items.map((item) => {
                    const active = tab === item.id;
                    const count = counts[item.id];
                    const Icon = item.icon;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => onTab(item.id)}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "group flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors",
                            active ? "bg-white text-ink-950 shadow-[0_1px_2px_rgba(16,24,40,0.09)]" : "text-ink-600 hover:bg-white/70 hover:text-ink-900",
                          )}
                        >
                          <Icon width={15} height={15} className={cn("shrink-0", active ? "text-accent-600" : "text-ink-400 group-hover:text-ink-600")} />
                          <span className="truncate">{item.label}</span>
                          {count ? (
                            <span className="ml-auto rounded-full bg-accent-500 px-1.5 py-0.5 text-[10px] font-bold text-white">{count}</span>
                          ) : active ? (
                            <span aria-hidden className="ml-auto h-1.5 w-1.5 rounded-full bg-accent-500" />
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>

          <div className="px-1">
            <DraftCard count={drafts.count} newest={newest} onOpen={() => setDialog(true)} />
          </div>

          <div className="mt-3 space-y-0.5 px-1">
            <div className="flex items-center gap-2 px-2.5 pb-1">{statusPill}</div>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-[12.5px] font-medium text-ink-600 transition-colors hover:bg-white/70 hover:text-ink-900"
            >
              <ArrowUpRight width={14} height={14} /> View site
            </a>
            <button
              type="button"
              onClick={() => void signOut()}
              className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-[12.5px] font-medium text-ink-600 transition-colors hover:bg-white/70 hover:text-ink-900"
            >
              <LogOut width={14} height={14} /> Sign out
            </button>
            <p className="truncate px-2.5 pt-1.5 text-[11px] text-ink-400" title={user?.email ?? ""}>
              {user?.email}
            </p>
          </div>
        </aside>

        {/* ----------------------------------------------------- main column */}
        <div className="min-w-0 flex-1 pb-16 lg:pb-10">
          {/* mobile header */}
          <div className="sticky top-0 z-30 bg-[#f4f5f7]/92 pt-[env(safe-area-inset-top)] backdrop-blur lg:hidden">
            <div className="flex items-center gap-2 px-4 pt-3 pb-2">
              <span className="grid h-8 w-8 place-items-center rounded-[10px] bg-ink-950 text-[11px] font-bold text-white">FF</span>
              <div className="min-w-0">
                <p className="truncate text-[13.5px] font-semibold leading-tight">Firstform dashboard</p>
                <p className="text-[11px] leading-tight text-ink-500">{heading.title}</p>
              </div>
              <Btn
                className="ml-auto shrink-0"
                size="sm"
                variant={drafts.count ? "primary" : "secondary"}
                onClick={() => setDialog(true)}
                disabled={!drafts.count}
              >
                {drafts.count ? `Publish ${drafts.count}` : drafts.loading ? "…" : "All live"}
              </Btn>
            </div>
            <div className="relative">
              <nav aria-label="Studio sections" className="no-scrollbar flex scroll-px-3 gap-1 overflow-x-auto px-3 pb-2">
              {NAV.map((item) => {
                const active = tab === item.id;
                const count = counts[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onTab(item.id)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium transition-colors",
                      active ? "bg-ink-950 text-white" : "bg-white/70 text-ink-600",
                    )}
                  >
                    {item.label}
                    {count ? (
                      <span className={cn("rounded-full px-1.5 text-[10px] font-bold", active ? "bg-white/25 text-white" : "bg-accent-500 text-white")}>{count}</span>
                    ) : null}
                  </button>
                );
              })}
              </nav>
              {/* the chips scroll sideways on a phone; this fade says so */}
              <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-[#f4f5f7] to-transparent" />
            </div>
          </div>

          <main className="px-4 pt-1 sm:px-6 lg:px-8 lg:pt-8">
            <header className="flex flex-wrap items-end justify-between gap-3 pb-5">
              <div className="min-w-0">
                <p className="text-[11px] font-bold tracking-[0.16em] text-ink-400 uppercase">Studio</p>
                <h1 className="mt-1 text-[26px] leading-tight font-semibold tracking-[-0.02em] text-ink-950 sm:text-[30px]">{heading.title}</h1>
                <p className="mt-1.5 max-w-xl text-[13px] leading-relaxed text-ink-500">{heading.hint}</p>
              </div>
              <div className="hidden items-center gap-2 lg:flex">
                {drafts.count ? (
                  <Btn variant="secondary" size="sm" onClick={() => setDialog(true)}>
                    <Clock width={13} height={13} /> {drafts.count} draft{drafts.count === 1 ? "" : "s"}
                  </Btn>
                ) : null}
                {statusPill}
              </div>
            </header>

            {error && (
              <div role="alert" className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-[13px] leading-relaxed text-rose-800 ring-1 ring-rose-200">
                <p className="font-semibold">The database answered with an error</p>
                <p className="mt-0.5">{error}</p>
                <p className="mt-1 text-[12px]">Edits will not save until this is fixed. Run the migration in supabase/migrations and reload.</p>
              </div>
            )}
            {drafts.error && (
              <div role="alert" className="mb-4 rounded-2xl bg-amber-50 px-4 py-3 text-[13px] leading-relaxed text-amber-900 ring-1 ring-amber-200">
                <p className="font-semibold">Drafts are not available yet</p>
                <p className="mt-0.5">{drafts.error}</p>
                <p className="mt-1 text-[12px]">Run supabase/migrations/20261111190000_cms_drafts.sql to switch drafting on.</p>
              </div>
            )}

            <div className="max-w-[1080px] min-w-0 [overflow-wrap:anywhere]">{children}</div>
          </main>
        </div>
      </div>

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
          <p role="status" className="inline-flex max-w-[calc(100vw-1.5rem)] items-center gap-2 rounded-2xl bg-ink-950 px-4 py-2 text-[12.5px] font-medium text-white shadow-[0_12px_40px_-12px_rgba(10,10,11,0.6)]">
            <Check width={14} height={14} className="shrink-0" style={{ color: "#6ee7b7" }} />
            <span className="min-w-0">{toast}</span>
          </p>
        </div>
      )}

      {dialog && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink-950/35 p-4 backdrop-blur-sm">
          <div role="dialog" aria-modal="true" aria-labelledby="publish-title" className="max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-3xl bg-white p-5 shadow-[0_30px_80px_-30px_rgba(10,10,11,0.5)] sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 id="publish-title" className="text-[17px] font-semibold tracking-tight">
                  {drafts.count ? "Publish your draft" : "No drafts yet"}
                </h2>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink-500">
                  {drafts.count
                    ? "Nothing here is live yet. Check the list, then publish — visitors see it straight away."
                    : "Edits in Text, Images and Settings are saved here first, so the live site never shows half-finished work."}
                </p>
              </div>
              <button type="button" onClick={() => setDialog(false)} aria-label="Close" className="rounded-full p-1.5 text-ink-400 hover:bg-ink-100 hover:text-ink-700">
                <X width={16} height={16} />
              </button>
            </div>

            {drafts.count > 0 && (
              <ul className="mt-4 space-y-1.5">
                {drafts.drafts.map((draft) => (
                  <li key={draft.id} className="flex items-center justify-between gap-3 rounded-xl bg-ink-50 px-3 py-2">
                    <span className="truncate text-[13px] font-medium text-ink-800">{draftLabel(draft)}</span>
                    <span className="shrink-0 text-[11.5px] text-ink-400">{relativeTime(draft.updatedAt)}</span>
                  </li>
                ))}
              </ul>
            )}

            {problem && (
              <p role="alert" className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] text-rose-800">
                {problem}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center gap-2">
              {drafts.count > 0 && (
                <Btn variant="ghost" size="sm" onClick={() => void discardAll()} disabled={busy}>
                  Discard all
                </Btn>
              )}
              <div className="ml-auto flex items-center gap-2">
                <Btn variant="secondary" onClick={() => setDialog(false)} disabled={busy}>
                  {drafts.count ? "Not yet" : "Close"}
                </Btn>
                {drafts.count > 0 && (
                  <Btn onClick={() => void publish()} disabled={busy}>
                    {busy ? "Publishing…" : `Publish ${drafts.count} change${drafts.count === 1 ? "" : "s"}`}
                  </Btn>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** The little card under the navigation that keeps the draft state visible. */
function DraftCard({ count, newest, onOpen }: { count: number; newest: string; onOpen: () => void }) {
  if (!count) {
    return (
      <div className="rounded-2xl bg-white/55 px-3.5 py-3">
        <p className="text-[11px] font-bold tracking-[0.14em] text-ink-400 uppercase">All published</p>
        <p className="mt-1 text-[11.5px] leading-snug text-ink-500">The live site matches this dashboard.</p>
      </div>
    );
  }
  return (
    <div className="rounded-2xl bg-amber-100/70 px-3.5 py-3 ring-1 ring-amber-200/70">
      <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] text-amber-800 uppercase">
        <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-amber-500" />
        Draft · {count}
      </p>
      <p className="mt-1 text-[11.5px] leading-snug text-amber-900">
        {count === 1 ? "One change is" : `${count} changes are`} waiting. {newest ? `Last edit ${newest}.` : ""}
      </p>
      <button
        type="button"
        onClick={onOpen}
        className="mt-2.5 inline-flex h-8 w-full items-center justify-center rounded-full bg-ink-950 text-[12px] font-semibold text-white transition-colors hover:bg-ink-800"
      >
        Review &amp; publish
      </button>
    </div>
  );
}
