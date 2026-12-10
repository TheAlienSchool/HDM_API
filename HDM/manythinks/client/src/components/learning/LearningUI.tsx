import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronRight,
  Lightbulb,
  X,
} from "lucide-react";
import {
  chapters,
  glossary,
  quizzes,
  sources,
  type ChapterId,
} from "@/lib/learningContent";
import UnitLab from "./UnitLab";

export function Term({
  name,
  children,
  onOpen,
}: {
  name: string;
  children?: React.ReactNode;
  onOpen: (name: string) => void;
}) {
  return (
    <button
      type="button"
      className="term"
      onClick={() => onOpen(name)}
      aria-label={`Define ${name}`}
    >
      {children || name}
    </button>
  );
}
export function Modal({
  kind,
  term,
  onClose,
  onTerm,
  onGo,
  onRestoreFocus,
  visited,
  onReadTerm,
}: {
  kind: "glossary" | "map" | "sources" | null;
  term: string | null;
  onClose: () => void;
  onTerm: (term: string | null) => void;
  onGo: (id: ChapterId) => void;
  onRestoreFocus: () => void;
  visited: string[];
  onReadTerm?: (term: string) => void;
}) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const entries = Object.entries(glossary)
    .filter(([name, val]) =>
      (name + " " + val.definition + " " + val.example)
        .toLowerCase()
        .includes(query)
    )
    .sort(
      ([a], [b]) =>
        Number(b.toLowerCase() === query) - Number(a.toLowerCase() === query)
    );
  const hasUnitLab = (name: string) => ["u", "unit", "u²", "u³"].includes(name);
  return (
    <Dialog.Root
      open={!!kind}
      onOpenChange={open => {
        if (!open) {
          onClose();
          setSearch("");
        }
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="modal-overlay" />
        <Dialog.Content
          className="modal-content"
          onCloseAutoFocus={event => {
            event.preventDefault();
            onRestoreFocus();
          }}
        >
          <div className="modal-top">
            <span className="eyebrow">FIELD GUIDE / MANY THINGS</span>
            <Dialog.Close className="icon-button" aria-label="Close guide">
              <X size={22} />
            </Dialog.Close>
          </div>
          <Dialog.Title>
            {kind === "map"
              ? "Choose our next chapter"
              : kind === "sources"
                ? "References behind our workshop"
                : "Words we can put to work"}
          </Dialog.Title>
          <Dialog.Description>
            {kind === "map"
              ? "We can follow the book in order or take a useful detour. Every chapter is available for exploration. Checkmarks show visits; the mission console tracks learning evidence."
              : kind === "sources"
                ? "Our characters and missions are original inventions. These references support the mathematics, mechanics, and toy-history touchstones."
                : "We can open any word for a plain definition and an example from this adventure. Each symbol has a job we can name."}
          </Dialog.Description>
          {kind === "map" && (
            <div className="chapter-list">
              {chapters.map(c => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => onGo(c.id)}
                  aria-label={`${c.number}: ${c.short}${visited.includes(c.id) ? ", visited" : ", ready to explore"}`}
                >
                  <span className="mono">{c.number}</span>
                  <span>{c.short}</span>
                  {visited.includes(c.id) ? (
                    <Check size={17} aria-hidden="true" />
                  ) : (
                    <ChevronRight size={17} aria-hidden="true" />
                  )}
                </button>
              ))}
            </div>
          )}
          {kind === "glossary" && (
            <>
              <label className="search-label">
                Find a word or symbol
                <input
                  value={search}
                  onChange={e => {
                    setSearch(e.target.value);
                    onTerm(null);
                  }}
                  placeholder="Try u, unit, isosceles, Δ…"
                  type="search"
                />
              </label>
              <button
                type="button"
                className="text-button unit-shortcut"
                onClick={() => {
                  onTerm("u");
                  onReadTerm?.("u");
                }}
              >
                Meet u (unit) :: choose our ruler <ChevronRight size={15} />
              </button>
              {term && glossary[term] && (
                <div className="definition featured">
                  <h3>{term === "u" ? "u (unit)" : term}</h3>
                  <p>{glossary[term].definition}</p>
                  <p className="example">{glossary[term].example}</p>
                  {hasUnitLab(term) && (
                    <UnitLab
                      key={term}
                      initialMeasure={
                        term === "u²"
                          ? "area"
                          : term === "u³"
                            ? "volume"
                            : "length"
                      }
                    />
                  )}
                  <button
                    type="button"
                    className="text-button"
                    onClick={() => onTerm(null)}
                  >
                    Browse every word <ChevronRight size={15} />
                  </button>
                </div>
              )}
              {!term && (
                <div className="glossary-list">
                  {entries.map(([name, val]) => (
                    <details
                      className="definition"
                      key={name}
                      onToggle={event => {
                        if (event.currentTarget.open) onReadTerm?.(name);
                      }}
                    >
                      <summary>
                        {name === "u" ? "u (unit)" : name}
                        <ChevronRight size={16} />
                      </summary>
                      <p>{val.definition}</p>
                      <p className="example">{val.example}</p>
                      {hasUnitLab(name) && (
                        <UnitLab
                          initialMeasure={
                            name === "u²"
                              ? "area"
                              : name === "u³"
                                ? "volume"
                                : "length"
                          }
                        />
                      )}
                    </details>
                  ))}
                  {entries.length === 0 && (
                    <p>Try a broader word such as “side,” “angle,” or “φ.”</p>
                  )}
                </div>
              )}
            </>
          )}
          {kind === "sources" && (
            <>
              <div className="source-list">
                {sources.map(s => (
                  <a
                    href={s.url}
                    key={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {s.title}
                    <ArrowUpRight size={17} />
                  </a>
                ))}
              </div>
              <div className="aside-note">
                <strong>
                  Toy-history touchstones. Independent original figures.
                </strong>
                <p>
                  Transformers reached the American market in 1984, drawing on
                  Japanese Takara toys. Masters of the Universe and G.I. Joe
                  inform our jointed, modular play logic. Pseudo and the
                  workshop figures are original creations in an independent
                  educational adventure. These brand references describe our
                  historical inspirations.
                </p>
              </div>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
export function Checkpoint({
  chapter,
  onComplete,
  done,
}: {
  chapter: ChapterId;
  onComplete: () => void;
  done: boolean;
}) {
  const quiz = quizzes[chapter];
  const [answer, setAnswer] = useState<number | null>(null);
  const [hint, setHint] = useState(false);
  if (!quiz) return null;
  const correct = answer === quiz.correct;
  return (
    <section className="checkpoint">
      <div className="checkpoint-heading">
        <BookOpen size={18} />
        <span className="eyebrow">PAUSE & NOTICE</span>
        {done && (
          <span className="done-mark">
            <Check size={14} />
            Answer checked
          </span>
        )}
      </div>
      <h3>{quiz.question}</h3>
      <div className="quiz-answers">
        {quiz.answers.map((a, i) => (
          <button
            type="button"
            key={a}
            className={`quiz-answer ${answer === i ? (correct ? "correct" : "retry") : ""}`}
            onClick={() => {
              setAnswer(i);
              if (i === quiz.correct) onComplete();
            }}
          >
            <span>{String.fromCharCode(65 + i)}</span>
            {a}
            {answer === i && correct && <Check size={16} />}
          </button>
        ))}
      </div>
      {answer !== null && (
        <p className="quiz-feedback" role="status">
          {correct ? "Exactly. " : "We can look at this detail again. "}
          {correct ? quiz.feedback : quiz.hint}
        </p>
      )}
      <button
        type="button"
        className="text-button hint"
        onClick={() => setHint(!hint)}
        aria-expanded={hint}
      >
        <Lightbulb size={15} />
        {hint ? "Put the hint away" : "Show a useful detail"}
      </button>
      {hint && <p className="hint-copy">{quiz.hint}</p>}
    </section>
  );
}
export function SentenceDecoder() {
  const [selected, setSelected] = useState(0);
  const parts = [
    {
      word: "Remainder",
      meaning: "The piece left after selecting Copy BCD.",
      detail:
        "We first select the smaller similar Copy BCD. Remainder ABD fills the rest of ABC. These names describe each piece’s role in the construction; side lengths and angles determine its classification.",
    },
    {
      word: "Δ",
      meaning: "Read this symbol as “triangle.”",
      detail:
        "Before corner names, Δ stands for a triangle: a closed flat shape with three straight sides. Here ΔABD names the triangular region with corners A, B, and D.",
    },
    {
      word: "ABD",
      meaning: "The names of this triangle’s three corners.",
      detail:
        "We follow A to B to D and back to A. Its boundary consists of AB, BD, and DA. BC is a side of Whole ABC and Copy BCD. We check the sides belonging to the piece we are inspecting.",
    },
    {
      word: "is",
      meaning: "We are making a claim about this shape.",
      detail:
        "A classification claim earns its name by meeting a definition. We check the piece’s lengths and angle measures to decide which claims fit the current ratio.",
    },
    {
      word: "scalene",
      meaning: "All three side lengths are different.",
      detail:
        "At the starting ratio r = 2, AB = 2, BD = 1, and AD = 1.5. These three different lengths establish scalene. When we change r, we check the claim again against the new lengths.",
    },
  ];
  return (
    <section className="decoder">
      <span className="eyebrow">READING THE CLAIM AT STARTING r = 2</span>
      <div className="sentence">
        {parts.map((p, i) => (
          <button
            type="button"
            className={selected === i ? "selected" : ""}
            onClick={() => setSelected(i)}
            aria-pressed={selected === i}
            key={p.word}
          >
            {p.word}
          </button>
        ))}
      </div>
      <div className="decoder-explanation" aria-live="polite">
        <h3>{parts[selected].meaning}</h3>
        <p>{parts[selected].detail}</p>
      </div>
      <p className="plain-translation">
        <strong>All together, at r = 2:</strong> “The remaining three-sided
        piece with corners A, B, and D has three different side lengths.” This
        claim applies to the starting ratio. At exact r = φ, Remainder ABD has
        two equal sides and is isosceles. We evaluate each new setting using its
        own measurements.
      </p>
    </section>
  );
}
