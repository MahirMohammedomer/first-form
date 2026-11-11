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

export { ADMIN_PATH, isAdminLoginPath, isAdminPath } from "../../src/lib/adminPath";
