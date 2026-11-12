import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import type { Lang } from "../i18n";
import { matchRoute, pathLang, withLang, type Route } from "./routes";

/**
 * A 2 kB router: real URLs, real links, the History API. No dependency, no
 * render-blocking route manifest — every page is a plain component that the
 * bundler already knows about.
 */

interface RouterValue {
  pathname: string;
  route: Route | null;
  lang: Lang;
  navigate: (to: string, options?: { replace?: boolean }) => void;
}

const RouterContext = createContext<RouterValue | null>(null);

function readPath(): string {
  if (typeof window === "undefined") return "/";
  return `${window.location.pathname}${window.location.search}`;
}

function scrollToTarget(to: string) {
  const hash = to.split("#")[1];
  if (!hash) {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    return;
  }
  // Wait for the new page to paint before jumping to the anchor.
  window.requestAnimationFrame(() => {
    const el = document.getElementById(hash);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

export function RouterProvider({ children, initialPath }: { children: ReactNode; initialPath?: string }) {
  const [pathname, setPathname] = useState(() => initialPath ?? readPath());

  useEffect(() => {
    const sync = () => setPathname(readPath());
    window.addEventListener("popstate", sync);
    window.addEventListener("ff:navigate", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("ff:navigate", sync);
    };
  }, []);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (typeof window === "undefined") return;
    const url = new URL(to, window.location.origin);
    const sameLocation = url.pathname === window.location.pathname && url.search === window.location.search;

    if (options?.replace) window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
    else if (!sameLocation) window.history.pushState({}, "", `${url.pathname}${url.search}${url.hash}`);

    window.dispatchEvent(new Event("ff:navigate"));
    scrollToTarget(to);
  }, []);

  const route = useMemo(() => matchRoute(pathname), [pathname]);
  const lang = useMemo(() => pathLang(pathname).lang, [pathname]);

  const value = useMemo<RouterValue>(() => ({ pathname, route, lang, navigate }), [pathname, route, lang, navigate]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter(): RouterValue {
  const value = useContext(RouterContext);
  if (!value) throw new Error("useRouter must be used inside <RouterProvider>");
  return value;
}

type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; children: ReactNode };

/** An anchor that keeps the URL real (crawlers see it) and stays client-side. */
export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handle = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (rest.target === "_blank" || rest.download) return;
    if (/^(https?:|mailto:|tel:)/.test(to)) return;
    event.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handle} {...rest}>
      {children}
    </a>
  );
}

/** Link to a canonical path in a given language. */
export function LocaleLink({
  path,
  lang,
  children,
  ...rest
}: Omit<LinkProps, "to"> & { path: string; lang: Lang }) {
  return (
    <Link to={withLang(path, lang)} {...rest}>
      {children}
    </Link>
  );
}
