import { ArrowRight, Compass } from "lucide-react";
import { useEffect } from "react";

export default function NotFound() {
  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);
    if (window.location.pathname.replace(/\/$/, "") !== "/404")
      window.location.replace("/404");
    return () => robots.remove();
  }, []);
  return (
    <main className="recovery-page">
      <Compass size={40} strokeWidth={1} />
      <span className="eyebrow">404 / A DIFFERENT COORDINATE</span>
      <h1>The adventure begins here.</h1>
      <p>
        This address leads beyond our chapter map. The cover brings the journey,
        glossary, experiments, and saved learning evidence together.
      </p>
      <a href="/" className="primary-btn">
        Return to the cover <ArrowRight size={16} />
      </a>
    </main>
  );
}
