import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { applyPerfMode } from "./lib/perf";

// Decide before the first paint so nothing heavy is even scheduled.
applyPerfMode();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
