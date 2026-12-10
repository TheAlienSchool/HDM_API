export const learner = "Kamau Zuberi Akabueze";
export const chapters = [
  {
    id: "letter",
    number: "00",
    title: "A triangle arrives inside a question",
    short: "Our invitation",
    tag: "We open the attachment :: then the question",
    subtitle: "An email holds a diagram. A diagram holds several ways to look.",
  },
  {
    id: "joints",
    number: "01",
    title: "A point. A length. A turn.",
    short: "Our toy workshop",
    tag: "We begin with the moving parts",
    subtitle: "We mark a location, measure a segment, and turn a hinge.",
  },
  {
    id: "names",
    number: "02",
    title: "One shape :: several precise names",
    short: "Our naming room",
    tag: "We change the question and keep the facts",
    subtitle:
      "Side lengths and angle openings give us separate classifications.",
  },
  {
    id: "split",
    number: "03",
    title: "What does the cut reveal?",
    short: "Our triangle lab",
    tag: "We inspect the whole and its pieces",
    subtitle: "A carefully placed segment reveals a smaller similar triangle.",
  },
  {
    id: "golden",
    number: "04",
    title: "Two measurements face the ruler",
    short: "Our equality test",
    tag: "We let exact equality settle the claim",
    subtitle: "We compare remainder ABD’s sides and solve for equality.",
  },
  {
    id: "pentagon",
    number: "05",
    title: "A triangle inside five sides",
    short: "Our five-sided bridge",
    tag: "We follow a length relationship",
    subtitle: "The regular pentagon gives the triangle a larger frame.",
  },
  {
    id: "solids",
    number: "06",
    title: "Six panels become a boundary",
    short: "Our folding chamber",
    tag: "We move from a face to a solid",
    subtitle: "We fold connected polygons and inspect three-dimensional forms.",
  },
  {
    id: "five",
    number: "07",
    title: "How much room makes a corner?",
    short: "Our council of five",
    tag: "We count the possibilities through a constraint",
    subtitle: "A convex corner requires a face-angle total below 360°.",
  },
  {
    id: "return",
    number: "08",
    title: "Many Things Can Be Triangle At Once",
    short: "Our letter back to Pseudo",
    tag: "We carry a test into the next encounter",
    subtitle: "We name the object, state the frame, and check the evidence.",
  },
] as const;
export type ChapterId = (typeof chapters)[number]["id"];
export const glossary: Record<string, { definition: string; example: string }> =
  {
    point: {
      definition:
        "An exact location with zero length, width, and thickness. We use a drawn dot as a visible marker for that location.",
      example: "We label the triangle’s top location A.",
    },
    segment: {
      definition:
        "A straight part of a line between two endpoints. We measure the distance between those endpoints as the segment’s length.",
      example:
        "We write AB for the segment joining A and B. In a length equation, AB means that segment’s length.",
    },
    ray: {
      definition:
        "A straight path starting at one endpoint and extending indefinitely in one direction.",
      example: "We form an angle with two rays sharing an endpoint.",
    },
    plane: {
      definition:
        "An ideal flat surface extending indefinitely in every direction along the surface, with zero thickness.",
      example:
        "We represent part of a plane on a screen. Our triangle rules use flat, Euclidean geometry.",
    },
    angle: {
      definition:
        "An opening between two rays sharing an endpoint. We measure the opening in degrees; we measure each drawn arm’s length separately.",
      example:
        "We read ∠ABC as the angle at B. The middle letter names the corner.",
    },
    degree: {
      definition: "One 360th of a full turn, written °.",
      example: "We measure a quarter-turn as 90° and a half-turn as 180°.",
    },
    vertex: {
      definition: "A corner or meeting point. The plural is vertices.",
      example:
        "We count three vertices on a triangle. Three square faces meet at each cube vertex.",
    },
    side: {
      definition: "One straight segment on a polygon’s boundary.",
      example: "We measure AB, BD, and DA as the three sides of ΔABD.",
    },
    triangle: {
      definition:
        "A closed flat shape formed by three straight segments joining three points and enclosing a region of positive area in a plane.",
      example:
        "We add a triangle’s three interior angles to get 180° in Euclidean geometry.",
    },
    Δ: {
      definition: "The symbol for triangle when placed before vertex names.",
      example: "We read ΔABD as the triangle with corners A, B, and D.",
    },
    acute: {
      definition:
        "An acute angle measures more than 0° and less than 90°. An acute triangle has three acute interior angles.",
      example: "We classify a 36°–72°–72° triangle as acute.",
    },
    right: {
      definition:
        "A right angle measures exactly 90°. A right triangle has one right interior angle.",
      example:
        "We classify a 45°–45°–90° triangle as both right and isosceles.",
    },
    obtuse: {
      definition:
        "An obtuse angle measures more than 90° and less than 180°. An obtuse triangle has one obtuse interior angle.",
      example: "We classify a 36°–36°–108° triangle as obtuse.",
    },
    isosceles: {
      definition:
        "A triangle with at least two equal side lengths. We use this inclusive definition throughout.",
      example:
        "We include every equilateral triangle in the isosceles family: three equal sides satisfy at least two equal sides.",
    },
    scalene: {
      definition: "A triangle with three pairwise different side lengths.",
      example: "We classify side lengths 2, 1.5, and 1 as scalene.",
    },
    equilateral: {
      definition:
        "A triangle with three equal side lengths. Each interior angle measures 60°.",
      example:
        "We classify an equilateral triangle as regular, acute, and isosceles.",
    },
    base: {
      definition:
        "A side we choose as a reference for a triangle. The reference side keeps that role when we rotate the drawing.",
      example: "We choose BC as the base of ABC and give BC length 1 unit.",
    },
    leg: {
      definition:
        "Here, either of the two equal sides of an isosceles triangle.",
      example: "We call AB and AC the legs of ABC.",
    },
    ratio: {
      definition: "A comparison made by dividing one quantity by another.",
      example:
        "We define r as leg length ÷ base length. A 20-cm leg and a 10-cm base give r = 2.",
    },
    u: {
      definition:
        "Here u abbreviates a chosen unit of length. We read 2 u as ‘two units’: two copies of our reference length placed end to end. We choose what 1 u represents before measuring.",
      example:
        "Our triangle lab chooses base BC as 1 u. If that reference length represents 10 cm, a side measuring 2 u represents 20 cm. Centimetres describe physical length; pixels describe the screen drawing; r compares lengths in the same unit.",
    },
    unit: {
      definition:
        "A chosen reference amount for measurement. A length unit answers how much length counts as one. We compare a segment with that reference to obtain a numerical measure.",
      example:
        "We can choose a 10-cm reference length as 1 u. Choosing a different ruler changes the numerical measure of the same object. Resizing the object changes its physical dimensions. Explore the ruler below to see the distinction.",
    },
    scale: {
      definition:
        "A size change that multiplies every length by the same positive factor. Angles retain their measures.",
      example:
        "We use a scale factor of 1/2 to halve each length. The area becomes 1/4 as large.",
    },
    similar: {
      definition:
        "Figures with equal corresponding angles and one common ratio between all corresponding lengths.",
      example:
        "We write ΔABC ∼ ΔBDC: original A matches small B, original B matches small D, and C matches C.",
    },
    congruent: {
      definition:
        "Figures with the same shape and size. We can match the figures exactly by moving, rotating, or reflecting them.",
      example:
        "We use scale factor 1 for congruent figures. Copy BCD has scale factor 1/r, with r > 1, so the copy is strictly smaller.",
    },
    "∼": {
      definition:
        "Here, the symbol for is similar to. The letter order gives the corresponding vertices.",
      example: "We read ΔABC ∼ ΔBDC as A↔B, B↔D, C↔C.",
    },
    area: {
      definition:
        "The amount of flat surface a shape covers, measured in square units.",
      example:
        "We preserve a dissection’s total area by keeping all pieces and arranging their interiors in separate regions.",
    },
    perimeter: {
      definition: "The total length around a shape’s outside boundary.",
      example:
        "We can rearrange cut pieces to change the outside boundary while preserving the pieces’ total area.",
    },
    subdivide: {
      definition:
        "To divide a whole into smaller parts. We can subdivide an ideal shape by drawing a segment.",
      example: "We draw BD to divide ABC into BDC and ABD.",
    },
    dissection: {
      definition:
        "A division of a shape into pieces for comparison or rearrangement.",
      example:
        "We split a rectangle along a diagonal to obtain two congruent triangles.",
    },
    leftover: {
      definition:
        "A piece’s role in this construction. We select similar copy BCD first and call remainder ABD the leftover.",
      example:
        "We call ABD the leftover. Side lengths and angles determine ABD’s triangle classifications separately.",
    },
    cevian: {
      definition:
        "A segment joining a triangle vertex to a point on the opposite side.",
      example:
        "We draw cevian BD in ABC. A midpoint line or angle bisector requires an additional condition on the construction.",
    },
    φ: {
      definition:
        "Phi, the exact golden ratio: (1 + √5)/2. Its rounded decimal is approximately 1.6180339887.",
      example: "We use φ − 1/φ = 1 to establish AD = BD in our construction.",
    },
    "√": {
      definition:
        "The square-root symbol. √5 is the positive number whose product with itself equals 5.",
      example:
        "We round √5 to 2.236 and φ to 1.618. The radical expressions retain exact values.",
    },
    "golden triangle": {
      definition:
        "An acute isosceles triangle with angles 36°, 72°, and 72°. The exact equal-leg/base ratio is φ.",
      example: "We obtain golden triangles ABC and copy BCD at exactly r = φ.",
    },
    "golden gnomon": {
      definition:
        "An obtuse isosceles triangle with angles 36°, 36°, and 108°. The exact long-side/short-side ratio is φ.",
      example:
        "We classify remainder ABD as a golden gnomon at exactly r = φ. ABD and copy BCD have different angle sets.",
    },
    polygon: {
      definition:
        "Here, a flat shape bounded by one closed loop of straight segments meeting only at their shared endpoints.",
      example: "We count triangles, squares, and pentagons as polygons.",
    },
    regular: {
      definition:
        "For a polygon, equal side lengths together with equal interior angles.",
      example:
        "We check both conditions. Every square is regular; a rhombus also needs four equal angles to be regular.",
    },
    diagonal: {
      definition:
        "A segment joining two vertices separated by at least one other vertex along a polygon’s boundary.",
      example:
        "We measure a regular pentagon’s diagonal as exactly φ times a side.",
    },
    net: {
      definition:
        "A flat connected arrangement of polygons that folds into a solid’s surface, with each polygon covering one face.",
      example:
        "We fold six squares into a cube when their arrangement places each panel on a distinct cube face.",
    },
    polyhedron: {
      definition:
        "A three-dimensional solid bounded by flat polygon faces. The plural is polyhedra.",
      example:
        "We classify a cube as a polyhedron and a sphere as a curved-surface solid.",
    },
    face: {
      definition: "One flat polygon panel on a polyhedron’s boundary.",
      example: "We count six square faces on a cube.",
    },
    edge: {
      definition: "A segment where two faces of a polyhedron meet.",
      example:
        "We count twelve cube edges, including the edges hidden behind the front faces.",
    },
    convex: {
      definition:
        "A solid is convex when the segment joining any two points in the solid lies entirely in the solid.",
      example: "We can apply this segment test to all five Platonic solids.",
    },
    "Platonic solid": {
      definition:
        "A convex polyhedron with congruent regular polygon faces and the same number of faces meeting at every vertex.",
      example:
        "We find exactly five Platonic types, treating changes of size and orientation as the same type. Other solid families have their own conditions.",
    },
    symmetry: {
      definition: "A rotation, reflection, or other rigid motion that maps a figure exactly onto itself.",
      example:
        "We rotate a regular pentagon 72° about its center to match the original outline.",
    },
    hinge: {
      definition: "A joint that permits relative rotation about one axis.",
      example:
        "We turn an ideal rigid toy arm at a hinge while preserving the arm’s length.",
    },
    "center of mass": {
      definition:
        "An object’s mass-weighted balance location. The distribution of mass determines that location.",
      example:
        "We shift the combined center of mass when we move a heavy accessory outward.",
    },
    "support polygon": {
      definition:
        "The smallest convex region enclosing the actual ground-contact patches.",
      example:
        "For static balance under gravity on level ground, we require the center-of-mass projection strictly inside this region for a positive tipping margin.",
    },
    "≈": {
      definition:
        "Approximately equal to. We use ≈ for a rounded value and = for exact equality.",
      example: "We write φ ≈ 1.618 and φ = (1 + √5)/2.",
    },
    "∠": {
      definition:
        "The angle symbol. With three letters, the middle letter names the vertex. With one letter here, that letter names the vertex.",
      example: "We read ∠ABC as the angle at B and ∠A as the angle at A.",
    },
    "u²": {
      definition:
        "Square units measure area. One square unit is the area of a square whose side measures 1 u. The superscript ² means the length unit is multiplied by itself.",
      example:
        "A 2-u by 3-u rectangle covers 6 unit squares, so its area is 6 u². Choose a reference length in the ruler experience to see how the area of one unit square follows it.",
    },
    "u³": {
      definition:
        "Cubic units measure volume. One cubic unit is the volume of a cube whose edge measures 1 u. The superscript ³ means the length unit is used as a factor three times.",
      example:
        "A box measuring 2 u by 3 u by 4 u holds 24 unit cubes, so its volume is 24 u³. A Platonic solid has volume; a flat triangular face has area. We name the measurement and its unit together.",
    },
    "V, E, F": {
      definition:
        "Counts for a polyhedron: V counts vertices, E counts edges, and F counts faces. Euler’s relation gives V − E + F = 2 for every convex polyhedron.",
      example: "We check a cube: 8 − 12 + 6 = 2. Each term is a count.",
    },
    COM: {
      definition:
        "The abbreviation for center of mass. We use x_COM for the horizontal position of that mass-weighted location in our toy model.",
      example:
        "We calculate x_COM = (1 × 0 + 2 × lean) / 3 by weighting the 1-kg base and 2-kg body positions by mass.",
    },
    "m and kg": {
      definition:
        "m means metres, a length unit. kg means kilograms, a mass unit. We track length and mass as separate quantities.",
      example:
        "We move a 2-kg body through 0.3 m. The body’s mass and the movement’s distance keep their respective units.",
    },
  };
