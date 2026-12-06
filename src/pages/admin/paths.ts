export type Path = Array<string | number>;
export type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

export function getAt(root: unknown, path: Path): Json {
  let node: unknown = root;
  for (const key of path) {
    if (node === null || node === undefined) return null;
    node = (node as Record<string | number, unknown>)[key];
  }
  return (node ?? null) as Json;
}

export function clone<T>(value: T): T {
  return structuredClone(value);
}

/** Immutable set, cloning only the nodes along `path`. */
export function setAt<T>(root: T, path: Path, value: unknown): T {
  if (!path.length) return value as T;
  const [head, ...rest] = path;
  const container = (Array.isArray(root) ? [...root] : { ...(root as object) }) as Record<string | number, unknown>;
  container[head] = setAt(container[head], rest, value);
  return container as T;
}

export function removeAt<T>(root: T, path: Path): T {
  if (!path.length) return root;
  const [head, ...rest] = path;
  if (!rest.length) {
    if (Array.isArray(root)) return root.filter((_, i) => i !== Number(head)) as unknown as T;
    const copy = { ...(root as Record<string, unknown>) };
    delete copy[String(head)];
    return copy as unknown as T;
  }
  const container = (Array.isArray(root) ? [...root] : { ...(root as object) }) as Record<string | number, unknown>;
  container[head] = removeAt(container[head], rest);
  return container as T;
}

export function moveInArray<T>(root: T, path: Path, from: number, to: number): T {
  const arr = getAt(root, path) as Json[];
  if (!Array.isArray(arr) || to < 0 || to >= arr.length) return root;
  const next = [...arr];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return setAt(root, path, next);
}

/** Page keys read badly on their own (`services/mobile-apps`), so name them. */
const PAGE_LABELS: Record<string, string> = {
  pages: "Pages",
  services: "Services overview",
  "services/business-websites": "Business websites",
  "services/ecommerce-websites": "E-commerce websites",
  "services/booking-systems": "Booking systems",
  "services/custom-software": "Custom software",
  "services/cms": "CMS websites",
  "services/school-management-system": "School management",
  "services/mobile-apps": "Mobile apps",
  work: "Work (all projects)",
  "work/rolldesk": "Rolldesk case study",
  pricing: "Pricing",
  about: "About",
  faq: "FAQ",
  contact: "Contact",
};

/** Human label for a field, e.g. `hero.title1` → "Hero · Title 1". */
export function labelFor(path: Path): string {
  const words = path
    .map((part) => (typeof part === "number" ? `#${part + 1}` : part))
    .filter(Boolean)
    .map((part) => (part.startsWith("#") ? part : part.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ")))
    .map((part) => (part.startsWith("#") ? part : (PAGE_LABELS[part] ?? part.charAt(0).toUpperCase() + part.slice(1))));
  return words.join(" · ");
}
