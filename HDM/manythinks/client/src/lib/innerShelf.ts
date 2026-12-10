import {
  binaryValue,
  linesFromValue,
  type BinaryLine,
  type SixLines,
} from "./innerGeometry";

/** Trigram values use bottom-line-first weights 1, 2, 4. */
const trigram = {
  heaven: 7,
  earth: 0,
  thunder: 1,
  water: 2,
  mountain: 4,
  wind: 6,
  fire: 5,
  lake: 3,
} as const;
type Trigram = keyof typeof trigram;

/** [lower, upper, traditional name in plain English, tea, question], in King Wen order. */
const shelf: [Trigram, Trigram, string, string, string][] = [
  ["heaven", "heaven", "The Creative", "Dragon Kettle Black", "What would you begin today if you had all your strength?"],
  ["earth", "earth", "The Receptive", "Deep Bowl Barley", "What are you ready to receive?"],
  ["thunder", "water", "Difficulty at the Start", "First Pancake Chai", "What wobbly first try are you willing to love?"],
  ["water", "mountain", "Beginner’s Mind", "Why-Why-Why Rooibos", "What would a seven-year-old ask about this?"],
  ["heaven", "water", "Waiting", "Watched Pot Green", "What is on its way while you rest?"],
  ["water", "heaven", "Conflict", "Two Spoons Mint", "Which part of the other side can you agree with?"],
  ["water", "earth", "The Army", "Marching Band Assam", "Who walks beside you, and what is each person’s job?"],
  ["earth", "water", "Holding Together", "You Are Not Alone", "Who could you sit with today?"],
  ["heaven", "wind", "Small Taming", "Teaspoon of Patience", "What small kindness would hold this steady?"],
  ["lake", "heaven", "Careful Steps", "Tiptoe Past the Tiger", "How softly can you step and still get there?"],
  ["heaven", "earth", "Peace", "Porch Swing Peach", "Where does giving already meet receiving in your day?"],
  ["earth", "heaven", "Standstill", "Closed for Lunch Lemon", "What would you like to let rest for now?"],
  ["fire", "heaven", "Fellowship", "Campfire Cocoa", "Who would you invite to the fire?"],
  ["heaven", "fire", "Great Having", "Full Pantry Pu-erh", "What do you have plenty of, and who could use some?"],
  ["mountain", "earth", "Modesty", "Plain Cup White", "What good thing could you do in secret?"],
  ["earth", "thunder", "Enthusiasm", "We Got the Jazz", "What song makes your foot tap?"],
  ["thunder", "lake", "Following", "Follow Your Curiosity", "What are you curious about right now?"],
  ["wind", "mountain", "Repair", "Mended Mug Turmeric", "What would you enjoy fixing?"],
  ["lake", "earth", "Approach", "Doorstep Daisy", "What is coming closer, and how will you greet it?"],
  ["earth", "wind", "Looking From Above", "Rooftop Oolong", "What do you see when you climb one step higher?"],
  ["thunder", "fire", "Biting Through", "Crunchy Ginger Snap", "What one clear yes or no would free you?"],
  ["fire", "mountain", "Grace", "Lace Curtain Rose", "Where is beauty already in the room?"],
  ["earth", "mountain", "Falling Away", "Autumn Leaf Loose", "What are you finished carrying?"],
  ["thunder", "earth", "Return", "Second Steep", "What would you like to come back to?"],
  ["thunder", "heaven", "Innocence", "Puddle Jumper Pear", "What would you do just because it is fun?"],
  ["heaven", "mountain", "Great Taming", "Big Pot, Low Flame", "What strength are you saving up?"],
  ["thunder", "mountain", "Nourishment", "Occasionally French Fries", "What truly feeds you?"],
  ["wind", "lake", "Great Weight", "Extra Shelf Espresso", "Which load could you set down or share?"],
  ["water", "water", "Deep Water", "Ocean Floor Seaweed", "What do you trust when the water is deep?"],
  ["fire", "fire", "Clear Fire", "Stay Lit", "What keeps your light burning?"],
  ["mountain", "lake", "Attraction", "Magnet Marmalade", "What draws you nearer?"],
  ["wind", "thunder", "Lasting", "Old Friend Earl Grey", "What have you kept doing for years because you love it?"],
  ["mountain", "heaven", "Retreat", "Three Days Off", "Where could you go to be quiet?"],
  ["heaven", "thunder", "Great Power", "Gentle Giant Cardamom", "How gently can you use your strength?"],
  ["earth", "fire", "Progress", "Sunrise Orange", "What grew a little since yesterday?"],
  ["fire", "earth", "Hidden Light", "Night Light Chamomile", "What light are you keeping safe inside?"],
  ["fire", "wind", "Family", "Everybody’s Table", "Who taught you something in a kitchen?"],
  ["lake", "fire", "Difference", "Opposite Socks Hibiscus", "What can two different people see together?"],
  ["mountain", "water", "Obstacle", "Boulder in the Path", "What might the long way around show you?"],
  ["water", "thunder", "Release", "Rain on the Window", "What knot is ready to loosen?"],
  ["lake", "mountain", "Less", "Half a Biscuit", "What gets better when you take some away?"],
  ["thunder", "wind", "More", "Heaping Spoon Honey", "Where could you give one extra scoop?"],
  ["heaven", "lake", "Breakthrough", "Kettle Whistle", "What truth is ready to be said out loud?"],
  ["wind", "heaven", "Meeting", "Surprise Visitor Vanilla", "Who or what just showed up?"],
  ["earth", "lake", "Gathering", "Potluck Punch", "What brings your people together?"],
  ["wind", "earth", "Growing Upward", "Sprout and Ladder", "What is the next small step up?"],
  ["water", "lake", "Tiredness", "Nap First Lavender", "What kind of rest do you need?"],
  ["wind", "water", "The Well", "Everyone’s Water", "What source do you keep going back to?"],
  ["fire", "lake", "Great Change", "New Skin Snakeroot", "What are you becoming?"],
  ["wind", "fire", "The Cauldron", "Slow Stew Saffron", "What ordinary things could you cook into something new?"],
  ["thunder", "thunder", "Thunder", "Rattling Teacups", "What woke you up?"],
  ["mountain", "mountain", "Keeping Still", "The Conscious Pause", "Can you pause, breathe, observe, and then choose?"],
  ["mountain", "wind", "Gradual Growth", "Slow Tree Sencha", "What grows best when you give it time?"],
  ["lake", "thunder", "Joining In", "Crooked Invitation", "Where are you invited, and where would you like to be?"],
  ["fire", "thunder", "Fullness", "Noon Sun Saffron Bun", "What would you like to remember about today?"],
  ["mountain", "fire", "The Traveler", "Suitcase Spice", "What do you bring with you wherever you go?"],
  ["wind", "wind", "Gentle Wind", "Stay Soft", "What could a soft touch change?"],
  ["lake", "lake", "Joy", "Giggle Juice", "When did you last laugh until it hurt?"],
  ["water", "wind", "Melting", "Ice Into Ocean", "What is ready to flow again?"],
  ["lake", "water", "Limits", "Exactly One Cup", "What rule helps you play?"],
  ["lake", "wind", "Inner Truth", "The Precise Pour", "What do you know before you can say why?"],
  ["mountain", "thunder", "Small Steps", "Little Wing Lemongrass", "What tiny thing can you do well today?"],
  ["fire", "water", "Already Across", "Last Sip", "What have you finished that deserves a thank-you?"],
  ["water", "fire", "Before the Crossing", "Completion Is En Route", "What wonderful thing is still unfinished?"],
];