export const sources = [
  {
    title:
      "Writing and reflection guidance · THE ÅLïEN SCöÕL for Creative Thinking",
    url: "https://thealienschool.com",
  },
  {
    title: "Points, lines, and planes · OpenStax",
    url: "https://openstax.org/books/contemporary-mathematics/pages/10-1-points-lines-and-planes",
  },
  {
    title: "Angles and triangles · OpenStax",
    url: "https://openstax.org/books/contemporary-mathematics/pages/10-3-triangles",
  },
  {
    title: "Isosceles triangle · Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/IsoscelesTriangle.html",
  },
  {
    title: "Golden triangle · Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/GoldenTriangle.html",
  },
  {
    title: "The golden ratio · University of St Andrews",
    url: "https://mathshistory.st-andrews.ac.uk/HistTopics/Golden_ratio/",
  },
  {
    title: "Platonic solids · Wolfram MathWorld",
    url: "https://mathworld.wolfram.com/PlatonicSolid.html",
  },
  {
    title: "Why five? · Maths Is Fun",
    url: "https://www.mathsisfun.com/geometry/platonic-solids-why-five.html",
  },
  {
    title: "Transforming toy history · The Strong Museum",
    url: "https://www.museumofplay.org/toys/transformers/",
  },
  {
    title: "Action-figure history · The Strong Museum",
    url: "https://www.museumofplay.org/blog/masters-of-the-universe-muscles-into-the-national-toy-hall-of-fame/",
  },
  {
    title: "Articulated toy history · Popular Mechanics",
    url: "https://www.popularmechanics.com/culture/a25994500/gi-joe-history/",
  },
  {
    title: "Triangle bracing · Engineering Statics",
    url: "https://engineeringstatics.org/Chapter_06-trusses.html",
  },
  {
    title: "Static stability · OpenStax",
    url: "https://openstax.org/books/college-physics-2e/pages/9-3-stability",
  },
];
export const quizzes: Partial<
  Record<
    ChapterId,
    {
      question: string;
      answers: string[];
      correct: number;
      feedback: string;
      hint: string;
    }
  >
