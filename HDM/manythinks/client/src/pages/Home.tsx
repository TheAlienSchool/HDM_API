import { lazy, Suspense, useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Download,
  ExternalLink,
  FileText,
  Footprints,
  Layers3,
  NotebookPen,
  RotateCcw,
  Upload,
  X,
} from "lucide-react";
import { chapters, type ChapterId } from "@/lib/learningContent";
import {
  ASSESSED_CHAPTERS,
  chapterStatus,
  eligibility,
  nextMission,
  practicePoints,
  transferStatus,
} from "@/lib/journeyEngine";
import useJourney from "@/hooks/useJourney";
import { resolveNavigation, type Navigation } from "@/lib/navigation";
import { Modal } from "@/components/learning/LearningUI";
import CinematicCover from "@/components/learning/CinematicCover";
import AnalogAbacus from "@/components/learning/AnalogAbacus";
import {
  PRACTICE_KEY,
  PracticeInvitation,
  PracticeSetAside,
  resolvePractice,
} from "@/components/learning/PracticePath";

const ChapterStory = lazy(() =>
  import("@/components/learning/ChapterStory").then(module => ({
    default: module.ChapterStory,
  }))
);
const MissionConsole = lazy(
  () => import("@/components/learning/MissionConsole")
);
const ProofNotebook = lazy(() => import("@/components/learning/ProofNotebook"));
const InnerChapter = lazy(() => import("@/components/learning/InnerChapter"));
const NAV_KEY = "many-thinks-navigation-v2";
type SceneMode = "guide" | "play" | "proof";
function loadNavigation(): Navigation {
  let saved: unknown = null;
  try {
    saved = JSON.parse(localStorage.getItem(NAV_KEY) || "null");
  } catch {
    /* Session navigation remains available when storage is blocked. */
  }
  return resolveNavigation(saved, window.location.search);
}
const prompts: Partial<Record<ChapterId, string>> = {
  joints:
    "We choose a workshop mission, move a control, and compare the readout. The arm keeps a length while the hinge changes a turn.",
  names:
    "We compare the exact equilateral and right settings, then inspect an obtuse triangle. The side question and the angle question each keep their own answer.",
  split:
    "We reveal the cut, inspect the copy BCD, and inspect the remainder ABD. The whole stays available as our reference.",
  golden:
    "We move r until AD and BD almost match, then set exact φ and inspect the remainder. Close and exact are different kinds of evidence.",
  pentagon:
    "We reveal the triangle, trace the star, and rotate the pentagon. The view moves while the proportions stay together.",
  solids:
    "We inspect each of the five solids, then choose the folding mission and compare the flat net with the closed cube. A face remains the same face through the fold.",
  five: "We change the face and the number of faces. Compare a total below 360°, exactly 360°, and above 360°.",
};

