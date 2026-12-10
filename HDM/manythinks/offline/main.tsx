import { createRoot } from "react-dom/client";
import Home from "../client/src/pages/Home";
import ErrorBoundary from "../client/src/components/ErrorBoundary";
import { ThemeProvider } from "../client/src/contexts/ThemeContext";
import { TooltipProvider } from "../client/src/components/ui/tooltip";
import { Toaster } from "../client/src/components/ui/sonner";
import "../client/src/index.css";
import "../client/src/experience.css";

createRoot(document.getElementById("root")!).render(
  <ErrorBoundary>
    <ThemeProvider defaultTheme="light">
      <TooltipProvider>
        <Toaster />
        <Home />
      </TooltipProvider>
    </ThemeProvider>
  </ErrorBoundary>
);
