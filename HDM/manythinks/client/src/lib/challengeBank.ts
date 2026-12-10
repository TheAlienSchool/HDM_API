import type { ChapterId } from "./learningContent";

export const ASSESSED_CHAPTERS = [
  "joints",
  "names",
  "split",
  "golden",
  "pentagon",
  "solids",
  "five",
] as const;
export type AssessedChapter = (typeof ASSESSED_CHAPTERS)[number];
export type Challenge = {
  id: string;
  chapter: AssessedChapter | "return";
  domain: AssessedChapter;
  core: boolean;
  prompt: string;
  choices: readonly [string, string, string];
  correct: number;
  rationale: string;
  hint: string;
  source: string;
};

export const CHALLENGE_SOURCES = {
  basics:
    "https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles",
  stability:
    "https://openstax.org/books/college-physics-2e/pages/9-3-stability",
  bracing: "https://engineeringstatics.org/Chapter_06-trusses.html",
  golden: "https://mathworld.wolfram.com/GoldenTriangle.html",
  gnomon: "https://mathworld.wolfram.com/GoldenGnomon.html",
  pentagon: "https://mathworld.wolfram.com/RegularPentagon.html",
  solids: "https://mathworld.wolfram.com/PlatonicSolid.html",
  five: "https://www.mathsisfun.com/geometry/platonic-solids-why-five.html",
  construction:
    "lesson:geometry.ts/splitTriangle; BC=BD=1, AB=AC=r, CD=1/r, AD=r-1/r",
} as const;

function q(
  id: string,
  chapter: AssessedChapter,
  prompt: string,
  choices: Challenge["choices"],
  correct: number,
  rationale: string,
  hint: string,
  source: string,
  core = true
): Challenge {
  return {
    id,
    chapter,
    domain: chapter,
    core,
    prompt,
    choices,
    correct,
    rationale,
    hint,
    source,
  };
}

/** Three required concepts per chapter; the fourth is optional interleaved practice.
 * The choice order is fixed: rendering must never sort or shuffle without preserving indices.
 * Golden/solid references were checked against MathWorld and Maths Is Fun; construction
 * values follow the local coordinate model and are checked in journeyEngine.test.ts.
 */
