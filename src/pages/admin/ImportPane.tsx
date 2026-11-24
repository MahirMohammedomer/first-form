import { useCallback, useMemo, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { useCMS } from "../../context/CMSContext";
import { buildRewritePrompt, buildShapePrompt, currentCopyFile } from "../../lib/copyPrompt";
import { MAX_LISTED_CHANGES, changedSections, planImport, type Change, type ImportPlan } from "../../lib/copyImport";
import { cn } from "../../utils/cn";
import { Check, Copy, Sparkle, X } from "../../components/Icons";
import { useDrafts } from "./DraftsProvider";
import { Badge, Btn, Card, DraftChip } from "./ui";

/* --------------------------------------------------------------- utilities */

function download(name: string, text: string) {
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand("copy");
      area.remove();
      return ok;
    } catch {
      return false;
    }
  }
}

const countStrings = (value: unknown): number => {
  if (typeof value === "string") return value.length;
  if (Array.isArray(value)) return value.reduce<number>((sum, item) => sum + countStrings(item), 0);
  if (value && typeof value === "object") return Object.values(value as object).reduce<number>((sum, item) => sum + countStrings(item), 0);
  return 0;
};

/* ------------------------------------------------------------------ pieces */

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ink-950 text-[12px] font-bold text-white">{n}</span>
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-semibold tracking-tight text-ink-950">{title}</p>
        <div className="mt-2">{children}</div>
      </div>
    </div>
  );
}

function ChangeRow({ change }: { change: Change }) {
  return (
    <li className="min-w-0 rounded-xl bg-ink-50/70 px-3 py-2">
      <p className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.08em] text-ink-400 uppercase">
        <span className={cn("rounded-full px-1.5 py-0.5", change.lang === "en" ? "bg-sky-100 text-sky-700" : "bg-violet-100 text-violet-700")}>
          {change.lang}
        </span>
        <span className="min-w-0 break-all normal-case tracking-normal text-ink-500">{change.path}</span>
      </p>
      <p className="mt-1 line-clamp-2 text-[12px] leading-snug text-ink-400 line-through decoration-ink-300">{change.from || "—"}</p>
      <p className="line-clamp-3 text-[12.5px] leading-snug text-ink-900">{change.to || "—"}</p>
    </li>
  );
}

/* ------------------------------------------------------------------- pane */