export type TeaLeaf = {
  /** Lesson encoding, 0 to 63. */
  value: number;
  /** Place in the received King Wen order, 1 to 64. */
  place: number;
  name: string;
  tea: string;
  question: string;
};

/** Indexed by lesson encoding. */
export const teaLeaves: readonly TeaLeaf[] = shelf
  .map(([lower, upper, name, tea, question], index) => ({
    value: trigram[lower] + 8 * trigram[upper],
    place: index + 1,
    name,
    tea,
    question,
  }))
  .sort((a, b) => a.value - b.value);

/** The four inner lines, doubled: lines 2-3-4 below, lines 3-4-5 above. */
export function innerSteep(lines: SixLines): SixLines {
  const [, b, c, d, e] = lines;
  return [b, c, d, c, d, e] as SixLines;
}

/** True when the bottom-to-top and top-to-bottom readings agree. */
export function isMirror(lines: SixLines): boolean {
  return lines[0] === lines[5] && lines[1] === lines[4] && lines[2] === lines[3];
}

/** The four patterns that repeated steeping always reaches. */
export const deepTeas: readonly number[] = [0, 21, 42, 63];

function reversedBits(value: number): number {
  return [...linesFromValue(value)].reduce<number>(
    (sum, line, index) => sum + line * 2 ** (5 - index),
    0
  );
}

