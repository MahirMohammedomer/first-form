import { useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { cn } from "../../utils/cn";
import { Check, Plus, X } from "../../components/Icons";
import { uploadImage } from "../../lib/adminApi";

export const inputCls =
  "h-10 w-full rounded-xl border border-ink-200 bg-white px-3 text-[14px] text-ink-900 placeholder:text-ink-400 transition focus:border-ink-950 focus:ring-4 focus:ring-ink-950/8 focus:outline-none";

export const textareaCls =
  "w-full rounded-xl border border-ink-200 bg-white px-3 py-2 text-[14px] leading-relaxed text-ink-900 placeholder:text-ink-400 transition focus:border-ink-950 focus:ring-4 focus:ring-ink-950/8 focus:outline-none";

export const selectCls = inputCls + " appearance-none pr-8";

export function Card({
  title,
  description,
  actions,
  children,
  className,
}: {
  title?: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-2xl border border-ink-900/8 bg-white p-5 shadow-[0_1px_2px_rgba(10,10,11,0.04)] sm:p-6", className)}>
      {(title || actions) && (
        <header className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="text-[17px] font-semibold tracking-tight text-ink-950">{title}</h2>}
            {description && <p className="mt-1 max-w-2xl text-[13px] leading-relaxed text-ink-500">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}

export function Btn({
  variant = "primary",
  size = "md",
  className,
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger" | "success"; size?: "sm" | "md" }) {
  const variants = {
    primary: "bg-ink-950 text-white hover:bg-ink-800",
    secondary: "border border-ink-200 bg-white text-ink-800 hover:border-ink-400",
    ghost: "text-ink-600 hover:bg-ink-100 hover:text-ink-950",
    danger: "border border-rose-200 bg-white text-rose-700 hover:bg-rose-50",
    success: "bg-emerald-600 text-white hover:bg-emerald-700",
  };
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-full font-medium transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
        size === "sm" ? "h-8 px-3 text-[12.5px]" : "h-10 px-4 text-[13.5px]",
        variants[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Field({
  label,
  hint,
  other,
  children,
  wide,
}: {
  label: string;
  hint?: string;
  /** same field in the other language, shown as a translation hint */
  other?: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <label className={cn("block", wide && "sm:col-span-2")}>
      <span className="mb-1 block text-[12.5px] font-medium text-ink-700">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11.5px] leading-snug text-ink-400">{hint}</span>}
      {other ? (
        <span className="mt-1 block truncate text-[11.5px] leading-snug text-ink-400" title={other}>
          {other}
        </span>
      ) : null}
    </label>
  );
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex items-center gap-2.5 text-[13px] font-medium text-ink-700"
    >
      <span
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition-colors",
          checked ? "bg-emerald-600" : "bg-ink-200",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform",
            checked ? "translate-x-[18px]" : "translate-x-0.5",
          )}
        />
      </span>
      {label}
    </button>
  );
}

export function Badge({ children, tone = "ink" }: { children: ReactNode; tone?: "ink" | "amber" | "emerald" | "rose" | "sky" }) {
  const tones = {
    ink: "bg-ink-100 text-ink-700",
    amber: "bg-amber-100 text-amber-800",
    emerald: "bg-emerald-100 text-emerald-800",
    rose: "bg-rose-100 text-rose-800",
    sky: "bg-sky-100 text-sky-800",
  };
  return <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide", tones[tone])}>{children}</span>;
}

export function Banner({ tone = "info", children }: { tone?: "info" | "error" | "success"; children: ReactNode }) {
  const tones = {
    info: "border-ink-200 bg-ink-50 text-ink-700",
    error: "border-rose-200 bg-rose-50 text-rose-800",
    success: "border-emerald-200 bg-emerald-50 text-emerald-800",
  };
  return <div role={tone === "error" ? "alert" : "status"} className={cn("rounded-xl border px-3.5 py-2.5 text-[13px] leading-relaxed", tones[tone])}>{children}</div>;
}

/** Save bar shared by every editor: dirty state, saving state, inline message. */
export function SaveBar({
  dirty,
  saving,
  onSave,
  onReset,
  message,
  resetLabel = "Reset to original",
  saveLabel = "Save changes",
}: {
  dirty: boolean;
  saving: boolean;
  onSave: () => void;
  onReset?: () => void;
  message?: { tone: "error" | "success"; text: string } | null;
  resetLabel?: string;
  saveLabel?: string;
}) {
  return (
    <div className="sticky bottom-0 z-10 -mx-4 mt-6 flex flex-wrap items-center gap-2 border-t border-ink-900/8 bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6">
      <span className={cn("text-[12.5px] font-medium", dirty ? "text-amber-700" : "text-ink-400")}>
        {saving ? "Saving…" : dirty ? "Unsaved changes" : "All changes saved"}
      </span>
      {message && (
        <span className={cn("text-[12.5px]", message.tone === "error" ? "text-rose-700" : "text-emerald-700")}>{message.text}</span>
      )}
      <div className="ml-auto flex items-center gap-2">
        {onReset && (
          <Btn variant="secondary" size="sm" onClick={onReset} disabled={saving}>
            {resetLabel}
          </Btn>
        )}
        <Btn onClick={onSave} disabled={saving || !dirty} size="sm">
          {saving ? "Saving…" : saveLabel}
        </Btn>
      </div>
    </div>
  );
}

/** Newline-separated list editor — fast for bullet lists and feature lists. */
export function LinesEditor({
  value,
  onChange,
  rows = 4,
  placeholder,
}: {
  value: string[];
  onChange: (next: string[]) => void;
  rows?: number;
  placeholder?: string;
}) {
  return (
    <div>
      <textarea
        rows={rows}
        value={value.join("\n")}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value.split("\n"))}
        onBlur={() => {
          const trimmed = value.filter((line) => line.trim() !== "");
          if (trimmed.length !== value.length) onChange(trimmed);
        }}
        className={textareaCls + " font-mono text-[12.5px]"}
      />
      <span className="mt-1 block text-[11.5px] text-ink-400">One item per line.</span>
    </div>
  );
}

/** Small repeatable list with add/remove, used for arrays of strings. */
export function StringList({
  value,
  onChange,
  addLabel = "Add item",
  placeholder,
}: {
  value: string[];
  onChange: (next: string[]) => void;
  addLabel?: string;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      {value.map((item, i) => (
        <div key={i} className="flex items-center gap-1.5">
          <input
            className={inputCls}
            value={item}
            placeholder={placeholder}
            onChange={(e) => {
              const next = [...value];
              next[i] = e.target.value;
              onChange(next);
            }}
          />
          <button
            type="button"
            aria-label="Remove"
            onClick={() => onChange(value.filter((_, idx) => idx !== i))}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-ink-400 transition hover:bg-rose-50 hover:text-rose-600"
          >
            <X width={15} height={15} />
          </button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...value, ""])} className="inline-flex items-center gap-1 text-[12.5px] font-medium text-accent-600 hover:text-accent-700">
        <Plus width={13} height={13} /> {addLabel}
      </button>
    </div>
  );
}

/** Image slot: preview, upload, URL, alt text. */
export function ImagePicker({
  value,
  onChange,
  prefix,
  hint,
  compact,
}: {
  value: string;
  onChange: (url: string) => void;
  prefix: string;
  hint?: string;
  compact?: boolean;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError(null);
    try {
      const url = await uploadImage(file, prefix);
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={cn("rounded-xl border border-ink-200 p-3", compact ? "" : "sm:p-4")}>
      <div className="flex items-start gap-3">
        <div className={cn("shrink-0 overflow-hidden rounded-lg border border-ink-100 bg-ink-50", compact ? "h-14 w-20" : "h-20 w-28")}>
          {value ? (
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <span className="grid h-full w-full place-items-center text-[10px] text-ink-400">No image</span>
          )}
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <input
            className={inputCls}
            value={value}
            placeholder="/hero-devices.webp or https://…"
            onChange={(e) => onChange(e.target.value)}
          />
          <div className="flex flex-wrap items-center gap-2">
            <Btn variant="secondary" size="sm" type="button" onClick={() => fileRef.current?.click()} disabled={busy}>
              {busy ? "Uploading…" : value ? "Replace image" : "Upload image"}
            </Btn>
            {value && (
              <Btn variant="ghost" size="sm" type="button" onClick={() => onChange("")}>
                Remove
              </Btn>
            )}
            <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp,image/avif,image/svg+xml" className="hidden" onChange={onFile} />
          </div>
          {hint && <p className="text-[11.5px] leading-snug text-ink-400">{hint}</p>}
          {error && <p className="text-[11.5px] text-rose-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="rounded-xl border border-dashed border-ink-200 px-4 py-10 text-center text-[13.5px] text-ink-500">{children}</div>;
}

export function SavedTick({ show }: { show: boolean }) {
  return show ? (
    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-emerald-700">
      <Check width={13} height={13} /> Saved
    </span>
  ) : null;
}