export function ImportPane() {
  const { doc, refresh } = useCMS();
  const drafts = useDrafts();

  const [brief, setBrief] = useState("");
  const [promptKind, setPromptKind] = useState<"rewrite" | "shape">("rewrite");
  const [report, setReport] = useState<ImportPlan | null>(null);
  const [fileName, setFileName] = useState("");
  const [dragging, setDragging] = useState(false);
  const [paste, setPaste] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [staged, setStaged] = useState<{ en: boolean; am: boolean } | null>(null);
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);

  const flash = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(null), 5000);
  }, []);

  const prompt = useMemo(
    () => (promptKind === "rewrite" ? buildRewritePrompt({ en: doc.en, am: doc.am, brief }) : buildShapePrompt(brief)),
    [promptKind, doc.en, doc.am, brief],
  );

  const promptSize = useMemo(() => Math.round(prompt.length / 100) / 10, [prompt]);
  const liveSize = useMemo(() => countStrings(doc.en) + countStrings(doc.am), [doc.en, doc.am]);

  const handleCopyPrompt = useCallback(async () => {
    const ok = await copyToClipboard(prompt);
    flash(ok ? "Prompt copied — paste it into your AI model." : "Your browser blocked the copy. Download the file instead.");
  }, [prompt, flash]);

  const handleCopyJson = useCallback(async () => {
    const ok = await copyToClipboard(currentCopyFile(doc.en, doc.am));
    flash(ok ? "Current text copied as JSON." : "Your browser blocked the copy. Download the file instead.");
  }, [doc.en, doc.am, flash]);

  // The diff is against what is live now, so "12 changes" means twelve things
  // the visitor will actually see differently after publishing.
  const inspect = useCallback(
    (text: string, name: string) => {
      setProblem(null);
      setStaged(null);
      setFileName(name);
      setReport(planImport(text, { en: doc.en, am: doc.am }));
    },
    [doc.en, doc.am],
  );

  const readFile = useCallback(
    async (file: File) => {
      if (file.size > 2_000_000) {
        setProblem("That file is larger than 2 MB — it is probably not the JSON the prompt asked for.");
        return;
      }
      const text = await file.text();
      inspect(text, file.name);
    },
    [inspect],
  );

  const onPick = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) void readFile(file);
      event.target.value = "";
    },
    [readFile],
  );

  const onDrop = useCallback(
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      setDragging(false);
      const file = event.dataTransfer.files?.[0];
      if (file) void readFile(file);
    },
    [readFile],
  );

  const stage = useCallback(async () => {
    if (!report || report.errors.length) return;
    setBusy(true);
    setProblem(null);
    try {
      const next = { en: false, am: false };
      if (report.en !== undefined) {
        await drafts.stage("copy", "en", report.en);
        next.en = true;
      }
      if (report.am !== undefined) {
        await drafts.stage("copy", "am", report.am);
        next.am = true;
      }
      setStaged(next);
      flash("Staged. Nothing is live until you publish.");
    } catch (err) {
      setProblem(err instanceof Error ? err.message : "Could not stage the text.");
    } finally {
      setBusy(false);
    }
  }, [report, drafts, flash]);

  const publishNow = useCallback(async () => {
    setBusy(true);
    setProblem(null);
    try {
      const count = await drafts.publish();
      await refresh();
      setStaged(null);
      setReport(null);
      setPaste("");
      setFileName("");
      flash(`Published ${count} ${count === 1 ? "change" : "changes"} — the live site is updated.`);
    } catch (err) {
      setProblem(err instanceof Error ? err.message : "Could not publish.");
    } finally {
      setBusy(false);
    }
  }, [drafts, refresh, flash]);

  const canStage = Boolean(report && !report.errors.length && (report.en !== undefined || report.am !== undefined));
  const replacesDraft = Boolean(drafts.draftFor("copy", "en") || drafts.draftFor("copy", "am"));
  const othersWaiting = drafts.count - (staged?.en ? 1 : 0) - (staged?.am ? 1 : 0);
  const enSections = changedSections(report?.changes ?? [], "en");
  const amSections = changedSections(report?.changes ?? [], "am");

  return (
    <div className="space-y-4">
      <Card
        title="Rewrite the whole site from one JSON file"
        description="Hand the prompt to your AI model, ask for the change you want, then upload what it gives you. Every heading, paragraph, button and alt text is replaced — English and Amharic together — and nothing goes live until you publish."
        actions={<Badge tone="sky">{liveSize.toLocaleString()} characters live</Badge>}
      >
        <div className="space-y-6">
          <Step n={1} title="Copy the prompt into your AI model">
            <p className="text-[12.5px] leading-relaxed text-ink-500">
              It carries the exact JSON shape, the current text in both languages, the rules that keep the layout intact, and a map of where every
              section appears on the site.
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {(
                [
                  { id: "rewrite", label: "Full rewrite (with the current text)" },
                  { id: "shape", label: "Shape only (shorter)" },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPromptKind(option.id)}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-[12px] font-medium transition-colors",
                    promptKind === option.id ? "bg-ink-950 text-white" : "bg-ink-100 text-ink-600 hover:bg-ink-200/70",
                  )}
                >
                  {option.label}
                </button>
              ))}
              <span className="ml-auto self-center text-[11.5px] text-ink-400">{(prompt.length / 1000).toFixed(1)}k characters</span>
            </div>

            <label className="mt-3 block">
              <span className="mb-1 block text-[12px] font-medium text-ink-700">What do you want changed? (optional)</span>
              <textarea
                value={brief}
                onChange={(event) => setBrief(event.target.value)}
                rows={2}
                placeholder="e.g. Make it warmer and shorter. Target shop owners in Bole. Keep the prices."
                className="w-full resize-y rounded-xl border border-ink-200 bg-white px-3 py-2 text-[13.5px] leading-relaxed text-ink-900 placeholder:text-ink-400 focus:border-ink-950 focus:ring-4 focus:ring-ink-950/8 focus:outline-none"
              />
            </label>

            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <Btn onClick={() => void handleCopyPrompt()} className="w-full sm:w-auto">
                <Copy width={14} height={14} /> Copy the prompt
              </Btn>
              <Btn
                variant="secondary"
                onClick={() => download("firstform-copy-prompt.txt", prompt)}
                className="w-full sm:w-auto"
              >
                Download .txt
              </Btn>
            </div>

            <details className="mt-3 rounded-xl bg-ink-50/70 px-3 py-2">
              <summary className="cursor-pointer text-[12.5px] font-medium text-ink-700">Read the prompt here ({promptSize}k characters)</summary>
              <pre className="mt-2 max-h-[260px] overflow-auto rounded-lg bg-white p-3 text-[11.5px] leading-relaxed whitespace-pre-wrap break-words text-ink-700 ring-1 ring-ink-900/5">
                {prompt}
              </pre>
            </details>
          </Step>

          <Step n={2} title="Give the model the skeleton (recommended)">
            <p className="text-[12.5px] leading-relaxed text-ink-500">
              The current text as a JSON file. The model rewrites inside it, so the answer always has the right keys in the right order.
            </p>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <Btn
                variant="secondary"
                className="w-full sm:w-auto"
                onClick={() => download("firstform-copy-current.json", currentCopyFile(doc.en, doc.am))}
              >
                Download current text (.json)
              </Btn>
              <Btn variant="ghost" className="w-full sm:w-auto" onClick={() => void handleCopyJson()}>
                <Copy width={14} height={14} /> Copy as JSON
              </Btn>
            </div>
          </Step>

          <Step n={3} title="Drop the answer back here">
            <div
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              className={cn(
                "rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-colors",
                dragging ? "border-ink-950 bg-ink-50" : "border-ink-200 bg-ink-50/40",
              )}
            >
              <input ref={fileInput} type="file" accept=".json,application/json,text/plain" onChange={onPick} className="sr-only" />
              <p className="text-[13.5px] font-medium text-ink-900">
                {fileName ? (
                  <span className="inline-flex min-w-0 items-center gap-2 break-all">
                    <Check width={14} height={14} style={{ color: "#059669" }} /> {fileName}
                  </span>
                ) : (
                  "Drag the .json file here"
                )}
              </p>
              <p className="mt-1 text-[12px] text-ink-500">Nothing is saved when you drop a file — you see the changes first.</p>
              <Btn variant="secondary" size="sm" className="mt-3" onClick={() => fileInput.current?.click()}>
                Choose a file
              </Btn>
            </div>

            <details className="mt-3 rounded-xl bg-ink-50/70 px-3 py-2" open={!report && Boolean(paste)}>
              <summary className="cursor-pointer text-[12.5px] font-medium text-ink-700">…or paste the JSON straight in</summary>
              <textarea
                value={paste}
                onChange={(event) => setPaste(event.target.value)}
                rows={5}
                spellCheck={false}
                placeholder='{ "en": { … }, "am": { … } }'
                className="mt-2 w-full resize-y rounded-lg border border-ink-200 bg-white px-3 py-2 font-mono text-[12px] leading-relaxed text-ink-900 placeholder:text-ink-400 focus:border-ink-950 focus:ring-4 focus:ring-ink-950/8 focus:outline-none"
              />
              <Btn size="sm" variant="secondary" className="mt-2" disabled={!paste.trim()} onClick={() => inspect(paste, "pasted JSON")}>
                Check this JSON
              </Btn>
            </details>
          </Step>
        </div>
      </Card>

      {report && (
        <Card
          title={report.errors.length ? "That file cannot be used yet" : "Here is what will change"}
          description={
            report.errors.length
              ? "Nothing has been saved. Fix the file and drop it again."
              : "Staged text is not live until you publish it. You can still edit it in the Text tab afterwards."
          }
          actions={
            report.errors.length ? null : (
              <div className="flex flex-wrap gap-1.5">
                <Badge tone="sky">{report.counts.en} English</Badge>
                <Badge tone="emerald">{report.counts.am} Amharic</Badge>
              </div>
            )
          }
        >
          {report.errors.length > 0 && (
            <ul className="space-y-1.5">
              {report.errors.map((message) => (
                <li key={message} className="flex gap-2 rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] leading-relaxed text-rose-800 ring-1 ring-rose-200">
                  <X width={14} height={14} className="mt-0.5 shrink-0" /> {message}
                </li>
              ))}
            </ul>
          )}

          {!report.errors.length && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {enSections.slice(0, 8).map((key) => (
                  <span key={`en-${key}`} className="rounded-full bg-sky-50 px-2 py-0.5 text-[11px] font-medium text-sky-700 ring-1 ring-sky-100">
                    en · {key}
                  </span>
                ))}
                {amSections.slice(0, 8).map((key) => (
                  <span key={`am-${key}`} className="rounded-full bg-violet-50 px-2 py-0.5 text-[11px] font-medium text-violet-700 ring-1 ring-violet-100">
                    am · {key}
                  </span>
                ))}
              </div>

              {replacesDraft && !staged && (
                <p className="rounded-xl bg-amber-50 px-3 py-2 text-[12px] leading-relaxed text-amber-900 ring-1 ring-amber-200/70">
                  There is an unpublished text draft open in the Text tab. This import replaces it for the languages in the file.
                </p>
              )}

              {report.info.length > 0 && (
                <ul className="space-y-1 rounded-xl bg-ink-50 px-3 py-2 text-[12px] leading-relaxed text-ink-600">
                  {report.info.map((message) => (
                    <li key={message}>· {message}</li>
                  ))}
                </ul>
              )}

              {report.warnings.length > 0 && (
                <details className="rounded-xl bg-amber-50 px-3 py-2 ring-1 ring-amber-200/70">
                  <summary className="cursor-pointer text-[12.5px] font-semibold text-amber-900">
                    {report.warnings.length} thing{report.warnings.length === 1 ? "" : "s"} to check before publishing
                  </summary>
                  <ul className="mt-2 space-y-1 text-[12px] leading-relaxed text-amber-900">
                    {report.warnings.map((message) => (
                      <li key={message}>· {message}</li>
                    ))}
                  </ul>
                </details>
              )}

              {report.ignoredKeys.length > 0 && (
                <p className="text-[11.5px] leading-relaxed text-ink-400">
                  Ignored keys that the site does not use: <span className="break-all font-mono">{report.ignoredKeys.join(", ")}</span>
                </p>
              )}

              {report.changes.length > 0 && (
                <div>
                  <p className="mb-2 text-[12px] font-semibold text-ink-700">
                    {report.changes.length} change{report.changes.length === 1 ? "" : "s"}
                    {report.changes.length > MAX_LISTED_CHANGES ? ` — first ${MAX_LISTED_CHANGES} shown` : ""}
                  </p>
                  <ul className="max-h-[340px] space-y-1.5 overflow-y-auto pr-1">
                    {report.changes.slice(0, MAX_LISTED_CHANGES).map((change) => (
                      <ChangeRow key={`${change.lang}-${change.path}`} change={change} />
                    ))}
                  </ul>
                </div>
              )}

              {problem && (
                <p role="alert" className="rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] leading-relaxed text-rose-800 ring-1 ring-rose-200">
                  {problem}
                </p>
              )}

              <div className="flex flex-col gap-2 border-t border-ink-100 pt-4 sm:flex-row sm:items-center">
                {staged ? (
                  <>
                    <span className="inline-flex items-center gap-2 text-[12.5px] text-ink-600">
                      <DraftChip>Staged</DraftChip>
                      {staged.en ? "English" : ""}
                      {staged.en && staged.am ? " + " : ""}
                      {staged.am ? "Amharic" : ""} waiting to be published.
                    </span>
                    <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:justify-end">
                      {othersWaiting > 0 && (
                        <span className="self-center text-[11.5px] text-ink-400 sm:mr-1">
                          Publishing also sends {othersWaiting} other staged change{othersWaiting === 1 ? "" : "s"}.
                        </span>
                      )}
                      <Btn variant="secondary" className="w-full sm:w-auto" onClick={() => setStaged(null)} disabled={busy}>
                        Keep editing
                      </Btn>
                      <Btn className="w-full sm:w-auto" onClick={() => void publishNow()} disabled={busy}>
                        {busy ? "Publishing…" : "Publish now"}
                      </Btn>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-[12px] leading-relaxed text-ink-500">
                      {drafts.count ? `${drafts.count} other change${drafts.count === 1 ? "" : "s"} already waiting.` : "The live site is untouched until you publish."}
                    </p>
                    <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:justify-end">
                      <Btn variant="ghost" className="w-full sm:w-auto" onClick={() => setReport(null)} disabled={busy}>
                        Start over
                      </Btn>
                      <Btn className="w-full sm:w-auto" onClick={() => void stage()} disabled={!canStage || busy}>
                        <Sparkle width={14} height={14} /> {busy ? "Staging…" : "Stage these changes"}
                      </Btn>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </Card>
      )}

      {toast && (
        <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
          <p role="status" className="inline-flex max-w-full items-center gap-2 rounded-full bg-ink-950 px-4 py-2 text-[12.5px] font-medium text-white shadow-[0_12px_40px_-12px_rgba(10,10,11,0.6)]">
            <Check width={14} height={14} style={{ color: "#6ee7b7" }} />
            <span className="min-w-0">{toast}</span>
          </p>
        </div>
      )}
    </div>
  );
}
