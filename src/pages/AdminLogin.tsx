import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

/** Move to the dashboard without a full page reload. */
function goToDash() {
  if (window.location.pathname !== "/admin") {
    window.history.pushState({}, "", "/admin");
    window.dispatchEvent(new Event("ff:navigate"));
  }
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
    <div className="flex min-h-screen items-center justify-center bg-ink-50/50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="bg-white p-8 rounded-[32px] shadow-lift border border-ink-900/10">
          <div className="mx-auto mb-8">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-accent-500 text-white">
              <span className="text-[24px]">F</span>
            </div>
          </div>
          <h2 className="mb-1 text-center text-[24px] font-bold tracking-tight text-ink-950">Owner sign in</h2>
          <p className="mt-2 text-center text-sm text-ink-500">
            Sign in to edit the website, read the requests and approve reviews.
          </p>

          {error && (
            <p className="mt-4 text-sm text-red-600 bg-red-50 rounded-lg p-3 text-center">{error}</p>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="block mb-1.5 text-sm font-medium text-ink-700">Email address</label>
              <input
                type="email"
                required
                className="w-full h-11 rounded-xl border border-ink-200 bg-white px-4 text-ink-900 focus:border-ink-950 focus:ring-4 focus:ring-ink-950/8 focus:outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@business.com"
                disabled={loading}
              />
            </div>
            <div>
              <label className="block mb-1.5 text-sm font-medium text-ink-700">Password</label>
              <input
                type="password"
                required
                className="w-full h-11 rounded-xl border border-ink-200 bg-white px-4 text-ink-900 focus:border-ink-950 focus:ring-4 focus:ring-ink-950/8 focus:outline-none"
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
