import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { ADMIN_DASH_PATH, goTo } from "../lib/adminPath";
import { inputCls } from "./admin/ui";

/** Move to the dashboard without a full page reload. */
function goToDash() {
  goTo(ADMIN_DASH_PATH);
}

export function AdminLogin() {
  const { signIn, user, loading: authLoading, isAdmin } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Already signed in? Go straight through.
  useEffect(() => {
    if (!authLoading && user && isAdmin) goToDash();
  }, [authLoading, user, isAdmin]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await signIn(email, password);
    setLoading(false);
    if (error) {
      setError(error);
      return;
    }
    goToDash();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f5f7] px-4 py-10 sm:px-6">
      <div className="w-full max-w-[420px]">
        <div className="rounded-[28px] bg-white p-7 shadow-[0_30px_90px_-45px_rgba(16,24,40,0.5)] ring-1 ring-ink-900/5 sm:p-8">
          <div className="mb-7 flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-[12px] bg-ink-950 text-[12.5px] font-bold tracking-tight text-white">FF</span>
            <span>
              <span className="block text-[14px] font-semibold leading-tight text-ink-950">Firstform</span>
              <span className="block text-[11.5px] leading-tight text-ink-500">Studio</span>
            </span>
          </div>
          <h2 className="text-[24px] font-semibold tracking-[-0.02em] text-ink-950">Owner sign in</h2>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-ink-500">
            Sign in to edit the website, read the requests and approve reviews.
          </p>

          {error && (
            <p role="alert" className="mt-4 rounded-xl bg-rose-50 px-3.5 py-2.5 text-[13px] text-rose-800 ring-1 ring-rose-200">
              {error}
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-ink-700">Email address</label>
              <input
                type="email"
                required
                className={inputCls}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@business.com"
                disabled={loading}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-[12.5px] font-medium text-ink-700">Password</label>
              <input
                type="password"
                required
                className={inputCls}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
              />
            </div>
            <button
              type="submit"
              className="w-full h-13 rounded-full bg-ink-950 px-6 text-[15px] font-medium text-white shadow-soft transition-all duration-300 hover:bg-ink-800 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
              disabled={loading}
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-ink-500">
            Forgot the password? Reset it from the Supabase dashboard (Authentication → Users), then sign in here.
          </p>
          <p className="mt-2 text-center text-sm text-ink-500">
            <a href="/" className="font-medium text-accent-600 hover:text-accent-700">
              Back to the website
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
