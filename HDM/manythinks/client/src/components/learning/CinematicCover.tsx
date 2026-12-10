import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  Play,
  Plus,
  Minus,
  Radio,
  RotateCcw,
} from "lucide-react";
import coverPseudo from "@/assets/cover-pseudo.webp";

type Props = {
  onBegin: () => void;
  onResume: () => void;
  onMap: () => void;
  hasProgress: boolean;
};
export default function CinematicCover({
  onBegin,
  onResume,
  onMap,
  hasProgress,
}: Props) {
  const [transmission, setTransmission] = useState(false);
  const [angle, setAngle] = useState(0);
  return (
    <>
      <section className="cinematic-cover" aria-labelledby="cover-title">
        <div className="cover-title-block">
          <div className="cover-eyebrow">
            <span className="signal-light" />
            PSEUDO PRESENTS / A PLAYABLE GEOMETRY BOOK
          </div>
          <h1 id="cover-title">
            Many Things
            <br />
            Can Be <span>Triangle</span>
            <br />
            At Once<span className="title-period">.</span>
          </h1>
          <p className="cover-deck">
            One shape. Several truths.
            <br />A whole new way to see the pieces.
          </p>
          <div className="cover-actions">
            <button
              className="launch-btn"
              onClick={hasProgress ? onResume : onBegin}
            >
              <Play size={15} fill="currentColor" />
              {hasProgress ? "Continue the journey" : "Open the adventure"}
              <ArrowRight size={18} />
            </button>
            <button className="cover-map-btn" onClick={onMap}>
              Read the route <ArrowDown size={15} />
            </button>
          </div>
          <div className="cover-coordinates">
            <span>FOR KAMAU ZUBERI AKABUEZE</span>
            <span>FROM POINTS :: TO PLATONIC SOLIDS</span>
          </div>
        </div>
        <div className="cover-stage">
          <img
            className="pseudo-portrait"
            src={coverPseudo}
            alt="Pseudo, an original articulated geometric wizard, holding a wireframe solid above a cube pedestal"
            fetchPriority="high"
          />
          <div className="stage-top">
            <span>FIGURE 001</span>
            <span>THE SHAPE OF A QUESTION</span>
          </div>
          <div className="stage-reticle" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div
            className="stage-frame"
            style={{ transform: `rotate(${angle}deg)` }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 200 200">
              <path
                d="M100 12L186 165H14Z"
                fill="none"
                stroke="currentColor"
                strokeWidth=".8"
              />
              <circle
                cx="100"
                cy="100"
                r="90"
                fill="none"
                stroke="currentColor"
                strokeWidth=".5"
                strokeDasharray="2 5"
              />
            </svg>
          </div>
          <div className="stage-controls">
            <span>CHANGE THE FRAME</span>
            <button
              aria-label="Rotate the frame left"
              onClick={() => setAngle(v => v - 15)}
            >
              <Minus size={15} />
            </button>
            <output aria-live="polite">{angle}°</output>
            <button
              aria-label="Rotate the frame right"
              onClick={() => setAngle(v => v + 15)}
            >
              <Plus size={15} />
            </button>
            <button
              aria-label="Reset frame rotation"
              onClick={() => setAngle(0)}
            >
              <RotateCcw size={13} />
            </button>
          </div>
          <div className="stage-caption">
            <span>COLLECT THE UNDERSTANDING.</span>
            <span>THE FIGURE COMES WITH QUESTIONS.</span>
          </div>
        </div>
      </section>
      <div className="transmission-bar">
        <button
          onClick={() => setTransmission(!transmission)}
          aria-expanded={transmission}
        >
          <Radio size={17} />
          <span>TRANSMISSION / GOLDEN TRIANGLES</span>
          <span className="transmission-status">
            {transmission ? "MESSAGE OPEN" : "OPEN MESSAGE"}
          </span>
          {transmission ? <Minus size={15} /> : <Plus size={15} />}
        </button>
        {transmission && (
          <div className="transmission-copy">
            <div>
              <span>FROM PSEUDO / TO KAMAU</span>
              <h2>“The ruler has entered the chat.”</h2>
            </div>
            <div>
              <p>
                “We begin with an attachment. Three corners. One cut. A sentence
                wearing a rather expensive vocabulary.”
              </p>
              <p>
                “We can take the sentence apart, learn each moving piece, and
                build the meaning ourselves. Geometry supplies the rules.
                Curiosity chooses the route.”
              </p>
              <small>
                Pseudo and the message belong to our original learning story.
                The actual sender’s intention remains an open question.
              </small>
            </div>
          </div>
        )}
      </div>
      <section className="cover-invitation">
        <div>
          <span className="eyebrow">THE OPENING MOVE</span>
          <h2>
            Small moves.
            <br />
            Extraordinary connections.
          </h2>
        </div>
        <p>
          We turn a joint. Name a corner. Make a cut. Follow a proportion. Fold
          a face into a solid. Each experiment carries a proof, a reflection,
          and a chance to bring the idea back in a new setting.
        </p>
        <button className="text-button" onClick={onBegin}>
          Begin with a point <ArrowRight size={17} />
        </button>
      </section>
    </>
  );
}
