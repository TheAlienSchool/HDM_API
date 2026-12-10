import { useId, useState, type ReactNode } from "react";
import { PHI, splitTriangle } from "@/lib/geometry";
import type { ChapterId } from "@/lib/learningContent";

const reference = {
  points: {
    title: "Explore points, segments, and planes · OpenStax",
    url: "https://openstax.org/books/contemporary-mathematics/pages/10-1-points-lines-and-planes",
  },
  angles: {
    title: "Trace turns and angle notation · OpenStax",
    url: "https://openstax.org/books/contemporary-mathematics/pages/10-2-angles",
  },
  triangles: {
    title: "Explore triangle definitions and similarity · OpenStax",
    url: "https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles",
  },
  cosine: {
    title: "Follow the cosine rule · Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/LawofCosines.html",
  },
  golden: {
    title: "Inspect the golden triangle · Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/GoldenTriangle.html",
  },
  polygon: {
    title: "Explore regular polygon formulas · Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/RegularPolygon.html",
  },
  ptolemy: {
    title: "See Ptolemy’s cyclic-quadrilateral theorem · Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/PtolemysTheorem.html",
  },
  solids: {
    title: "Inspect the five regular convex solids · Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/PlatonicSolid.html",
  },
  euler: {
    title: "Explore Euler’s surface count · Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/EulerCharacteristic.html",
  },
  brace: {
    title: "Explore ideal triangle bracing · Engineering Statics",
    url: "https://engineeringstatics.org/Chapter_06-trusses.html",
  },
  balance: {
    title: "Try the static-stability model · OpenStax",
    url: "https://openstax.org/books/college-physics-2e/pages/9-3-stability",
  },
};
type ReferenceKey = keyof typeof reference;

