import path from "path";
import { fileURLToPath } from "url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// The default build ships hashed JS/CSS files: the browser caches them across
// visits and can parse the page while the script is still streaming. Set
// SINGLE_FILE=1 for a one-document build (e.g. dropping it on a static host
// that only serves HTML).
const singleFile = process.env.SINGLE_FILE === "1";

export default defineConfig({
  plugins: [react(), tailwindcss(), ...(singleFile ? [viteSingleFile()] : [])],
  // Arena serves the dev/preview server behind a proxy host, so allow any host.
  server: { host: true, allowedHosts: true },
  preview: { host: true, allowedHosts: true },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  build: {
    target: "es2020",
    cssCodeSplit: false,
    reportCompressedSize: true,
    rollupOptions: {
      output: {
        // Keep the vendor code in its own long-lived file.
        manualChunks: (id) =>
          id.includes("node_modules/react") || id.includes("node_modules/scheduler")
            ? "react"
            : undefined,
      },
    },
  },
});
