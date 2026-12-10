import { ArrowRight } from "lucide-react";

export const PRACTICE_KEY = "many-thinks-practice-v1";

/** A saved choice wins; otherwise earlier recorded answers mean the path is already chosen. */
export function resolvePractice(saved: string | null, answers: number) {
  if (saved === "on") return true;
  if (saved === "off") return false;
  return answers > 0;
}

export function PracticeInvitation({ onChoose }: { onChoose: () => void }) {
  return (
    <section
      className="mission-console practice-invitation"
      aria-labelledby="practice-title"
    >
      <span className="eyebrow">Practice path · Optional</span>
      <h2 id="practice-title">Practice is here when we want it.</h2>
      <p>
        Every chapter, experiment, and proof is open. The practice path adds
        three experiments to record, a short reflection, and questions that
        return after a gap. The whole path takes about 80 minutes to two hours,
        over as many visits as we like.
      </p>
      <button type="button" className="primary-btn" onClick={onChoose}>
        Walk the practice path <ArrowRight size={17} />
      </button>
    </section>
  );
}

export function PracticeSetAside({ onSetAside }: { onSetAside: () => void }) {
  return (
    <p className="practice-aside">
      <button type="button" className="text-button" onClick={onSetAside}>
        Set the practice path aside
      </button>{" "}
      <span>Our recorded progress stays.</span>
    </p>
  );
}
