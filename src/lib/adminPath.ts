/**
 * The dashboard lives on a long, unguessable path instead of `/admin`.
 *
 * Set `VITE_ADMIN_PATH` (e.g. `/studio/8f3c2a91d7`) to change it — the value is
 * baked into the build, so change it and redeploy. This is obscurity only: the
 * real protection is Supabase auth + the `admins` allow-list. Anyone who has the
 * link still needs a password, and `/admin` deliberately shows a plain 404.
 */
const fallback = "/studio/8f3c2a91d7";

// Vite replaces `import.meta.env` with the real env object at build time; the
// cast keeps this safe in plain test bundles where it is undefined.
const env = ((import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {});
const raw = env.VITE_ADMIN_PATH ?? "";
const cleaned = `/${raw.replace(/^\/+|\/+$/g, "")}`.replace(/\/{2,}/g, "/");

export const ADMIN_PATH = cleaned === "/" ? fallback : cleaned;
export const ADMIN_LOGIN_PATH = `${ADMIN_PATH}/login`;
export const ADMIN_DASH_PATH = `${ADMIN_PATH}/dashboard`;

/** True for the secret path and everything under it. */
export function isAdminPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === ADMIN_PATH || path.startsWith(`${ADMIN_PATH}/`);
}

/** True for the bare dashboard URL (no sub-page). */
export function isAdminLoginPath(pathname: string): boolean {
  const path = pathname.replace(/\/+$/, "") || "/";
  return path === `${ADMIN_PATH}/login`;
}

/** Move inside the dashboard without a reload. */
export function goTo(path: string): void {
  if (window.location.pathname === path) return;
  window.history.pushState({}, "", path);
  window.dispatchEvent(new Event("ff:navigate"));
}
