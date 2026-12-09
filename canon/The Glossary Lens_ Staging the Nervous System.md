# The Glossary Lens :: Staging the Nervous System

*Staged 2026-12-08. A build brief for KzA's review. Each register waits for KzA's voice before anything ships.*

---

## The punch

**Mermaid first.** Draw the glossary as a nervous system before painting it as an interface. Every term is a neuron. Every relation is a synapse. Once the pathways exist as data, Mermaid shows them, p5.js plays them, and PixiJS lets a visitor walk them. All three read the same spine.

KzA's framing: Mermaid as mycelial design, a way to hear the shape of a field by its echoes. That is exactly what a graph of meaning does: a pulse sent from one term returns from every term it touches.

---

## What already exists (the living tissue)

| Tissue | Where | What it holds |
| --- | --- | --- |
| 63 glossary terms | `active-insights/active-insights-glossary.json` | term, aliases, category, tooltip, expanded, why it matters, source |
| Mycelial threads | `active-insights/glossary-echoes.json` | which terms echo inside BLOOM's 12 faces and cards |
| The tooltip engine | `active-insights/tas-tooltips.js` | hover tooltip, click-open modal, auto-annotation; loaded today by the PING™ course |
| The four movements | hub, Map atlas, `js/sonic-field.js` | Notice · Name · Measure · Live, each with its own root tone |
| The visitor's trace | `hia_visited_v1` (localStorage) | which instruments a visitor has opened, in this browser |
| The four-register entry design | *Who Walks In: Three Doors, One Lens* | Felt · Named · Measured · Lived, and the seed order for the five variables |

The five HDM variables are still absent from the glossary: Surface Tension, Trust Velocity, Creative Resonance, Center Point Awareness, Crystal Silo Effect. The Crystal Silo Effect now has its fundamental telling in the Silent Treatment's Silo Lab, ready to be the first entry's Register IV.

---

## The nervous system, drawn

```mermaid
flowchart LR
    accTitle: The glossary as a nervous system
    accDescr: Terms connect to the four registers, the registers to the four movements, the movements to instruments, and instruments back to the visitor's trace, which returns to the terms.

    subgraph CORE["Glossary core"]
        V["5 HDM variables"]
        T["63 terms"]
    end
    subgraph REG["Four registers · one truth"]
        R1["I · Felt"] --> R2["II · Named"] --> R3["III · Measured"] --> R4["IV · Lived"]
    end
    subgraph MOV["Four movements · four tones"]
        M1["Notice · 144 Hz"]
        M2["Name · 180 Hz"]
        M3["Measure · 216 Hz"]
        M4["Live · 288 Hz"]
    end
    I["34 instruments"]
    TR(["The visitor's trace"])

    V --> REG
    T --> REG
    R1 -.-> M1
    R2 -.-> M2
    R3 -.-> M3
    R4 -.-> M4
    MOV --> I
    I -- "echoes" --> T
    I --> TR
    TR -- "your findings, in order" --> CORE
    R4 -- "opens the next Felt" --> R1
```

Read it as one loop: a term is felt, named, measured and lived; each register lives in a movement; each movement holds instruments; each instrument echoes terms; the visitor's path through them becomes their own record; and that record returns them to the core with new eyes. Register IV opens the next Register I. The spiral, drawn.

---

## One entry, four faces

```mermaid
stateDiagram-v2
    accTitle: One glossary entry seen through four registers
    accDescr: A visitor arrives through one register; the entry shows that face first and the other three faintly behind it.

    [*] --> Felt: arrives through the body
    [*] --> Named: arrives through a word
    [*] --> Measured: arrives through an instrument
    [*] --> Lived: arrives through a story
    Felt --> Named
    Named --> Measured
    Measured --> Lived
    Lived --> Felt: the next turn of the spiral
```

The tooltip shows the face of the door the visitor came through, with the other three visible behind it. *A mirror you can see through.* The entry's data, as staged in the brief:

```json
{
  "id": "crystal-silo-effect",
  "term": "Crystal Silo Effect",
  "category": "variable",
  "status": "seed",
  "registers": {
    "felt":     "[KzA's voice]",
    "named":    "[KzA's voice]",
    "measured": "Δstory / Δtime ≥ Δpain / Δtime",
    "lived":    "[KzA's voice]"
  },
  "doors": ["memeticist"],
  "movement": "name",
  "instruments": ["pain-creates-stories", "silent-treatment#crystal-silo-fundamental"],
  "echoes": ["Surface Tension", "Center Point Awareness"]
}
```