export const CHAPTER_QUESTIONS: readonly Challenge[] = [
  q(
    "joints-hinge",
    "joints",
    "We turn a rigid forearm at its hinge. What remains constant?",
    ["The hinge angle", "The forearm length", "The forearm position"],
    1,
    "A hinge changes the opening and position while a rigid forearm keeps its own length. We separate the moving assembly from each rigid part.",
    "Follow the segment from one endpoint to the other.",
    CHALLENGE_SOURCES.basics
  ),
  q(
    "joints-brace",
    "joints",
    "We add a fixed diagonal to an ideal four-bar hinged frame. What changes?",
    [
      "The triangle brace fixes the frame shape",
      "Every hinge becomes an elastic band",
      "The four side lengths must increase",
    ],
    0,
    "The diagonal forms triangles with fixed side lengths. Their shape is fixed, so the ideal frame resists racking (leaning sideways) without changing its bar lengths.",
    "Three fixed lengths determine a triangle shape.",
    CHALLENGE_SOURCES.bracing
  ),
  q(
    "joints-balance",
    "joints",
    "For a stationary pose on level ground, where does the center-of-mass projection give a tipping margin?",
    [
      "Outside the support region",
      "At any point above the head",
      "Inside the support region",
    ],
    2,
    "We gain a tipping margin when the vertical center-of-mass projection lies inside the ground-contact support region. This simplified static rule is not a full model of walking.",
    "Compare the projected balance point with actual ground contacts.",
    CHALLENGE_SOURCES.stability
  ),
  q(
    "joints-angle",
    "joints",
    "We draw longer arms along the same two rays. What happens to their angle?",
    ["It doubles", "It stays the same", "It becomes 180°"],
    1,
    "An angle measures an opening, not the lengths of its drawn arms. Extending the same rays preserves the opening.",
    "We are measuring a turn rather than a distance.",
    CHALLENGE_SOURCES.basics,
    false
  ),
  q(
    "names-inclusive",
    "names",
    "Which names all describe an equilateral triangle under our inclusive convention?",
    [
      "Equilateral, isosceles, and acute",
      "Equilateral and obtuse",
      "Scalene and right",
    ],
    0,
    "Three equal sides satisfy at least two equal sides. Its three 60° angles are acute, so all three names coexist. The naming room has room.",
    "Our isosceles definition uses at least two equal sides.",
    CHALLENGE_SOURCES.basics
  ),
  q(
    "names-right",
    "names",
    "We measure angles 45°, 45°, and 90°. Which pair of names fits?",
    ["Scalene and acute", "Equilateral and right", "Isosceles and right"],
    2,
    "Equal angles face equal sides, and the 90° angle makes this a right triangle. Side labels and angle labels describe different properties.",
    "Inspect the equal angles and the largest angle separately.",
    CHALLENGE_SOURCES.basics
  ),
  q(
    "names-obtuse",
    "names",
    "We measure angles 36°, 36°, and 108°. How do we classify this triangle?",
    ["Equilateral and acute", "Isosceles and obtuse", "Scalene and right"],
    1,
    "Two equal angles give two equal opposite sides. The 108° angle is greater than 90°, so the triangle is obtuse.",
    "One angle crosses 90°; two angles match.",
    CHALLENGE_SOURCES.basics
  ),
  q(
    "names-rotate",
    "names",
    "We rotate a scalene triangle without stretching it. What follows?",
    [
      "Its longest side becomes its shortest",
      "It becomes equilateral",
      "Its side and angle classifications stay the same",
    ],
    2,
    "Rotation preserves lengths and angles. We change the view while the mathematical facts remain.",
    "Rotation moves a figure without stretching it.",
    CHALLENGE_SOURCES.basics,
    false
  ),
  q(
    "split-similar",
    "split",
    "In our r > 1 construction, ABC is similar to BDC. Which correspondence follows the letter order?",
    [
      "A ↔ B, B ↔ D, C ↔ C",
      "A ↔ D, B ↔ B, C ↔ C",
      "A ↔ C, B ↔ D, C ↔ B",
    ],
    0,
    "The ordered statement ABC ∼ BDC matches first to first, second to second, and third to third. The small apex is B, not D.",
    "Read corresponding letters in the same position.",
    CHALLENGE_SOURCES.construction
  ),
  q(
    "split-leftover",
    "split",
    "At r = 2, remainder ABD has AB = 2, AD = 1.5, BD = 1. Which side classification fits?",
    ["Equilateral", "Isosceles", "Scalene"],
    2,
    "All three side lengths differ, so ABD is scalene. BC belongs to the outside base; the remainder ABD uses BD.",
    "Compare the three listed boundary lengths.",
    CHALLENGE_SOURCES.construction
  ),
  q(
    "split-scale",
    "split",
    "At r = 2, copy BCD has length scale 1/2 relative to ABC. What is its area fraction?",
    ["1/2", "1/4", "2"],
    1,
    "Similar figures scale area by the square of their length scale. Here (1/2)² = 1/4. We account for both dimensions.",
    "Area uses two length dimensions.",
    CHALLENGE_SOURCES.construction
  ),
  q(
    "split-congruent",
    "split",
    "Copy BCD is a smaller similar copy of ABC. Which statement fits?",
    [
      "Its shape matches while its size differs",
      "It is congruent because the label matches",
      "Only its perimeter is guaranteed equal",
    ],
    0,
    "Similarity preserves shape through a common length ratio. Congruence also requires equal size, which this smaller copy does not have.",
    "Separate same shape from same shape and size.",
    CHALLENGE_SOURCES.construction,
    false
  ),
  q(
    "golden-equality",
    "golden",
    "Our construction gives AD = r − 1/r and BD = 1. Which exact setting makes AD = BD?",
    ["r = 2", "r = 1.618 exactly", "r = (1 + √5)/2"],
    2,
    "Solving r − 1/r = 1 gives r² − r − 1 = 0. For r > 1 the solution is φ = (1 + √5)/2; 1.618 is a rounded approximation.",
    "Use the exact positive root of r² − r − 1 = 0.",
    CHALLENGE_SOURCES.construction
  ),
  q(
    "golden-blue",
    "golden",
    "At r = φ, which description fits remainder ABD?",
    [
      "A 36°–72°–72° acute triangle",
      "A 36°–36°–108° obtuse isosceles triangle",
      "A triangle congruent to copy BCD",
    ],
    1,
    "Remainder ABD has AD = BD = 1 and angles 36°, 36°, 108°. It is a golden gnomon. Copy BCD is the acute golden triangle: related, distinct.",
    "Inspect the remainder ABD, including its 108° corner.",
    CHALLENGE_SOURCES.gnomon
  ),
  q(
    "golden-exact",
    "golden",
    "We set r close to φ and see nearly equal remainder sides. What establishes exact equality?",
    [
      "Showing that our r satisfies r − 1/r = 1 exactly",
      "A matching screen color",
      "Any decimal beginning 1.61",
    ],
    0,
    "An exact equation establishes the relationship. A nearby setting can suggest it through measurement, but a rounded readout alone does not prove equality.",
    "A visual approximation and an exact identity play different roles.",
    CHALLENGE_SOURCES.construction
  ),
  q(
    "golden-green",
    "golden",
    "Which angle set belongs to the acute golden triangle?",
    ["60°, 60°, 60°", "36°, 36°, 108°", "36°, 72°, 72°"],
    2,
    "The golden triangle has apex angle 36° and equal base angles 72°. All three are acute and sum to 180°.",
    "Its equal-side/base ratio is φ, and its apex angle is 36°.",
    CHALLENGE_SOURCES.golden,
    false
  ),
  q(
    "pentagon-ratio",
    "pentagon",
    "In a regular pentagon, which ratio equals φ?",
    [
      "Diagonal length divided by side length",
      "Interior angle divided by 360°",
      "Vertex count divided by side count",
    ],
    0,
    "A regular pentagon diagonal is φ times a side. We compare two lengths; its corner and side counts are both five.",
    "Choose a diagonal and a neighboring side as length references.",
    CHALLENGE_SOURCES.pentagon
  ),
  q(
    "pentagon-triangle",
    "pentagon",
    "We take two equal diagonals and one side of a regular pentagon as a triangle. What angles result?",
    ["36°, 36°, 108°", "36°, 72°, 72°", "45°, 45°, 90°"],
    1,
    "The two diagonal legs have length φ times the base side. They form the acute golden triangle, with angles 36°, 72°, 72°.",
    "The equal-leg/base ratio is φ.",
    CHALLENGE_SOURCES.golden
  ),
  q(
    "pentagon-symmetry",
    "pentagon",
    "What is the smallest positive rotation about its center that matches a regular pentagon to itself?",
    ["36°", "108°", "72°"],
    2,
    "A full 360° turn divides into five matching positions: 360° ÷ 5 = 72°. Rotation preserves every length ratio.",
    "Divide a full turn by the five equal positions.",
    CHALLENGE_SOURCES.pentagon
  ),
  q(
    "pentagon-regular",
    "pentagon",
    "What makes a pentagon regular?",
    [
      "Equal side lengths alone",
      "Equal side lengths and equal interior angles",
      "Five diagonals of any lengths",
    ],
    1,
    "A regular polygon has both equal sides and equal interior angles. A five-sided outline alone supplies neither equality.",
    "Regularity describes lengths and angles together.",
    CHALLENGE_SOURCES.solids,
    false
  ),
  q(
    "solids-definition",
    "solids",
    "Which conditions define a Platonic solid in this adventure?",
    [
      "Any closed object with five colors",
      "Golden triangle faces only",
      "Convexity, congruent regular faces, and the same face count at every vertex",
    ],
    2,
    "Platonic solids are convex, have congruent regular polygon faces, and the same number of faces at every vertex. We classify structure rather than decoration.",
    "Inspect the faces, each vertex, and the absence of inward dents.",
    CHALLENGE_SOURCES.solids
  ),
  q(
    "solids-net",
    "solids",
    "We arrange six squares on a plane. What makes the arrangement a cube net?",
    [
      "It is connected and folds into the cube surface without overlapping faces",
      "It has any six squares, connected or separate",
      "Every square lies in one straight row",
    ],
    0,
    "A cube net is a connected flat arrangement that closes into the six distinct faces of a cube. Six squares alone do not guarantee a usable arrangement.",
    "The folded panels must cover distinct cube faces and close the surface.",
    CHALLENGE_SOURCES.solids
  ),
  q(
    "solids-cube",
    "solids",
    "We count a cube, including the hidden structure. Which vertex, edge, face counts fit?",
    ["6, 8, 12", "8, 12, 6", "12, 6, 8"],
    1,
    "A cube has eight vertices, twelve edges, and six square faces. Its counts satisfy V − E + F = 8 − 12 + 6 = 2.",
    "Count the whole solid, including the back edges and corners.",
    CHALLENGE_SOURCES.solids
  ),
  q(
    "solids-sphere",
    "solids",
    "Which comparison fits a cube and a sphere?",
    [
      "Both have flat polygon faces",
      "Both are Platonic solids",
      "The cube is a polyhedron; the sphere has a curved surface",
    ],
    2,
    "A polyhedron is bounded by flat polygon faces. A sphere has a curved surface, so it belongs to a different class of solid.",
    "Inspect whether the boundary consists of flat polygons.",
    CHALLENGE_SOURCES.solids,
    false
  ),
  q(
    "five-hexagons",
    "five",
    "Three regular hexagons meet with 120° at each face corner. What does their 360° sum tell us?",
    [
      "They form the sharpest convex corner",
      "They use the full turn and lie flat",
      "They become equilateral triangles",
    ],
    1,
    "3 × 120° = 360° uses the full turn. A convex polyhedron corner needs a strictly smaller face-angle sum so the faces can rise from the plane.",
    "Compare the angle sum with a full turn.",
    CHALLENGE_SOURCES.five
  ),
  q(
    "five-pentagons",
    "five",
    "Which regular-pentagon face arrangement leaves angular room for a convex Platonic corner?",
    ["Three pentagons: 324°", "Four pentagons: 432°", "Five pentagons: 540°"],
    0,
    "Each regular pentagon corner is 108°. Three total 324°, below 360°; four total 432°, exceeding the convex-corner limit.",
    "Use at least three faces and a sum strictly below 360°.",
    CHALLENGE_SOURCES.five
  ),
  q(
    "five-scope",
    "five",
    "What does the statement exactly five describe?",
    [
      "Every possible three-dimensional object",
      "Every polyhedron with any faces",
      "Convex solids with congruent regular faces and uniform vertex structure",
    ],
    2,
    "There are five Platonic types up to scale and orientation, under those specific constraints. Many other polyhedra and curved solids exist. The council has rules, not jurisdiction over everything.",
    "Keep every condition in the Platonic definition.",
    CHALLENGE_SOURCES.solids
  ),
  q(
    "five-triangles",
    "five",
    "How many equilateral triangles can meet at a convex Platonic corner?",
    ["Exactly six", "Three, four, or five", "Any positive number"],
    1,
    "Their face angles are 60°. At least three faces must meet, and fewer than six keep the total strictly below 360°: three, four, or five.",
    "Solve 3 ≤ count and count × 60° < 360°.",
    CHALLENGE_SOURCES.five,
    false
  ),
];

