import coverPseudo from "@/assets/cover-pseudo.webp";
import { useState } from "react";
import { ArrowRight, CornerDownRight } from "lucide-react";
import { type ChapterId, learner } from "@/lib/learningContent";
import { Term, SentenceDecoder } from "./LearningUI";
import TriangleLab from "./TriangleLab";
import MechanicsLab from "./MechanicsLab";
import PentagonLab from "./PentagonLab";
import SolidsLab from "./SolidsLab";
import NetLab from "./NetLab";
import VertexLab from "./VertexLab";

type Props = {
  chapter: ChapterId;
  onTerm: (name: string) => void;
  onGo: (id: ChapterId) => void;
};
export function ChapterStory({ chapter, onTerm, onGo }: Props) {
  const [mechanic, setMechanic] = useState<"hinge" | "brace" | "balance">(
    "hinge"
  );
  const [solidMode, setSolidMode] = useState<"net" | "solids">("solids");
  const t = (name: string, children?: React.ReactNode) => (
    <Term name={name} onOpen={onTerm}>
      {children}
    </Term>
  );
  const choice = (id: ChapterId, title: string, description: string) => (
    <button className="story-choice" onClick={() => onGo(id)}>
      <CornerDownRight size={18} />
      <span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      <ArrowRight size={18} />
    </button>
  );
  if (chapter === "letter")
    return (
      <div className="opening-spread">
        <div className="letter-side">
          <div className="mail-header">
            <span>FROM: PSEUDO</span>
            <span>TO: KAMAU ZUBERI AKABUEZE</span>
          </div>
          <p className="try-this">
            <strong>In one breath ::</strong> We can ask several precise
            questions about one triangle. Each answer needs its own evidence.
          </p>
          <h2>Subject: Golden Triangles</h2>
          <p className="letter-copy">
            “Kamau,
            <br />
            We have a triangle inside a diagram, inside an attachment, inside
            this letter. We begin with the triangle’s sides and turns.
            <br />
            <br />A cut line divides the diagram :: the whole remains available.
            We can inspect a piece, then return to the larger frame.”
          </p>
          <div className="attachment">
            <span className="attachment-icon">Δ</span>
            <span>
              <strong>triangle-demo.html</strong>
              <small>Our starting diagram and its cut line</small>
            </span>
          </div>
          <p className="narrative-note">
            We use Pseudo as a fictional sender to {learner}. Our toy-workshop
            story supplies the setting; measurements supply the mathematical
            evidence. The actual sender’s intentions remain an open question.
          </p>
          <div className="choice-stack">
            {choice(
              "joints",
              "We start with the moving parts.",
              "We open the workshop and meet the basic terms."
            )}
            {choice(
              "split",
              "We inspect the sentence.",
              "We decode “Leftover ΔABD is Scalene,” one term at a time."
            )}
          </div>
          <p className="footnote">
            Reflection :: Which question shall we carry to the diagram? Optional
            share: “We name the question before we name the shape.”
          </p>
        </div>
        <figure className="cover-art">
          <img
            src={coverPseudo}
            alt="Original geometric toy-wizard Pseudo holding a triangular panel beside wireframe solids"
          />
          <figcaption>
            <span>FIG. 00 / PSEUDO</span>
            <span>We give the question a moving part.</span>
          </figcaption>
        </figure>
      </div>
    );
  if (chapter === "joints")
    return (
      <div className="lesson-spread">
        <div className="story-column">
          <p className="try-this">
            <strong>In one breath ::</strong> We mark locations with points,
            measure distances with segments, and measure turns with angles.
          </p>
          <p className="scene">
            We unfold a stiff instruction card in Pseudo’s workshop. Latch, our
            jointed rescue figure, rests beside a hinge, a bar, and a triangular
            brace. We can handle each idea as a separate part.
          </p>
          <h2>A length and a turn carry different information.</h2>
          <p>
            A {t("point")} marks a location. A straight{" "}
            {t("segment", "line segment")} joins two endpoints and has a length.
            Two rays meeting at a {t("vertex")} form an {t("angle")}: an opening
            we can measure.
          </p>
          <p>
            We measure a full turn as 360 {t("degree", "degrees")} and a
            quarter-turn as 90°. Longer drawn arms preserve the angle when the
            arms keep the same directions.
          </p>
          <p>
            We make a {t("triangle")} by joining three points in a closed loop
            of straight segments. The vertices must enclose a region with
            positive area in a {t("plane")}, our ideal flat surface.
          </p>
          <div className="pseudo-note">
            <span>PSEUDO’S FIELD NOTE</span>
            <p>
              “We mark a dot for location. We measure a bar for length. We turn
              a joint to change an angle. We keep those jobs separate.”
            </p>
          </div>
          <h3>We choose a workshop mission.</h3>
          <div className="choice-stack">
            {(["hinge", "brace", "balance"] as const).map(m => (
              <button
                className={`mission ${mechanic === m ? "active" : ""}`}
                key={m}
                onClick={() => setMechanic(m)}
                aria-pressed={mechanic === m}
              >
                <strong>
                  {m === "hinge"
                    ? "01 / We turn the rescue arm"
                    : m === "brace"
                      ? "02 / We brace the launch frame"
                      : "03 / We balance the guardian"}
                </strong>
                <small>
                  {m === "hinge"
                    ? "We change the angle and keep the rigid length."
                    : m === "brace"
                      ? "We test how a triangle resists sideways distortion."
                      : "We compare the balance location with the ground contacts."}
                </small>
              </button>
            ))}
          </div>
          <p className="footnote">
            We use original characters and simplified mechanical models.
            Articulated toys provide a physical reference; real toys also have
            materials, friction, and manufacturing tolerances.
          </p>
          {choice(
            "names",
            "We classify the triangle.",
            "We inspect side lengths and angle openings separately."
          )}
          <p className="footnote">
            Reflection :: Which measurement changes when we turn the hinge?
            Optional share: “We can change a turn while keeping a length.”
          </p>
        </div>
        <div className="experiment-column">
          <MechanicsLab key={mechanic} mode={mechanic} />
        </div>
      </div>
    );
  if (chapter === "names")
    return (
      <div className="lesson-spread">
        <div className="story-column">
          <p className="try-this">
            <strong>In one breath ::</strong> We classify triangles by side
            lengths and by interior angles. Compatible labels can apply
            together.
          </p>
          <p className="scene">
            We slide one panel under two workshop scanners. One scanner reads
            side lengths. The other reads angle openings. One object :: two
            separate questions.
          </p>
          <h2>We ask “How long?” and “How open?”</h2>
          <p>
            We first inspect the {t("side", "sides")}. {t("scalene", "Scalene")}{" "}
            means three different side lengths. {t("isosceles", "Isosceles")}{" "}
            means at least two equal side lengths.{" "}
            {t("equilateral", "Equilateral")} means three equal side lengths.
          </p>
          <p>
            We then inspect interior angles. An {t("acute")} triangle has three
            angles below 90°. A {t("right")} triangle has one angle exactly 90°.
            An {t("obtuse")} triangle has one angle above 90°.
          </p>
          <div className="pseudo-note">
            <span>THE NAME OF THE BOOK</span>
            <p>
              “Many Things Can Be Triangle At Once” gives us room for compatible
              descriptions: side relationships, angle measures, and a piece’s
              role in a larger diagram. A flat triangular panel is a triangle; a
              solid can have triangular faces. We name the object and the frame.
            </p>
          </div>
          <p>
            Each label requires its own evidence. Acute, right, and obtuse are
            mutually exclusive triangle classifications. Equilateral and scalene
            are mutually exclusive side classifications. We preserve those
            distinctions as we change frames.
          </p>
          <p>
            We use inclusive isosceles: every equilateral triangle is also
            isosceles. Three equal sides satisfy “at least two equal sides.”
          </p>
          <p className="try-this">
            We can select the equilateral and right-angle buttons, then compare
            the side and angle labels. We check each label against the current
            measurements.
          </p>
          {choice(
            "split",
            "We inspect the cut line.",
            "We compare the whole triangle with its pieces."
          )}
          {choice(
            "joints",
            "We return to the moving parts.",
            "We use the workshop as a physical reference."
          )}
          <p className="footnote">
            Reflection :: Which two labels answer different questions about our
            current triangle? Optional share: “We keep several true names by
            keeping their definitions precise.”
          </p>
        </div>
        <div className="experiment-column">
          <TriangleLab mode="classify" />
        </div>
      </div>
    );
  if (chapter === "split")
    return (
      <>
        <div className="lesson-spread">
          <div className="story-column">
            <p className="try-this">
              <strong>In one breath ::</strong> We divide a triangle into two
              pieces. A carefully chosen cut makes one piece similar to the
              whole.
            </p>
            <p className="scene">
              We lift the workshop diagram from its paper sleeve. Inside the
              triangle lies another triangle. Pseudo’s pencilled note reads: “We
              inspect the piece :: then widen the frame.”
            </p>
            <h2>We keep the whole and examine the pieces.</h2>
            <p>
              To {t("subdivide")} is to divide a whole into parts. A{" "}
              {t("dissection")} can help us calculate {t("area")}, compare
              shapes, or find a smaller similar copy.
            </p>
            <p>
              We start with isosceles ABC: AB = AC = r, BC = 1, and r &gt; 1. We
              place D on side AC so CD = 1/r, then draw BD. That segment is a{" "}
              {t("cevian")}. ABC becomes two pieces with the same combined ideal
              area as the whole.
            </p>
            <p>
              Copy BCD is {t("similar")} to original ABC. Remainder ABD is the{" "}
              {t("leftover")}: the other piece after we select the copy. Those
              role names tell us where to look. Measurements tell us how to
              classify each triangle.
            </p>
            <div className="pseudo-note">
              <span>WHY THIS CUT?</span>
              <p>
                We choose D through CD = 1/r to preserve similarity. A different
                position for D requires a fresh similarity test.
              </p>
            </div>
            <p>
              We use BC as 1 {t("unit")}. Our {t("ratio")} r means equal-leg
              length ÷ base length. At r = 2, each leg is twice the base length.
              We compare geometric lengths in the same unit.
            </p>
            <p className="try-this">
              We can move the ratio control and inspect the copy and remainder.
              We trace each piece’s three sides before reading the labels.
            </p>
            <details className="deep-dive">
              <summary>
                Optional proof :: We match the copy to the whole
              </summary>
              <p>
                We share angle C between the triangles. The surrounding lengths
                satisfy AC/BC = BC/CD = r. Two proportional sides and their
                equal included angle establish similarity, giving BD = 1.
              </p>
              <p>
                We write <strong>ΔABC ∼ ΔBDC</strong>: A↔B, B↔D, C↔C. BCD
                names the copy’s three corners; BDC orders those corners to
                match ABC. The copy’s tip is B.
              </p>
              <p>
                We scale lengths by 1/r and areas by 1/r². At r = 2, the copy
                covers 1/4 of ABC and the remainder covers 3/4.
              </p>
            </details>
            {choice(
              "golden",
              "We test the remainder’s side lengths.",
              "We compare exact expressions for AB, BD, and AD."
            )}
            {choice(
              "names",
              "We revisit the definitions.",
              "We check what each triangle label requires."
            )}
          </div>
          <div className="experiment-column">
            <TriangleLab mode="split" />
          </div>
        </div>
        <SentenceDecoder />
        <div className="hands-on">
          <span className="eyebrow">OFF-SCREEN MISSION</span>
          <h3>We make a cut we can explain.</h3>
          <p>
            We can draw a rectangle and cut along a diagonal. The two triangles
            match exactly after a turn: they are {t("congruent")}. We reassemble
            the pieces, then try another arrangement. The pieces keep their
            total area; the outside {t("perimeter")} depends on the arrangement.
            Paper and scissors approximate the ideal construction: a real cut
            removes a small amount of material.
          </p>
          <p className="footnote">
            Reflection :: Which relationship did our chosen cut preserve?
            Optional share: “We can inspect a smaller copy while keeping the
            whole in view.”
          </p>
        </div>
      </>
    );
  if (chapter === "golden")
    return (
      <div className="lesson-spread">
        <div className="story-column">
          <p className="try-this">
            <strong>In one breath ::</strong> We obtain an isosceles remainder
            exactly when AD = BD. That equality determines r = φ.
          </p>
          <p className="scene">
            We arrive at a workbench staged like a dusty main street. Two
            alleged measurements face each other: AD and BD. We settle the
            standoff with an equation.
          </p>
          <h2>We let equality settle the claim.</h2>
          <p>
            Remainder ABD has sides AB = r, BD = 1, and AD = r − 1/r. We read
            the last expression as “r minus the quantity one divided by r.” We
            subtract CD from the whole side AC to obtain AD.
          </p>
          <p>
            Our construction uses r &gt; 1, so AB &gt; BD. Also AD &lt; AB,
            since CD has positive length. AD and BD are therefore the sole pair
            that can become equal.
          </p>
          <div className="equation-block">
            <span>OUR EQUALITY CONDITION</span>
            <strong>r − 1/r = 1</strong>
            <small>We set remainder side AD equal to cut segment BD.</small>
          </div>
          <p>
            The solution is {t("φ", "φ (phi)")} = (1 + {t("√", "√5")})/2 ≈
            1.6180339887. We use the exact phi button for that exact value. The
            displayed decimal is a rounded representation.
          </p>
          <p>
            At exactly r = φ, remainder ABD is {t("isosceles")} and{" "}
            {t("obtuse")}, with angles 36°, 36°, and 108°. We call that shape a{" "}
            {t("golden gnomon")}. Original ABC and copy BCD are{" "}
            {t("golden triangle", "golden triangles")}, with angles 36°, 72°,
            and 72°. Nearby slider values describe nearby shapes; exact golden
            labels require exact φ.
          </p>
          <p className="try-this">
            We can compare a slider setting with the exact phi button, then
            inspect AD and BD. The triangle has declined to comment. The ruler
            remains available.
          </p>
          <details className="deep-dive">
            <summary>Optional proof :: We follow each equality</summary>
            <p>
              We start with r − 1/r = 1 and multiply by r: r² − 1 = r.
              Rearranging gives r² − r − 1 = 0. The positive root is (1 + √5)/2;
              our length ratio requires this positive root.
            </p>
            <p>
              We call original tip angle A a and either base angle b. Similarity
              gives ∠DBC = a. Thus ∠ABD = b − a. Equal sides AD and BD give
              equal opposite angles ∠BAD and ∠ABD, so a = b − a and b = 2a.
              Since a + 2b = 180°, a = 36° and b = 72°. Remainder angle ∠ADB is
              108°.
            </p>
          </details>
          <div className="pseudo-note">
            <span>OUR STORY HAS MAGIC. OUR PROOF HAS EQUALITY.</span>
            <p>
              We establish a geometric proportion here. Strength, balance, and
              working joints require their own tests of materials, forces, and
              physical constraints.
            </p>
          </div>
          {choice(
            "pentagon",
            "We inspect a regular pentagon.",
            "We compare a diagonal with a side."
          )}
          {choice(
            "split",
            "We retrace the construction.",
            "We locate AC, CD, AD, and BD on the diagram."
          )}
          <p className="footnote">
            Reflection :: Which equality supports our golden label? Optional
            share: “We give exact names to exact relationships.”
          </p>
        </div>
        <div className="experiment-column">
          <TriangleLab mode="golden" />
        </div>
      </div>
    );
  if (chapter === "pentagon")
    return (
      <div className="lesson-spread">
        <div className="story-column">
          <p className="try-this">
            <strong>In one breath ::</strong> We find exact φ by dividing a
            regular pentagon’s diagonal length by its side length.
          </p>
          <p className="scene">
            We lay five panel sockets around the next diagram. A triangle spans
            three corners inside the pentagon. We widen the frame and keep the
            triangle’s measurements available.
          </p>
          <h2>A larger frame gives the triangle another role.</h2>
          <p>
            A {t("polygon")} has a closed boundary of straight segments. A{" "}
            {t("regular")} polygon has equal sides <em>and</em> equal interior
            angles. We count five sides on a pentagon.
          </p>
          <p>
            A {t("diagonal")} joins vertices separated along the boundary by
            another vertex. In a regular pentagon, diagonal length ÷ side length
            equals exactly φ. Two equal diagonals and the side joining their
            outer endpoints form a golden triangle.
          </p>
          <p>
            We can describe that triangle by its sides, its angles, and its
            place inside the pentagon. Each description keeps its own meaning.
          </p>
          <div className="pseudo-note">
            <span>WE TEST THE SYMMETRY FRAME</span>
            <p>
              We rotate the regular pentagon about its center in 72° steps. Each
              step matches the original outline. A transformation that maps a
              shape onto itself is a {t("symmetry")}.
            </p>
          </div>
          <p className="try-this">
            We can reveal the star and trace smaller golden triangles among the
            crossing diagonals. Our claim belongs to this regular-pentagon
            construction; other shapes require their own ratio measurements.
          </p>
          {choice(
            "solids",
            "We inspect connected panels.",
            "We compare faces, edges, and folding nets."
          )}
          {choice(
            "golden",
            "We revisit exact equality.",
            "We return to the triangle’s side-length test."
          )}
          <p className="footnote">
            Reflection :: What new role appears when we widen the frame?
            Optional share: “We can change the frame and preserve the evidence.”
          </p>
        </div>
        <div className="experiment-column">
          <PentagonLab />
        </div>
      </div>
    );
  if (chapter === "solids")
    return (
      <div className="lesson-spread">
        <div className="story-column">
          <p className="try-this">
            <strong>In one breath ::</strong> We fold a flat net into a solid’s
            surface. Each panel becomes one face of a larger boundary.
          </p>
          <p className="scene">
            We set Latch’s shield on the table and open a six-panel card beside
            the shield. The card folds at shared edges :: flat panels now
            surround a three-dimensional region.
          </p>
          <h2>We distinguish a face from the whole solid.</h2>
          <p>
            A {t("polyhedron")} is a solid bounded by flat polygon{" "}
            {t("face", "faces")}. Faces meet at {t("edge", "edges")}; edges meet
            at {t("vertex", "vertices")}.
          </p>
          <p>
            A {t("net")} is a connected flat panel arrangement that folds into a
            solid’s surface. We fold six square faces in the cube demo. Panel
            lengths stay fixed while angles between panels change.
          </p>
          <p>
            A {t("Platonic solid")} is a {t("convex")} polyhedron with congruent
            regular polygon faces and the same face count at every vertex.
            Convexity keeps every segment between points in the solid entirely
            within the solid. We find five Platonic types, counting changes in
            size and orientation as the same type.
          </p>
          <div className="choice-stack">
            <button
              className={`mission ${solidMode === "solids" ? "active" : ""}`}
              onClick={() => setSolidMode("solids")}
            >
              <strong>We inspect the five forms</strong>
              <small>We turn each solid and count its parts.</small>
            </button>
            <button
              className={`mission ${solidMode === "net" ? "active" : ""}`}
              onClick={() => setSolidMode("net")}
            >
              <strong>We fold a cube from its net</strong>
              <small>We follow six panels into one boundary.</small>
            </button>
          </div>
          <p className="footnote">
            We view a flat projection of a mathematical three-dimensional form.
            Turning the form changes projected lengths while preserving actual
            edge lengths. Our model describes panel folding; real hinges also
            require space for material thickness.
          </p>
          <div className="pseudo-note">
            <span>WE LOCATE EACH PROPORTION</span>
            <p>
              We find φ in the diagonal/edge ratio of each regular pentagonal
              dodecahedron face. We can group an icosahedron’s twelve vertices
              into three mutually perpendicular golden rectangles; the
              icosahedron’s faces are equilateral triangles. We find √2 in a
              cube face’s diagonal/edge ratio. Each ratio belongs to a specific
              pair of lengths.
            </p>
          </div>
          {choice(
            "five",
            "We examine the corner rule.",
            "We add face angles at a shared vertex."
          )}
          <p className="footnote">
            Reflection :: Which lengths stay fixed as we fold or rotate the
            model? Optional share: “We can change a view while preserving a
            form.”
          </p>
        </div>
        <div className="experiment-column">
          {solidMode === "solids" ? <SolidsLab /> : <NetLab />}
        </div>
      </div>
    );
  if (chapter === "five")
    return (
      <div className="lesson-spread">
        <div className="story-column">
          <p className="try-this">
            <strong>In one breath ::</strong> We need at least three faces at a
            polyhedron’s vertex. A convex corner requires their interior
            face-angle total strictly below 360°.
          </p>
          <p className="scene">
            We seat the five forms around a workbench. Pseudo lays down a corner
            template. Each form meets the same condition. The council has a very
            short application form.
          </p>
          <h2>A convex corner needs angular room.</h2>
          <p>
            We add the angles <em>inside the faces</em> at their shared vertex.
            A convex corner requires a total below 360°. A total of
            exactly 360° can lie flat, and makes no pointed corner. A total above 360° exceeds the
            permitted range for a convex corner.
          </p>
          <p>
            Each equilateral triangle contributes 60°. We can meet the rule with
            three, four, or five triangles: the tetrahedron, octahedron, and
            icosahedron. Each square contributes 90°, so three squares give the
            cube’s corner. Each regular pentagon contributes 108°, so three
            pentagons give the dodecahedron’s corner.
          </p>
          <p>
            Three regular hexagons contribute 3 × 120° = 360°, the flat case.
            Regular polygons with more sides have larger interior angles. Three
            or more such faces exceed the permitted total.
          </p>
          <p className="try-this">
            We can compare three pentagons with three hexagons and inspect the
            remaining angular room. We measure interior face angles here; angles
            between neighboring face planes are a separate measurement.
          </p>
          <div className="pseudo-note">
            <span>WE STATE THE PROOF’S SCOPE</span>
            <p>
              We have five possible regular face-and-vertex combinations. The
              five inspectable solids demonstrate that each combination exists.
              Together, these facts give exactly five convex regular Platonic
              types. General polyhedra follow a broader set of possibilities.
            </p>
          </div>
          <details className="deep-dive">
            <summary>Optional build :: We assemble a tetrahedron</summary>
            <p>
              We can draw an equilateral triangle with 5-cm sides and attach an
              identical triangle outside each side. We cut the four-triangle
              outline, fold along the original triangle’s edges, and tape the
              free edges together. That arrangement is a tetrahedron net. Each
              face has three equal sides and three 60° angles.
            </p>
          </details>
          {choice(
            "return",
            "We draft a letter back.",
            "We collect a question and the evidence behind a claim."
          )}
          {choice(
            "solids",
            "We inspect the five forms again.",
            "We return to faces, edges, and nets."
          )}
          <p className="footnote">
            Reflection :: Which condition decides whether our panels can form a
            convex corner? Optional share: “We find the possibilities by stating
            the constraint.”
          </p>
        </div>
        <div className="experiment-column">
          <VertexLab />
        </div>
      </div>
    );
  return (
    <div className="ending">
      <span className="eyebrow">
        TO: PSEUDO / SUBJECT: RE: GOLDEN TRIANGLES
      </span>
      <p className="try-this">
        <strong>In one breath ::</strong> We name the object, state the frame,
        and check the evidence. We can carry that sequence into another
        encounter.
      </p>
      <h2>
        “We see the triangle.
        <br />
        We also see the frame.”
      </h2>
      <p>
        Our fictional reply bears {learner}’s name. We return to the original
        claim at r = 2: remainder ABD has sides AB = 2, AD = 1.5, and BD = 1.
        Those three different lengths establish scalene at that setting.
      </p>
      <p>
        We check again when the setting changes. We ask another question when
        the frame changes. A golden triangle is isosceles by sides and acute by
        angles; the same triangle can be similar to a smaller copy and belong
        inside a pentagon. Those descriptions fit together because each meets a
        specific definition.
      </p>
      <div className="pseudo-note">
        <span>PSEUDO’S FICTIONAL REPLY</span>
        <p>
          “We began with a sentence inside a file. We can now turn that sentence
          into a test :: and keep the next question open.”
        </p>
      </div>
      <h3>We carry the test off-screen.</h3>
      <p>
        We can choose a toy, a folded box, or a chair frame. We name an
        observable feature, state the ideal model, and check what survives a
        change. A hinge changes angles. A brace restricts motion. A folded panel
        can become a face. Real objects bring materials and tolerances into the
        test.
      </p>
      <div className="choice-stack">
        {choice(
          "split",
          "We revisit the attachment.",
          "We compare the sentence with its measurements."
        )}
        {choice(
          "solids",
          "We stay with the solids.",
          "We rotate the forms and inspect their parts."
        )}
        {choice(
          "joints",
          "We take another route.",
          "We return to the workshop’s moving parts."
        )}
      </div>
      <p className="footnote">
        We keep the actual sender’s intention open. Pseudo’s letter is fiction;
        our mathematical claims are testable. Our writing and reflection
        guidance comes from{" "}
        <a href="https://thealienschool.com" target="_blank" rel="noreferrer">
          THE ÅLïEN SCöÕL for Creative Thinking
        </a>
        .
      </p>
      <p className="footnote">
        Reflection :: Which claim shall we revisit before carrying the lesson
        onward? Optional share: “We name the object. We state the frame. We
        check the evidence.” We can reread a chapter and pass along that
        sequence.
      </p>
    </div>
  );
}