> = {
  joints: {
    question:
      "When we turn a rigid toy forearm at a hinge, which measurement stays fixed?",
    answers: [
      "The angle at the hinge",
      "The length of the forearm",
      "The forearm’s position on the page",
    ],
    correct: 1,
    feedback:
      "We change the hinge angle while preserving the rigid forearm’s length. The articulated figure has several rigid parts joined for relative motion.",
    hint: "We compare the forearm’s length before and after the turn.",
  },
  names: {
    question:
      "Which evidence supports equilateral, isosceles, and acute for one triangle?",
    answers: [
      "Three equal sides and three 60° angles",
      "The rule that every triangle has exactly one classification",
      "A leg/base ratio of exactly φ",
    ],
    correct: 0,
    feedback:
      "We use the inclusive isosceles definition: three equal sides satisfy at least two equal sides. Three 60° angles establish acute. Each label passes its own test.",
    hint: "We check side equality and angle size separately.",
  },
  split: {
    question:
      "At r = 2, which evidence lets us classify leftover ABD as scalene?",
    answers: [
      "ABD’s surface shading",
      "ABD’s side lengths 2, 1.5, and 1",
      "The claim that every cut produces unequal sides",
    ],
    correct: 1,
    feedback:
      "We measure three different side lengths: AB = 2, AD = 1.5, and BD = 1. Those lengths establish scalene.",
    hint: "We inspect ABD’s own sides: AB, AD, and BD.",
  },
  golden: {
    question: "At exactly r = φ, how do we classify remainder ABD?",
    answers: [
      "Acute and equilateral",
      "Congruent to copy BCD",
      "Obtuse and isosceles",
    ],
    correct: 2,
    feedback:
      "We find AD = BD = 1 and angles 36°, 36°, and 108°. Remainder ABD is an obtuse isosceles golden gnomon; copy BCD is an acute golden triangle.",
    hint: "We compare 108° with 90° and check the two short side lengths.",
  },
  pentagon: {
    question: "Which ratio equals φ in a regular pentagon?",
    answers: [
      "Diagonal length ÷ side length",
      "Every angle measured in degrees",
      "Number of corners ÷ number of sides",
    ],
    correct: 0,
    feedback:
      "We divide diagonal length by side length to obtain exactly φ. Two equal diagonals and one side form a 36°–72°–72° triangle.",
    hint: "We compare two lengths measured in the same unit.",
  },
  solids: {
    question: "Which conditions do we require for a Platonic solid?",
    answers: [
      "Golden triangles on every face",
      "A repeating color pattern",
      "Congruent regular faces, equally many at each vertex, and convexity",
    ],
    correct: 2,
    feedback:
      "We require matching regular faces, the same face count at each vertex, and convexity. A cube satisfies these conditions with square faces.",
    hint: "We check face geometry and corner structure.",
  },
  five: {
    question:
      "What happens when we place three regular hexagons edge to edge around one vertex?",
    answers: [
      "The vertex has fewer than three faces",
      "120° + 120° + 120° = 360°, giving a flat meeting",
      "The regular hexagons have unequal sides",
    ],
    correct: 1,
    feedback:
      "We obtain a flat 360° meeting. A convex corner requires a total strictly below 360°. Three regular pentagons total 324°, leaving 36° of angular room.",
    hint: "We add the interior face angles at the shared vertex.",
  },
};