function Step({
  number,
  title,
  children,
  open = false,
}: {
  number: number;
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details className="proof-step" open={open}>
      <summary>
        <span className="proof-number" aria-hidden="true">
          {String(number).padStart(2, "0")} /{" "}
        </span>
        {title}
      </summary>
      <div>{children}</div>
    </details>
  );
}
function MathLine({ children }: { children: ReactNode }) {
  return <p className="proof-math">{children}</p>;
}
function Sources({ names }: { names: ReferenceKey[] }) {
  return (
    <footer className="proof-source">
      <h3>Follow the ideas further</h3>
      <p>
        We can read the definitions, inspect the diagrams, and return with a
        sharper question.
      </p>
      <ul>
        {names.map(name => (
          <li key={name}>
            <a
              href={reference[name].url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {reference[name].title}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}

function RatioWorking({ golden }: { golden: boolean }) {
  const [r, setR] = useState(2);
  const id = useId();
  const model = splitTriangle(r);
  const exact = r === PHI;
  const leftover = r - 1 / r;
  const fmt = (value: number) => value.toFixed(6);
  return (
    <>
      <Step number={1} title="State the lengths and the domain" open>
        <p>
          We choose BC as one length unit. Equal sides AB and AC have length r.
          We place D on AC, measured from C, with CD = 1/r.
        </p>
        <MathLine>BC = 1; AB = AC = r; CD = 1/r; r &gt; 1.</MathLine>
        <p>
          The strict bound puts D between A and C: 0 &lt; 1/r &lt; r. At r = 1,
          D reaches A and the leftover has zero area.
        </p>
        <MathLine>AD = AC − CD = r − 1/r &gt; 0.</MathLine>
        <label htmlFor={id}>
          Investigate r ::{" "}
          {exact ? "φ, exact mathematical preset" : r.toFixed(2)}
        </label>
        <input
          id={id}
          type="range"
          min="1.01"
          max="3"
          step="0.01"
          value={r}
          aria-valuetext={exact ? "Phi, exact preset" : r.toFixed(2)}
          onChange={event => setR(Number(event.target.value))}
        />
        <div role="group" aria-label="Choose a ratio example">
          <button type="button" className="small-btn" onClick={() => setR(1.5)}>
            r = 1.5
          </button>{" "}
          <button type="button" className="small-btn" onClick={() => setR(2)}>
            r = 2
          </button>{" "}
          <button
            type="button"
            className="small-btn"
            aria-pressed={exact}
            onClick={() => setR(PHI)}
          >
            Use exact φ
          </button>
        </div>
        <p className="mono">
          The slider explores decimal samples. The φ preset represents (1 +
          √5)/2; every displayed decimal is rounded.
        </p>
      </Step>
      <Step
        number={2}
        title="Derive BD = 1, rather than assuming the cut length"
      >
        <p>
          Call the shared angle at C γ. Apply the cosine rule in ABC, where AB =
          AC = r and BC = 1.
        </p>
        <MathLine>r² = r² + 1 − 2r cos γ ⇒ cos γ = 1/(2r).</MathLine>
        <p>
          Now apply the same rule in BCD, using BC = 1, CD = 1/r, and that
          shared angle γ.
        </p>
        <MathLine>BD² = 1² + (1/r)² − 2(1)(1/r) cos γ</MathLine>
        <MathLine>BD² = 1 + 1/r² − 1/r² = 1 ⇒ BD = 1.</MathLine>
        <p>We take the positive square root because BD is a length.</p>
        <MathLine>
          At this setting: CD ≈ {fmt(1 / r)}, AD ≈ {fmt(leftover)}, measured BD
          ≈ {fmt(model.bd)}.
        </MathLine>
      </Step>
      <Step number={3} title="Match the similar triangles in the correct order">
        <p>
          The sides around C have the same scale ratio, and C has the same
          opening in both triangles.
        </p>
        <MathLine>AC/BC = r/1 = r; BC/CD = 1/(1/r) = r.</MathLine>
        <p>
          Two proportional sides and their included angle give side-angle-side
          similarity. The original side AC matches small BC; original BC matches
          small DC. The remaining pair is AB and BD.
        </p>
        <MathLine>ΔABC ∼ ΔBDC :: A ↔ B, B ↔ D, C ↔ C.</MathLine>
        <MathLine>AB/BD = AC/BC = BC/DC = r.</MathLine>
        <p>
          Every small length is scaled by 1/r. Every small area is scaled by its
          square, 1/r². Congruence would use length scale 1.
        </p>
        <MathLine>
          Area BDC / area ABC = 1/r² ≈ {fmt(model.greenAreaRatio)}.
        </MathLine>
        <MathLine>
          Area ABD / area ABC = 1 − 1/r² ≈ {fmt(model.blueAreaRatio)}.
        </MathLine>
        <p>
          For a coordinate check, take B = (0, 0), C = (1, 0), and A = (1/2,
          −h), with h = √(r² − 1/4). Then D = (1 − 1/(2r²), −h/r²).
        </p>
      </Step>
      <Step
        number={4}
        title={
          golden
            ? "Earn the one golden equality"
            : "Read the leftover’s three sides"
        }
      >
        <MathLine>ABD has sides AB = r, BD = 1, AD = r − 1/r.</MathLine>
        <p>
          For r &gt; 1, AB &gt; BD and AB &gt; AD. Thus the possible equal pair
          is AD and BD. Equal short sides require:
        </p>
        <MathLine>r − 1/r = 1.</MathLine>
        <MathLine>Multiply by r: r² − 1 = r.</MathLine>
        <MathLine>Rearrange: r² − r − 1 = 0.</MathLine>
        <MathLine>Quadratic formula: r = (1 ± √5)/2.</MathLine>
        <p>
          The minus root is negative. The domain r &gt; 1 selects the plus root
          alone.
        </p>
        <MathLine>r = φ = (1 + √5)/2 ≈ 1.6180339887.</MathLine>
        <p>
          At φ, AD = BD = 1 exactly. Every other allowed ratio gives three
          different leftover lengths. At r = 2, the lengths are 2, 1, and 3/2.
        </p>
        <p aria-live="polite">
          {exact
            ? "The exact preset selects the unique isosceles leftover."
            : `The current sample gives a scalene leftover; AD − BD ≈ ${fmt(leftover - 1)}.`}
        </p>
        <p>
          The triangle inequalities hold throughout the domain. In particular,
          AD + BD − AB = 1 − 1/r &gt; 0; the other two sums exceed the remaining
          side as well.
        </p>
      </Step>
      {golden && (
        <Step number={5} title="Derive the angles and the compass construction">
          <p>
            Name the original tip angle a and each base angle b. Similarity
            gives ∠DBC = a. At φ, AD = BD, so the angles at A and B of ABD
            match.
          </p>
          <MathLine>a = b − a ⇒ b = 2a.</MathLine>
          <MathLine>a + 2b = 180° ⇒ 5a = 180° ⇒ a = 36°, b = 72°.</MathLine>
          <MathLine>ABC and BDC: 36°, 72°, 72°. ABD: 36°, 36°, 108°.</MathLine>
          <p>
            ABC and BDC are golden triangles. ABD is the obtuse golden gnomon.
            The cut bisects angle B at this exact ratio.
          </p>
          <p>
            For a compass construction, draw unit square PQRS in order and mark
            midpoint M of PQ. Extend PQ past Q to T, using a circle centered at
            M with radius MR.
          </p>
          <MathLine>MR = √(1² + (1/2)²) = √5/2; PT = 1/2 + √5/2 = φ.</MathLine>
          <p>
            Use PT as each leg of a triangle with unit base BC. A unit-radius
            circle centered at B meets AC at C and at the desired interior D.
            This builds the exact lengths through intersections; ruler readouts
            approximate those lengths.
          </p>
        </Step>
      )}
      <Sources
        names={
          golden ? ["triangles", "cosine", "golden"] : ["triangles", "cosine"]
        }
      />
    </>
  );
}

export default function ProofNotebook({ chapter }: { chapter: ChapterId }) {
  const id = useId();
  if (chapter === "letter" || chapter === "return") return null;
  return (
    <section className="proof-notebook" aria-labelledby={id} key={chapter}>
      <span className="eyebrow">THE WORKING NOTEBOOK</span>
      <h2 id={id}>Show our workings.</h2>
      <p>
        We can trace each claim :: one definition, one calculation, one reason
        at a time. Open a step to follow the proof.
      </p>
      {(chapter === "split" || chapter === "golden") && (
        <RatioWorking key={chapter} golden={chapter === "golden"} />
      )}
      {chapter === "joints" && (
        <>
          <Step number={1} title="A point, a segment, and a turn" open>
            <p>
              A point names a location. A segment connects two endpoints. Two
              rays sharing a vertex form an angle. In ∠ABC, B is the vertex.
            </p>
            <MathLine>
              Full turn = 360°; half-turn = 180°; quarter-turn = 90°.
            </MathLine>
            <p>
              Length measures separation; degrees measure an opening. We can
              lengthen the drawn rays while preserving their angle.
            </p>
          </Step>
          <Step number={2} title="Calculate what a rigid hinge preserves">
            <p>
              Place the pivot at (0, 0). A rigid arm of length L has endpoint (L
              cos θ, L sin θ) in mathematical coordinates.
            </p>
            <MathLine>Distance² = L² cos² θ + L² sin² θ = L².</MathLine>
            <p>
              Changing θ moves the endpoint along a circle of radius L. The arm
              keeps its own length. An articulated assembly changes the relative
              positions of its parts; screen projections can change.
            </p>
          </Step>
          <Step number={3} title="Give a triangular brace a reason">
            <p>
              With three rigid bar lengths a, b, and c, the angle γ between a
              and b follows the cosine rule.
            </p>
            <MathLine>cos γ = (a² + b² − c²)/(2ab).</MathLine>
            <p>
              Fixed valid lengths fix the included angle of a nondegenerate
              planar triangle. A four-bar quadrilateral has an in-plane racking
              motion; a suitable fixed diagonal forms two rigid triangles. Real
              materials add bending, joint play, and strength limits.
            </p>
          </Step>
          <Step number={4} title="Keep the balance model’s assumptions visible">
            <p>
              For our held, stationary toy pose on level ground, a 1-kg base is
              at x = 0 and a 2-kg body is at x = lean. We use uniform gravity
              and actual ground contacts.
            </p>
            <MathLine>
              x_COM = (1 × 0 + 2 × lean)/(1 + 2) = 2 × lean/3.
            </MathLine>
            <MathLine>Tipping margin = stance/2 − |x_COM|.</MathLine>
            <p>
              A positive margin puts the projection strictly inside the support
              interval in this section of the footprint. Zero puts the
              projection on an edge. In the full footprint, the vertical
              projection belongs inside the support polygon. Joint strength and
              sliding require their own checks.
            </p>
          </Step>
          <Sources
            names={[
              "points",
              "angles",
              "triangles",
              "cosine",
              "brace",
              "balance",
            ]}
          />
        </>
      )}
      {chapter === "names" && (
        <>
          <Step
            number={1}
            title="Separate the side question from the angle question"
            open
          >
            <p>
              We use the inclusive side definition: at least two equal lengths
              means isosceles; three equal lengths also means equilateral. Three
              different lengths means scalene.
            </p>
            <p>
              An acute triangle has three angles below 90°. A right triangle has
              one angle equal to 90°. An obtuse triangle has one angle above
              90°.
            </p>
            <MathLine>
              Equilateral ⇒ isosceles and acute :: 60° + 60° + 60° = 180°.
            </MathLine>
            <p>
              Each label answers a specified question. Three positive lengths
              form a triangle when every two lengths sum to more than the third.
            </p>
          </Step>
          <Step
            number={2}
            title="Find the valid ratio range and the angle change"
          >
            <p>
              For sides r, r, 1, the active triangle inequality is 2r &gt; 1, so
              r &gt; 1/2. The altitude h follows Pythagoras after halving the
              base.
            </p>
            <MathLine>h² + (1/2)² = r² ⇒ h = √(r² − 1/4).</MathLine>
            <p>
              The equal sides make equal base angles. If a is the tip angle, its
              cosine follows the cosine rule.
            </p>
            <MathLine>1 = r² + r² − 2r² cos a ⇒ cos a = 1 − 1/(2r²).</MathLine>
            <p>
              The base angles are (180° − a)/2 and remain acute. The sign of cos
              a therefore decides the whole triangle’s angle class.
            </p>
            <MathLine>
              1/2 &lt; r &lt; 1/√2: obtuse. r = 1/√2: right. r &gt; 1/√2: acute.
            </MathLine>
            <p>
              At r = 1, all three sides match and every angle is 60°. The split
              construction uses the stricter domain r &gt; 1 for a positive
              leftover.
            </p>
          </Step>
          <Step
            number={3}
            title="Classify any measured triple by its longest side"
          >
            <p>
              Order the positive sides as a ≤ b ≤ c and first check a + b &gt;
              c. Let γ be the angle opposite c, the largest angle.
            </p>
            <MathLine>cos γ = (a² + b² − c²)/(2ab).</MathLine>
            <MathLine>
              c² &lt; a² + b²: acute; c² = a² + b²: right; c² &gt; a² + b²:
              obtuse.
            </MathLine>
            <p>
              The largest-angle test decides whether all three angles are acute.
              Numerical calculations use a tiny floating-point tolerance for
              roundoff; exact proofs establish exact equalities.
            </p>
          </Step>
          <Sources names={["triangles", "cosine"]} />
        </>
      )}
      {chapter === "pentagon" && (
        <>
          <Step number={1} title="Build the regular-polygon angle formula" open>
            <p>
              Draw diagonals from one vertex of a convex n-sided polygon. The
              polygon divides into n − 2 triangles, each with angle sum 180°.
            </p>
            <MathLine>Interior-angle sum = (n − 2) × 180°.</MathLine>
            <p>
              For a regular polygon the n angles are equal, so each angle is the
              total divided by n.
            </p>
            <MathLine>α = 180°(n − 2)/n = 180° − 360°/n.</MathLine>
            <MathLine>n = 5 ⇒ α = 108°. Central step = 360°/5 = 72°.</MathLine>
          </Step>
          <Step number={2} title="Derive the pentagon’s diagonal-to-side ratio">
            <p>
              Label four consecutive vertices A, B, C, D of a regular pentagon.
              All five vertices lie on a circle. Let s be a side and d a
              diagonal. Ptolemy’s theorem applies to the cyclic quadrilateral
              ABCD.
            </p>
            <MathLine>AC × BD = AB × CD + BC × DA.</MathLine>
            <MathLine>d² = s² + sd.</MathLine>
            <p>Divide every term by s² and set x = d/s.</p>
            <MathLine>x² = 1 + x ⇒ x² − x − 1 = 0 ⇒ x = φ.</MathLine>
            <p>
              The length ratio is positive and the diagonal exceeds a side,
              selecting the positive root. Two equal diagonals and their
              connecting pentagon side therefore form a golden triangle.
            </p>
          </Step>
          <Step
            number={3}
            title="Turn the shape while preserving its measurements"
          >
            <p>
              A 72° rotation about the regular pentagon’s center permutes its
              vertices and brings the shape onto itself. Five such steps make
              one full turn.
            </p>
            <MathLine>5 × 72° = 360°.</MathLine>
            <p>
              Rotation preserves lengths, angles, and area. A reflection across
              a symmetry axis preserves those measurements while reversing
              orientation. These operations differ from scaling, which
              multiplies lengths by k and area by k².
            </p>
          </Step>
          <Sources names={["polygon", "ptolemy", "golden"]} />
        </>
      )}
      {chapter === "solids" && (
        <>
          <Step
            number={1}
            title="Count the boundary, then check the definition"
            open
          >
            <p>
              Faces are polygon panels. An edge joins two faces. Vertices are
              their corners. A Platonic solid is convex, has congruent regular
              polygon faces, and has the same number of faces at every vertex.
            </p>
            <MathLine>Cube: V = 8, E = 12, F = 6 ⇒ V − E + F = 2.</MathLine>
            <p>
              Euler’s relation holds for every convex polyhedron. A rectangular
              box with unequal dimensions also gives 8 − 12 + 6 = 2; its faces
              satisfy a broader rectangular family. Platonic membership requires
              the regular-face and uniform-vertex conditions as well.
            </p>
          </Step>
          <Step
            number={2}
            title="Explain the face and vertex counting equations"
          >
            <p>
              Let p be the number of sides of every face, q the number of faces
              at every vertex, and F, E, V the whole-solid counts. Counting each
              face’s edges counts every shared edge twice.
            </p>
            <MathLine>pF = 2E.</MathLine>
            <p>
              Each face contributes one corner occurrence at each of its
              vertices. Counting those occurrences gives pF = qV.
            </p>
            <MathLine>qV = pF = 2E.</MathLine>
            <MathLine>V − E + F = 2 ⇒ E(2/q − 1 + 2/p) = 2.</MathLine>
            <MathLine>E = 2/(2/p + 2/q − 1); F = 2E/p; V = 2E/q.</MathLine>
            <p>
              These formulas count a solid once its face-and-vertex type is
              established. A local angle test plus the realized regular solids
              supplies the geometric classification.
            </p>
          </Step>
          <Step number={3} title="Track the exact golden relationships">
            <p>
              Each dodecahedron face is a regular pentagon, so its face diagonal
              divided by its edge is φ. An icosahedron has equilateral
              triangular faces; three mutually perpendicular golden rectangles
              connect groups of its vertices inside the solid.
            </p>
            <MathLine>
              Cube face diagonal² = edge² + edge² ⇒ diagonal/edge = √2.
            </MathLine>
            <p>
              Each ratio belongs to its named construction. Folding rigid panels
              changes their mutual angles while preserving their own lengths. A
              screen image is a two-dimensional projection of the
              three-dimensional boundary.
            </p>
          </Step>
          <Sources names={["solids", "euler", "polygon"]} />
        </>
      )}
      {chapter === "five" && (
        <>
          <Step
            number={1}
            title="Translate the corner condition into an inequality"
            open
          >
            <p>
              For a regular convex solid, each face is a regular p-gon and q
              faces meet at each vertex. The integers p and q are at least 3.
              Each face contributes α = 180°(p − 2)/p at the corner.
            </p>
            <MathLine>qα &lt; 360° ⇒ q(p − 2) &lt; 2p.</MathLine>
            <MathLine>
              1/p + 1/q &gt; 1/2, equivalently (p − 2)(q − 2) &lt; 4.
            </MathLine>
            <p>
              We add the angles inside the faces. A full 360° can lie flat.
              Strictly less than 360° leaves angular room for a convex corner.
            </p>
          </Step>
          <Step
            number={2}
            title="Enumerate every possible face-and-corner type"
          >
            <MathLine>p = 3: α = 60°; q = 3, 4, 5.</MathLine>
            <MathLine>p = 4: α = 90°; q = 3.</MathLine>
            <MathLine>p = 5: α = 108°; q = 3.</MathLine>
            <MathLine>p ≥ 6: α ≥ 120°; q ≥ 3 gives qα ≥ 360°.</MathLine>
            <p>
              The surviving pairs are (3,3), (3,4), (3,5), (4,3), and (5,3).
              Each is realized by a regular convex solid, unique up to scale and
              orientation: tetrahedron, octahedron, icosahedron, cube, and
              dodecahedron respectively.
            </p>
            <p>
              The inequality supplies exclusion; the five actual constructions
              supply existence. Together those facts establish exactly five
              regular convex types.
            </p>
          </Step>
          <Step number={3} title="Recover the counts with Euler’s relation">
            <p>Use pF = 2E, qV = 2E, and V − E + F = 2. Substituting gives:</p>
            <MathLine>E = 2/(2/p + 2/q − 1); F = 2E/p; V = 2E/q.</MathLine>
            <MathLine>
              (3,3): V = 4, E = 6, F = 4. (3,4): V = 6, E = 12, F = 8.
            </MathLine>
            <MathLine>
              (3,5): V = 12, E = 30, F = 20. (4,3): V = 8, E = 12, F = 6.
            </MathLine>
            <MathLine>(5,3): V = 20, E = 30, F = 12.</MathLine>
            <p>
              The value 2 is a whole-boundary count shared by convex polyhedra.
              The Platonic definition separately asks for congruent regular
              faces, a uniform vertex arrangement, and convexity.
            </p>
          </Step>
          <Sources names={["polygon", "solids", "euler"]} />
        </>
      )}
    </section>
  );
}
