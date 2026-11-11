import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { supabase } from "../lib/supabase";
import { type User } from "@supabase/supabase-js";

interface AuthCtx {
  user: User | null;
  loading: boolean;
  /** true only for accounts listed in public.admins — not for any logged-in user */
  isAdmin: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const Ctx = createContext<AuthCtx | null>(null);

/** Ask the database whether the signed-in account is on the owner allow-list. */
async function checkAdmin(userId: string): Promise<boolean> {
  if (!supabase) return false;
  const { data, error } = await supabase.from("admins").select("user_id").eq("user_id", userId).maybeSingle();
  if (error) {
    // A missing table or a network error must never grant access.
    console.warn("Admin check failed:", error.message);
    return false;
  }
  return Boolean(data);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    const resolve = async (next: User | null) => {
      setUser(next);
      setIsAdmin(next ? await checkAdmin(next.id) : false);
      setLoading(false);
    };

    void supabase.auth.getUser().then(({ data }) => resolve(data.user ?? null));

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      void resolve(session?.user ?? null);
    });
    return () => sub?.subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!supabase) return { error: "The database is not configured (missing .env.local)." };
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message ?? null };
  };

  const signOut = async () => {
    await supabase?.auth.signOut();
  };

  const value = useMemo<AuthCtx>(
    () => ({ user, loading, isAdmin, signIn, signOut }),
    [user, loading, isAdmin],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
