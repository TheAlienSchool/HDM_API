import { createRoot } from "react-dom/client";
import Home from "../client/src/pages/Home";
import ErrorBoundary from "../client/src/components/ErrorBoundary";
import "../client/src/index.css";
import "../client/src/experience.css";

// Entry for explorers/many-thinks.html in the HDM Insights Academy.
// js/app.js swaps pages in place and calls hdmPageUnload before each swap;
// unmounting there keeps old copies of the book from staying in memory.
declare global {
  interface Window {
    hdmPageUnload?: (() => void) | null;
  }
}

const container = document.getElementById("many-thinks-root");
if (container) {
  container.replaceChildren();
  const root = createRoot(container);
  root.render(
    <ErrorBoundary>
      <Home />
    </ErrorBoundary>
  );
  window.hdmPageUnload = () => root.unmount();
}
