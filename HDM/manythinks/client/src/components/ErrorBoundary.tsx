import { Component, type ReactNode } from "react";
import { RotateCcw, Triangle } from "lucide-react";

type Props = { children: ReactNode };
type State = { hasError: boolean; error: Error | null };
export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError)
      return (
        <main className="recovery-page">
          <Triangle size={40} strokeWidth={1} />
          <span className="eyebrow">
            MANY THINGS / A PAUSE IN THE TRANSMISSION
          </span>
          <h1>We can return to the page.</h1>
          <p>
            The interface encountered a loading interruption. A reload
            reconnects the scene. Saved learning evidence remains in this
            browser’s journey archive.
          </p>
          <button
            className="primary-btn"
            onClick={() => window.location.reload()}
          >
            <RotateCcw size={16} />
            Reconnect the scene
          </button>
          <button
            className="text-button"
            onClick={() => window.location.assign(window.location.pathname)}
          >
            Return to the cover
          </button>
          <details>
            <summary>Technical details</summary>
            <pre>{this.state.error?.message}</pre>
          </details>
        </main>
      );
    return this.props.children;
  }
}
