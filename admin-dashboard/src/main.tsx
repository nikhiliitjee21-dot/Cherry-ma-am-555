import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { AppErrorBoundary } from "./components/layout/AppErrorBoundary.tsx";
import "katex/dist/katex.min.css";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppErrorBoundary fallbackTitle="Admin Portal Paused">
      <App />
    </AppErrorBoundary>
  </StrictMode>
);