/** Ring of sixty-four: entry p faces entry p + 32, and the pair sums to 63. */
export const teaRing: readonly number[] = Array.from({ length: 64 }, (_, p) =>
  reversedBits(p < 32 ? p : 95 - p)
);

/** Six fair coin flips, bottom line first. */
export function kettleChoice(random: () => number = Math.random): SixLines {
  return Array.from({ length: 6 }, () =>
    random() < 0.5 ? 0 : 1
  ) as BinaryLine[] as unknown as SixLines;
}

export { INNER_KEY } from "./storageKeys";

/** Reads a saved shelf; unreadable entries are left out. */
export function readShelf(raw: string | null): number[] {
  try {
    const saved: unknown = JSON.parse(raw ?? "[]");
    if (!Array.isArray(saved)) return [];
    return [...new Set(saved)].filter(
      (v): v is number => Number.isInteger(v) && v >= 0 && v <= 63
    );
  } catch {
    return [];
  }
}

export type Treasure = { id: string; hint: string; name: string; found: string };
export const treasures: readonly Treasure[] = [
  {
    id: "pair",
    hint: "Pour a tea, then pour everything it leaves out.",
    name: "The Other Half",
    found:
      "You poured a pattern and its complement. Together they use every line: their labels total 63.",
  },
  {
    id: "mirror",
    hint: "Eight teas look the same upside down.",
    name: "The Mirror Shelf",
    found:
      "You poured all eight. The bottom three lines decide the top three, so there are 2³ = 8 mirrors.",
  },
  {
    id: "deep",
    hint: "Four teas wait at the bottom of every pot. Steep one leaf again and again.",
    name: "The Bottom of the Pot",
    found:
      "You poured all four. After two steeps only lines 3 and 4 still matter: 2² = 4 endings for 64 beginnings.",
  },
  {
    id: "crossing",
    hint: "The last two teas on the old shelf belong together.",
    name: "The Math Is Mathing",
    found:
      "Already Across, then Before the Crossing. The old book ends with the unfinished one, so it can begin again.",
  },
  {
    id: "full",
    hint: "The whole shelf.",
    name: "Sixty-Four Cups",
    found: "Every pattern six lines can make has passed through your hands.",
  },
];

export function foundTreasures(poured: readonly number[]): string[] {
  const has = new Set(poured);
  const mirrors = teaLeaves.filter(t => isMirror(linesFromValue(t.value)));
  const place = (n: number) => teaLeaves.find(t => t.place === n)!.value;
  const found: string[] = [];
  if (poured.some(v => has.has(63 - v))) found.push("pair");
  if (mirrors.every(t => has.has(t.value))) found.push("mirror");
  if (deepTeas.every(v => has.has(v))) found.push("deep");
  if (has.has(place(63)) && has.has(place(64))) found.push("crossing");
  if (has.size === 64) found.push("full");
  return found;
}

export const leafFor = (lines: SixLines): TeaLeaf => teaLeaves[binaryValue(lines)];
