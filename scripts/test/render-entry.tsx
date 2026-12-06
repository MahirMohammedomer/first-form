import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import App from "../../src/App";

export async function mount(pathname: string, lang?: "en" | "am"): Promise<{ html: () => string; unmount: () => void }> {
  if (lang) window.localStorage.setItem("firstform-lang", lang);
  window.history.replaceState({}, "", pathname);

  const container = document.createElement("div");
  container.id = `root-${Math.random().toString(36).slice(2)}`;
  document.body.appendChild(container);

  const root: Root = createRoot(container);
  await act(async () => {
    root.render(<App />);
  });
  // Let the provider promises settle (fetch is synchronous in the stub, but
  // React still needs a tick to flush the state updates).
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 40));
  });

  return {
    html: () => document.body.innerHTML,
    unmount: () => {
      act(() => root.unmount());
      container.remove();
    },
  };
}

/** Click the first button whose trimmed label matches, then let React settle. */
export async function clickButton(label: string): Promise<boolean> {
  const button = [...document.querySelectorAll("button")].find((node) => (node.textContent ?? "").trim() === label);
  if (!button) return false;
  await act(async () => {
    button.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  return true;
}

/** Click the first button whose label contains `label` (it may carry a badge). */
export async function clickButtonContaining(label: string): Promise<boolean> {
  const button = [...document.querySelectorAll("button")].find((node) => (node.textContent ?? "").includes(label));
  if (!button) return false;
  await act(async () => {
    button.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  return true;
}

/** Type into the first input holding `value`, the way a browser would. */
export async function typeInto(value: string, next: string): Promise<boolean> {
  const input = [...document.querySelectorAll("input")].find((node) => node.value === value) as HTMLInputElement | undefined;
  if (!input) return false;
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  await act(async () => {
    setter?.call(input, next);
    input.dispatchEvent(new window.Event("input", { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  return true;
}

/** Type into the textarea whose placeholder starts with `placeholder`, the way a browser would. */
export async function typeIntoTextarea(placeholder: string, next: string): Promise<boolean> {
  const area = [...document.querySelectorAll("textarea")].find((node) =>
    (node.getAttribute("placeholder") ?? "").startsWith(placeholder),
  ) as HTMLTextAreaElement | undefined;
  if (!area) return false;
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
  await act(async () => {
    setter?.call(area, next);
    area.dispatchEvent(new window.Event("input", { bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 30));
  });
  return true;
}

/** Click the first anchor pointing at `href`, the way a visitor would. */
export async function clickLink(href: string): Promise<boolean> {
  const link = [...document.querySelectorAll("a")].find((node) => node.getAttribute("href") === href);
  if (!link) return false;
  await act(async () => {
    link.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true, button: 0 }));
    await new Promise((resolve) => setTimeout(resolve, 40));
  });
  return true;
}

export { ADMIN_PATH, isAdminLoginPath, isAdminPath } from "../../src/lib/adminPath";