export default function Home() {
  const {
    state,
    dispatch,
    storageAvailable,
    reset,
    exportSave,
    importSave,
    previewSave,
    earlierSave,
  } = useJourney();
  const [nav, setNav] = useState<Navigation>(loadNavigation);
  const [mode, setMode] = useState<SceneMode>("guide");
  const [modal, setModal] = useState<"map" | "glossary" | "sources" | null>(
    null
  );
  const [journal, setJournal] = useState(false);
  const [term, setTerm] = useState<string | null>(null);
  const [resetConfirm, setResetConfirm] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [pendingRestore, setPendingRestore] = useState<{
    text: string;
    answers: number;
  } | null>(null);
  const [innerOpen, setInnerOpen] = useState(false);
  const [navStorage, setNavStorage] = useState(true);
  const [practising, setPractising] = useState(() => {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(PRACTICE_KEY);
    } catch {
      /* The choice lasts for this session when storage is blocked. */
    }
    return resolvePractice(saved, state.answers.length);
  });
  const fileInput = useRef<HTMLInputElement>(null);
  const guideOpener = useRef<HTMLElement | null>(null);
  const guideNavigated = useRef(false);
  const practiceChanged = useRef(false);
  const overview = useRef<HTMLDivElement>(null);
  const current = chapters.find(c => c.id === nav.chapter)!;
  const index = chapters.indexOf(current);
  const statuses = ASSESSED_CHAPTERS.map(id => chapterStatus(state, id));
  const currentStatus = chapterStatus(state, nav.chapter);
  const access = eligibility(state);
  const transfer = transferStatus(state);
  const points = practicePoints(state);
  const hasProgress = state.visits.some(id => id !== "letter");
  const completed = statesCount(s => s.mastered);
  function statesCount(fn: (s: ReturnType<typeof chapterStatus>) => boolean) {
    return statuses.filter(fn).length;
  }
  function focusPage() {
    requestAnimationFrame(() =>
      document.getElementById("book-page")?.focus({ preventScroll: true })
    );
  }
  useEffect(() => {
    try {
      localStorage.setItem(NAV_KEY, JSON.stringify(nav));
    } catch {
      setNavStorage(false);
    }
  }, [nav]);
  useEffect(() => {
    dispatch({ type: "visit", chapter: nav.chapter });
  }, [nav.chapter, dispatch]);
  useEffect(() => {
    const strip = document.querySelector<HTMLElement>(".chapter-strip");
    const active = strip?.querySelector<HTMLElement>('[aria-current="step"]');
    if (strip && active && strip.scrollWidth > strip.clientWidth) {
      strip.scrollLeft +=
        active.getBoundingClientRect().left -
        strip.getBoundingClientRect().left -
        (strip.clientWidth - active.offsetWidth) / 2;
    }
  }, [nav.chapter]);
  useEffect(() => {
    // The pressed button leaves the page, so focus moves to what replaced it.
    if (!practiceChanged.current) return;
    practiceChanged.current = false;
    document.getElementById("practice-place")?.focus({ preventScroll: true });
  }, [practising]);
  useEffect(() => {
    if (!access.eligible) setInnerOpen(false);
  }, [access.eligible]);
  function go(id: ChapterId, requestedMode: SceneMode = "guide") {
    if (modal || journal) guideNavigated.current = true;
    setNav(prev => ({
      chapter: id,
      history:
        id === prev.chapter
          ? prev.history
          : [...prev.history, prev.chapter].slice(-50),
      lastScene: id === "letter" ? prev.lastScene : id,
    }));
    setMode(requestedMode);
    setModal(null);
    setTerm(null);
    setJournal(false);
    setInnerOpen(false);
    setResetConfirm(false);
    dispatch({ type: "visit", chapter: id });
    const query = id === "letter" ? "" : "?chapter=" + id;
    window.history.replaceState(null, "", window.location.pathname + query);
    window.scrollTo({ top: 0, behavior: "instant" });
    focusPage();
  }
  function back() {
    if (!nav.history.length) return;
    const chapter = nav.history.at(-1)!;
    setNav(prev => ({
      ...prev,
      chapter,
      history: prev.history.slice(0, -1),
      lastScene: chapter === "letter" ? prev.lastScene : chapter,
    }));
    setMode("guide");
    setInnerOpen(false);
    dispatch({ type: "visit", chapter });
    window.history.replaceState(
      null,
      "",
      window.location.pathname +
        (chapter === "letter" ? "" : "?chapter=" + chapter)
    );
    window.scrollTo({ top: 0, behavior: "instant" });
    focusPage();
  }
  function choosePractice(on: boolean) {
    setPractising(on);
    try {
      localStorage.setItem(PRACTICE_KEY, on ? "on" : "off");
    } catch {
      /* The choice lasts for this session when storage is blocked. */
    }
    practiceChanged.current = true;
  }
  function openGuide(kind: "map" | "glossary" | "sources") {
    guideOpener.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    guideNavigated.current = false;
    setJournal(false);
    setModal(kind);
  }
  function restoreGuideFocus() {
    if (guideNavigated.current || !guideOpener.current?.isConnected)
      focusPage();
    else guideOpener.current.focus({ preventScroll: true });
  }
  function openTerm(name: string) {
    setTerm(name);
    dispatch({ type: "term", term: name });
    openGuide("glossary");
  }
  function openJournal() {
    guideOpener.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    guideNavigated.current = false;
    setModal(null);
    setJournal(true);
  }
  function nextPractice() {
    const mission = nextMission(state);
    go(mission.chapter, mission.kind === "observe" ? "play" : "guide");
    if (["reflect", "retrieve", "transfer"].includes(mission.kind))
      setTimeout(
        () =>
          document
            .getElementById("mission-console")
            ?.scrollIntoView({ behavior: "instant", block: "start" }),
        50
      );
  }
  function download() {
    const url = URL.createObjectURL(
      new Blob([exportSave()], { type: "application/json" })
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "many-things-journey.json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setSaveMessage(
      "Our journey archive is ready. This file carries local learning evidence and reflections."
    );
  }
  function downloadEarlier() {
    if (!earlierSave) return;
    const url = URL.createObjectURL(
      new Blob([earlierSave], { type: "application/json" })
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "many-things-earlier-save.json";
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  async function restoreFile(file: File) {
    if (file.size > 2_000_000) {
      setSaveMessage(
        "We accept journey files up to 2 MB. Choose the exported JSON archive."
      );
      return;
    }
    try {
      const text = await file.text();
      const preview = previewSave(text);
      setPendingRestore(preview.ok ? { text, answers: preview.answers } : null);
      setSaveMessage(preview.ok ? "" : preview.message);
    } catch {
      setSaveMessage(
        "The archive could use another look. Choose an exported journey JSON file."
      );
    } finally {
      if (fileInput.current) fileInput.current.value = "";
    }
  }
  function confirmRestore() {
    if (!pendingRestore) return;
    const result = importSave(pendingRestore.text);
    setPendingRestore(null);
    setSaveMessage(result.message);
    if (result.ok) {
      if (pendingRestore.answers > 0) choosePractice(true);
      setInnerOpen(false);
      setJournal(false);
      go("letter");
    }
  }
  const answerCount = (n: number) =>
    `${n} recorded ${n === 1 ? "answer" : "answers"}`;
  const rows = [
    {
      label: "Guidance",
      value: statesCount(s => s.guide),
      max: 7,
      detail:
        "We acknowledge each chapter after reading the guidance. Seven chapters give the journey its structure.",
    },
    {
      label: "Experiments",
      value: statuses.reduce((sum, s) => sum + s.observationCount, 0),
      max: 21,
      detail:
        "Each recorded bead comes from a specific demo action. Three comparisons per chapter keep the evidence connected to the model.",
    },
    {
      label: "Reflections",
      value: statesCount(s => s.reflectionReady),
      max: 7,
      detail:
        "We archive a relationship in our own words. Reflections are self-reported records, with room for deeper understanding over time.",
    },
    {
      label: "Returning knowledge",
      value: statuses.reduce((sum, s) => sum + s.retrievalCredits, 0),
      max: 42,
      detail:
        "We retrieve each core relationship twice, with other scored questions between returns. Hints support practice; independent answers carry retention evidence.",
    },
    {
      label: "Connections",
      value: transfer.answered,
      max: 8,
      detail: access.foundationsReady
        ? "The final practice carries familiar relationships into eight new settings. Six independent answers across five domains complete the connection."
        : "The final practice opens after all seven foundations reach demonstrated mastery. We move at the pace of the evidence.",
    },
  ];
  return (
    <div className="adventure-shell">
      <a href="#book-page" className="skip-link" onClick={focusPage}>
        Skip to the adventure
      </a>
      <header className="site-header">
        <button
          className="brand"
          onClick={() => go("letter")}
          aria-label="Return to the adventure cover"
        >
          <span className="brand-symbol">
            Δ<span>·</span>
          </span>
          <span>
            <strong>
              THE <span className="gold-glyph">Å</span>LïEN SCöÕL for Creative
              Thinking
            </strong>
            <small>
              Creative Thïnking with Åwareness :: t
              <span className="gold-glyph">Å</span>s
            </small>
          </span>
        </button>
        <div className="header-controls">
          {practising && (
            <span className="practice-pill">
              <span>◈</span>
              {points} PRACTICE POINTS
            </span>
          )}
          <nav aria-label="Adventure guides">
            <button
              aria-label="Open chapter map"
              onClick={() => openGuide("map")}
            >
              <Compass size={16} />
              <span>Map</span>
            </button>
            <button
              aria-label="Open glossary"
              onClick={() => {
                setTerm(null);
                openGuide("glossary");
              }}
            >
              <BookOpen size={16} />
              <span>Glossary</span>
            </button>
            <button aria-label="Open reflection journal" onClick={openJournal}>
              <NotebookPen size={16} />
              <span>Journal</span>
            </button>
            <button
              aria-label="Open sources and inspiration"
              onClick={() => openGuide("sources")}
            >
              <ExternalLink size={15} />
              <span>Sources</span>
            </button>
          </nav>
        </div>
      </header>
      <div className="top-coordinate">
        <span>GEOMETRY / VOL. 01 :: A PLAYABLE BOOK</span>
        <span className="current-coordinate">
          {nav.chapter === "letter"
            ? "THE OPENING MOVE"
            : nav.chapter === "return"
              ? "THE RETURN"
              : `CHAPTER ${current.number} / 07 LEARNING CHAPTERS`}
          {practising && (
            <>
              {" "}
              <span>·</span> {completed}/7 MASTERED
            </>
          )}
        </span>
      </div>
      <main id="book-page" tabIndex={-1}>
        {innerOpen && access.eligible ? (
          <Suspense
            fallback={
              <div className="pause-card" role="status">
                We prepare the next page.
              </div>
            }
          >
            <InnerChapter
              eligible={access.eligible}
              onExit={() => {
                setInnerOpen(false);
                focusPage();
              }}
            />
          </Suspense>
        ) : nav.chapter === "letter" ? (
          <>
            <CinematicCover
              onBegin={() => go("joints")}
              onResume={() => go(nav.lastScene)}
              onMap={() =>
                overview.current?.scrollIntoView({
                  behavior: window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                  ).matches
                    ? "instant"
                    : "smooth",
                })
              }
              hasProgress={hasProgress}
            />
            <div className="journey-overview" ref={overview} id="journey-map">
              <section
                className="route-board"
                aria-label="Choose a learning chapter"
              >
                <div className="route-heading">
                  <h2>Seven moves. One journey.</h2>
                  <span>
                    {practising
                      ? "EXPLORE / PRACTICE / RETURN"
                      : "EXPLORE FREELY"}
                  </span>
                </div>
                {chapters
                  .filter(c => c.id !== "letter")
                  .map(c => {
                    const status = chapterStatus(state, c.id);
                    return (
                      <button
                        key={c.id}
                        className="route-line"
                        onClick={() => go(c.id)}
                      >
                        <span>{c.number}</span>
                        <span className="route-label">
                          <strong>{c.short}</strong>
                          <small>{c.subtitle}</small>
                        </span>
                        {practising && (
                          <span className="route-mini-track" aria-hidden="true">
                            {Array.from({ length: 5 }, (_, i) => (
                              <span
                                key={i}
                                className={
                                  i <
                                  (status.guide ? 1 : 0) +
                                    (status.observationCount === 3 ? 1 : 0) +
                                    (status.reflectionReady ? 1 : 0) +
                                    (status.retainedCount > 0 ? 1 : 0) +
                                    (status.mastered ? 1 : 0)
                                    ? "filled"
                                    : ""
                                }
                              />
                            ))}
                          </span>
                        )}
                        <span
                          className={`route-status ${status.mastered ? "mastered" : ""}`}
                        >
                          {c.id === "return"
                            ? "CONNECT"
                            : status.mastered
                              ? "MASTERED"
                              : status.visited
                                ? practising
                                  ? "IN MOTION"
                                  : "VISITED"
                                : "EXPLORE"}
                        </span>
                        <ArrowRight size={14} />
                      </button>
                    );
                  })}
                <p className="engine-note">
                  {practising
                    ? "We explore every chapter freely. Mastery comes from experiments, reflections, and consistent answers. Practice points record learning within this adventure."
                    : "Every chapter is open. We can read them in order or start with whichever interests us."}
                </p>
              </section>
              <div id="practice-place" tabIndex={-1}>
                {practising ? (
                  <>
                    <AnalogAbacus
                      rows={rows}
                      points={points}
                      onPractice={nextPractice}
                    />
                    <PracticeSetAside
                      onSetAside={() => choosePractice(false)}
                    />
                  </>
                ) : (
                  <PracticeInvitation onChoose={() => choosePractice(true)} />
                )}
              </div>
            </div>
          </>
        ) : (
          <>
            <section className="chapter-heading">
              <div className="chapter-eyebrow">
                <button
                  className="text-button"
                  onClick={back}
                  disabled={!nav.history.length}
                >
                  <ArrowLeft size={15} />
                  Back along the route
                </button>
                {practising && (
                  <span className="chapter-status-bar">
                    <span
                      className={`status-bead ${currentStatus.mastered ? "mastered" : ""}`}
                    />
                    {currentStatus.mastered
                      ? "DEMONSTRATED MASTERY"
                      : nav.chapter === "return"
                        ? "CONNECT THE RELATIONSHIPS"
                        : "UNDERSTANDING IN MOTION"}
                  </span>
                )}
              </div>
              <div className="eyebrow">{current.tag}</div>
              <h1>{current.title}</h1>
              <p>{current.subtitle}</p>
            </section>
            <nav className="chapter-strip" aria-label="Book chapters">
              {chapters.map(c => (
                <button
                  key={c.id}
                  className={`${nav.chapter === c.id ? "current" : ""} ${chapterStatus(state, c.id).mastered ? "completed" : ""}`}
                  onClick={() => go(c.id)}
                  aria-current={nav.chapter === c.id ? "step" : undefined}
                  title={c.short}
                >
                  <span>{c.number}</span>
                  <small>{c.id === "letter" ? "The cover" : c.short}</small>
                </button>
              ))}
            </nav>
            {nav.chapter !== "return" && (
              <div className="scene-toolbar">
                <div
                  className="scene-tabs"
                  role="tablist"
                  aria-label="Chapter perspectives"
                >
                  {(
                    [
                      { id: "guide", label: "Read the scene", Icon: BookOpen },
                      {
                        id: "play",
                        label: "Run the experiment",
                        Icon: Layers3,
                      },
                      { id: "proof", label: "Show the work", Icon: FileText },
                    ] as const
                  ).map(item => (
                    <button
                      key={item.id}
                      role="tab"
                      id={`tab-${item.id}`}
                      aria-controls="scene-content"
                      aria-selected={mode === item.id}
                      className={mode === item.id ? "active" : ""}
                      onClick={() => setMode(item.id)}
                    >
                      <item.Icon size={14} />
                      {item.label}
                    </button>
                  ))}
                </div>
                <button
                  className="text-button"
                  onClick={() =>
                    document
                      .getElementById("mission-console")
                      ?.scrollIntoView({ behavior: "instant" })
                  }
                >
                  {practising ? "Practice & record" : "Practice · optional"}{" "}
                  <ArrowRight size={12} />
                </button>
              </div>
            )}
            <article className="book-content" key={nav.chapter}>
              <Suspense
                fallback={
                  <p className="pause-card" role="status">
                    We prepare the chapter’s working parts.
                  </p>
                }
              >
                <div
                  id="scene-content"
                  role="tabpanel"
                  aria-labelledby={
                    nav.chapter === "return" ? undefined : `tab-${mode}`
                  }
                >
                  <div
                    hidden={mode === "proof" && nav.chapter !== "return"}
                    className={`scene-mode-${mode}`}
                  >
                    {mode === "play" && prompts[nav.chapter] && (
                      <p className="play-prompt">{prompts[nav.chapter]}</p>
                    )}
                    <ChapterStory
                      chapter={nav.chapter}
                      onTerm={openTerm}
                      onGo={go}
                    />
                  </div>
                  {mode === "proof" && nav.chapter !== "return" && (
                    <ProofNotebook chapter={nav.chapter} />
                  )}
                </div>
                <div id="mission-console">
                  <div id="practice-place" tabIndex={-1}>
                    {practising ? (
                      <>
                        <Suspense
                          fallback={
                            <p className="pause-card" role="status">
                              We prepare the practice path.
                            </p>
                          }
                        >
                          <MissionConsole
                            chapter={nav.chapter}
                            state={state}
                            dispatch={dispatch}
                            onGo={go}
                          />
                        </Suspense>
                        <PracticeSetAside
                          onSetAside={() => choosePractice(false)}
                        />
                      </>
                    ) : (
                      <PracticeInvitation
                        onChoose={() => choosePractice(true)}
                      />
                    )}
                  </div>
                </div>
              </Suspense>
            </article>
            {nav.chapter === "return" && access.eligible && (
              <button
                className="primary-btn"
                onClick={() => {
                  setInnerOpen(true);
                  window.scrollTo({ top: 0, behavior: "instant" });
                  focusPage();
                }}
              >
                Read Pseudo’s next page <ArrowRight size={17} />
              </button>
            )}
            <section className="book-bottom">
              <div>
                <span className="eyebrow">OUR JOURNEY RECORD</span>
                <p>
                  {practising ? (
                    <>
                      {completed} of 7 foundations mastered <span>·</span>{" "}
                      {points} practice points
                    </>
                  ) : (
                    <>
                      {state.visits.filter(id => id !== "letter").length} of 8
                      chapters visited
                    </>
                  )}
                </p>
                <small>
                  {storageAvailable && navStorage
                    ? "Our place lives in this browser. Export an archive to carry the journey between devices."
                    : "Our place lives in this open session. Export an archive to preserve the journey."}
                </small>
              </div>
              {index < chapters.length - 1 ? (
                <button
                  className="primary-btn"
                  onClick={() => go(chapters[index + 1].id)}
                >
                  Turn the page <ArrowRight size={17} />
                </button>
              ) : (
                <button
                  className="primary-btn"
                  onClick={practising ? nextPractice : () => go("letter")}
                >
                  {practising
                    ? "Follow the next useful move"
                    : "Choose another chapter"}{" "}
                  <Footprints size={17} />
                </button>
              )}
            </section>
          </>
        )}
      </main>
      <footer className="site-footer">
        <div>
          <strong>
            MANY THINGS / t<span className="gold-glyph">Å</span>s
          </strong>
          <a
            href="https://thealienschool.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            THE ÅLïEN SCöÕL <ExternalLink size={10} />
          </a>
        </div>
        <div className="save-tools">
          <button className="text-button" onClick={download}>
            <Download size={13} />
            Save journey
          </button>
          <button
            className="text-button"
            onClick={() => fileInput.current?.click()}
          >
            <Upload size={13} />
            Restore archive
          </button>
          {earlierSave && (
            <button className="text-button" onClick={downloadEarlier}>
              <Download size={13} />
              Keep an earlier save
            </button>
          )}
          <button
            className="text-button"
            onClick={() => setResetConfirm(!resetConfirm)}
            aria-expanded={resetConfirm}
          >
            <RotateCcw size={13} />
            Begin again
          </button>
        </div>
        <input
          ref={fileInput}
          type="file"
          accept=".json,application/json"
          hidden
          aria-label="Choose an exported journey archive"
          onChange={e => {
            const file = e.target.files?.[0];
            if (file) void restoreFile(file);
          }}
        />
        {saveMessage && (
          <p className="save-message" role="status">
            {saveMessage}
          </p>
        )}
        {pendingRestore && (
          <div className="reset-confirm" role="alert">
            <span>
              This archive holds {answerCount(pendingRestore.answers)}. Our
              current journey holds {answerCount(state.answers.length)}.
              Restoring replaces the current journey.
            </span>
            <button className="small-btn" onClick={confirmRestore}>
              Restore this archive
            </button>
            <button
              className="text-button"
              onClick={() => setPendingRestore(null)}
            >
              Keep this journey
            </button>
          </div>
        )}
        {resetConfirm && (
          <div className="reset-confirm">
            <span>
              We begin a fresh journey. Export the current archive to keep these
              reflections.
            </span>
            <button
              className="small-btn"
              onClick={() => {
                reset();
                try {
                  localStorage.removeItem(NAV_KEY);
                  localStorage.removeItem(PRACTICE_KEY);
                } catch {
                  /* Session reset remains effective. */
                }
                setNav({ chapter: "letter", history: [], lastScene: "joints" });
                setResetConfirm(false);
                setPractising(false);
                setInnerOpen(false);
                setSaveMessage("A fresh journey is ready.");
                window.history.replaceState(null, "", window.location.pathname);
                window.scrollTo({ top: 0, behavior: "instant" });
                focusPage();
              }}
            >
              Begin a fresh journey
            </button>
            <button
              className="text-button"
              onClick={() => setResetConfirm(false)}
            >
              Keep this journey
            </button>
          </div>
        )}
      </footer>
      <Modal
        kind={modal}
        term={term}
        onTerm={setTerm}
        onClose={() => {
          setModal(null);
          setTerm(null);
        }}
        onGo={go}
        onRestoreFocus={restoreGuideFocus}
        visited={state.visits}
        onReadTerm={name => dispatch({ type: "term", term: name })}
      />
      <Dialog.Root open={journal} onOpenChange={setJournal}>
        <Dialog.Portal>
          <Dialog.Overlay className="modal-overlay" />
          <Dialog.Content
            className="modal-content"
            onCloseAutoFocus={e => {
              e.preventDefault();
              restoreGuideFocus();
            }}
          >
            <div className="modal-top">
              <span className="eyebrow">OUR TRAVELER’S LOG</span>
              <Dialog.Close
                className="icon-button"
                aria-label="Close reflection journal"
              >
                <X size={22} />
              </Dialog.Close>
            </div>
            <Dialog.Title>Understanding leaves a trace.</Dialog.Title>
            <Dialog.Description>
              We record the relationships in our own words, then return with a
              new view.
            </Dialog.Description>
            <div className="journey-journal">
              {statuses.some(s => s.reflectionReady) ? (
                statuses
                  .filter(s => s.reflectionReady)
                  .map(s => (
                    <div className="journal-entry" key={s.id}>
                      <span>
                        {chapters.find(c => c.id === s.id)?.short.toUpperCase()}{" "}
                        {s.mastered && <Check size={12} />}
                      </span>
                      <p style={{ whiteSpace: "pre-wrap" }}>{s.reflection}</p>
                    </div>
                  ))
              ) : (
                <p>
                  Our first reflection begins inside a chapter’s practice
                  console. We can record what moved, what stayed, and the
                  relationship we would carry forward.
                </p>
              )}
            </div>
            <p className="engine-note">
              Words explored ::{" "}
              {state.terms.length
                ? state.terms.join(" · ")
                : "Our glossary is ready whenever a word needs a closer look."}
            </p>
            <AnalogAbacus
              rows={rows}
              points={points}
              onPractice={nextPractice}
            />
            <p className="engine-note">
              Practice points belong to this learning tool. Formal course
              accreditation follows the standards of its awarding institution.
            </p>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