Two new fields carry the nervous system: `instruments` (where the term lives as experience) and `echoes` (which terms it fires). With those two, every entry is a node with pathways, and the whole glossary draws itself.

---

## The stages

```mermaid
flowchart TD
    accTitle: Five stages of the glossary build
    accDescr: Stage zero builds the data spine, stage one seeds the five variables, stage two draws the map, stage three opens the lens in every page, stage four lets p5 and PixiJS play the same graph.

    S0["Stage 0 · The spine<br/>add instruments + echoes fields<br/>one graph file, generated"] --> S1
    S1["Stage 1 · The five seeds<br/>Crystal Silo first, then Trust Velocity,<br/>Surface Tension, Creative Resonance,<br/>Center Point Awareness<br/><b>KzA's voice writes each register</b>"] --> S2
    S2["Stage 2 · The map draws itself<br/>Mermaid pathways on the Map page<br/>click a term → its instruments light"] --> S3
    S3["Stage 3 · The lens everywhere<br/>tooltip shows the arriving register first<br/>loaded site-wide through app.js"] --> S4
    S4["Stage 4 · Expressions<br/>p5.js: the graph as a playable, described sketch<br/>PixiJS: the graph as a walkable world"]
```

**Stage 0 · The spine.** A small script reads the glossary, the echoes and the atlas and writes one `glossary-graph.json`: nodes and edges. Mermaid text is generated from it, so the diagram stays true to the data on its own.

**Stage 1 · The five seeds.** One variable at a time, in the brief's order, with the Crystal Silo Effect first because its Register III and IV already exist as instruments. KzA writes Felt, Named and Lived. Those three fields stay open for KzA's hand.

**Stage 2 · The map draws itself.** A Mermaid pathway view on the Map page, beside the Atlas. A visitor clicks a term and sees which instruments hold it; clicks an instrument and sees which terms it echoes. Each node carries a link. The Mermaid source text sits beside the picture, so a screen reader or a dyslexic reader receives the same map in words.

**Stage 3 · The lens everywhere.** The tooltip engine loads with app.js on every page. It remembers which movement a visitor arrived through and shows that register first. Its sound: the term's movement root, from the sonic field.

**Stage 4 · Expressions.** p5.js reads the graph and plays it: a sketch that describes itself to screen readers, calm or lively by the Comfort settings. PixiJS reads the graph and lets a visitor walk it, the lantern-cursor revealing nearby terms. Both are optional layers over a page that works in plain text.

---

## Where the value lands

- **For the visitor:** every word in the Academy becomes a door with four handles, and the doors connect. Curiosity has a path.
- **For the three archetypes:** the Modeler gets the Measured face first, the Memeticist the Named face, the Practitioner the Felt face. Same lens, three angles of arrival.
- **For traceability:** the visitor's trace and the graph share one vocabulary, so "your findings, in order" becomes a drawable path through the same nervous system.
- **For the canon:** the glossary becomes the place where HDM's variables are defined once and echoed everywhere. One source, many reflections.

---

## Tools, as of this staging

- **Mermaid** (open-source library, 12.x stable; 13 in beta). Loads as one ES module from a CDN. Flowchart, state, mindmap, journey and many more. `accTitle` and `accDescr` give each diagram a spoken title and description. Click links on nodes are part of the flowchart syntax; their exact behavior under each security level gets confirmed in Stage 2.
- **Mermaid.ai** (from the Mermaid team) adds AI drafting, a visual editor, collaboration, and an MCP server for Claude. Connecting that MCP server would let the drafting and checking of diagrams happen inside our sessions.
- **p5.js** 2.x, with p5.sound as a separate library. Its accessibility functions (to confirm against the 2.x reference in Stage 4) let a sketch describe itself.
- **PixiJS** v8, WebGL and WebGPU, with a built-in accessibility layer that places hidden page elements over accessible objects for screen readers and keyboards.

---

## Decisions held for KzA

1. Stage 0 may begin whenever KzA says go; it changes data shape only and leaves every page as it is.
2. The registers' voice: KzA writes them directly, or dictates them in a session and I set them in place.
3. Whether the `category: "variable"` entries also appear in the PING™ course's tooltips once seeded.
4. Whether to connect the Mermaid.ai MCP server to these sessions.

*The math is mathing.*