function transfer(
  id: string,
  domain: AssessedChapter,
  prompt: string,
  choices: Challenge["choices"],
  correct: number,
  rationale: string,
  hint: string,
  source: string
): Challenge {
  return {
    id,
    chapter: "return",
    domain,
    core: false,
    prompt,
    choices,
    correct,
    rationale,
    hint,
    source,
  };
}

export const TRANSFER_QUESTIONS: readonly Challenge[] = [
  transfer(
    "transfer-workshop",
    "joints",
    "We build a stationary display on level ground. A heavy accessory moves the center-of-mass projection outside its support region. What offers a static tipping margin?",
    [
      "Make the accessory brighter",
      "Move the combined projection back inside the support region",
      "Measure only the display height",
    ],
    1,
    "We can reposition mass or widen actual contacts so the combined center-of-mass projection lies inside the support region. Appearance alone supplies no static margin.",
    "Use the relationship between mass distribution and ground contacts.",
    CHALLENGE_SOURCES.stability
  ),
  transfer(
    "transfer-labels",
    "names",
    "We find a triangular sign with angles 50°, 50°, and 80°. Which two labels coexist?",
    ["Isosceles and acute", "Equilateral and acute", "Scalene and obtuse"],
    0,
    "Two equal angles imply two equal opposite sides, and every angle is below 90°. The sign is isosceles and acute regardless of its orientation.",
    "Inspect repeated angles and the largest angle separately.",
    CHALLENGE_SOURCES.basics
  ),
  transfer(
    "transfer-scale",
    "split",
    "We make a similar triangular panel with all lengths one third of the original. What fraction of the original area does it cover?",
    ["1/3", "3", "1/9"],
    2,
    "The area factor is the square of the common length factor: (1/3)² = 1/9. This scaling rule transfers beyond our particular cut.",
    "Square the common length factor.",
    CHALLENGE_SOURCES.basics
  ),
  transfer(
    "transfer-precision",
    "golden",
    "A sensor displays r = 1.618. What can we responsibly conclude about AD = r − 1/r compared with BD = 1?",
    [
      "They are proven exactly equal",
      "The readout suggests near equality; exact equality requires r = φ",
      "Their equality depends on surface decoration",
    ],
    1,
    "The displayed decimal is rounded. Exact equality is governed by r − 1/r = 1, whose admissible solution is φ. We distinguish measurement from an exact identity.",
    "Keep approximate and exact equality separate.",
    CHALLENGE_SOURCES.construction
  ),
  transfer(
    "transfer-bridge",
    "pentagon",
    "A regular pentagonal panel has side length 10 cm. What is its exact diagonal length?",
    ["10φ cm", "72 cm", "5 cm"],
    0,
    "The diagonal-to-side ratio is φ, so a 10-cm side gives a 10φ-cm diagonal. The 72° rotation describes an angle, not a length.",
    "Apply the fixed diagonal-to-side length ratio.",
    CHALLENGE_SOURCES.pentagon
  ),
  transfer(
    "transfer-package",
    "solids",
    "A closed convex package has nonsquare rectangular faces. Why is it outside the Platonic family?",
    [
      "Packages are excluded by their purpose",
      "Convexity alone disqualifies it",
      "Its rectangular faces are not regular polygons",
    ],
    2,
    "A nonsquare rectangle has unequal adjacent side lengths. The faces therefore fail regularity even though the package can be convex and closed.",
    "A regular polygon needs equal side lengths and equal angles.",
    CHALLENGE_SOURCES.solids
  ),
  transfer(
    "transfer-corner",
    "five",
    "We propose a convex corner where four square faces meet. Which evidence resolves the proposal?",
    [
      "Four sides make every square work",
      "4 × 90° = 360°, while a convex corner needs less than 360°",
      "Squares count as triangles after folding",
    ],
    1,
    "Four square face angles sum to a full turn, so they can lie flat and make no pointed corner. Three square faces total 270° and permit the cube corner.",
    "Apply the strict angle-sum constraint to the square face angles.",
    CHALLENGE_SOURCES.five
  ),
  transfer(
    "transfer-area",
    "split",
    "We cut a triangular sheet into two pieces and rearrange both without gaps or overlaps. Which quantity is preserved?",
    [
      "Total area",
      "Every outside boundary length",
      "Every original angle between pieces",
    ],
    0,
    "Keeping all pieces without gaps or overlaps preserves total area. Rearrangement can change the outside perimeter and the angles at which pieces meet.",
    "Account for all the material rather than the new outline.",
    CHALLENGE_SOURCES.basics
  ),
];

export const CHALLENGE_BANK: readonly Challenge[] = [
  ...CHAPTER_QUESTIONS,
  ...TRANSFER_QUESTIONS,
];
const byId = new Map(CHALLENGE_BANK.map(question => [question.id, question]));
export function getQuestion(id: string): Challenge | undefined {
  return byId.get(id);
}
export function questionsFor(chapter: ChapterId): readonly Challenge[] {
  return CHALLENGE_BANK.filter(question => question.chapter === chapter);
}
