// Builds the book for the HDM Insights Academy.
//   node scripts/build-hia.mjs <path to the Academy's explorers folder>
// Writes many-thinks-app/ there and refreshes the ?v= tags in many-thinks.html.
import { build } from "vite";
import { createHash } from "node:crypto";
import { cp, mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const explorers = path.resolve(
  process.argv[2] || path.join(root, "../../explorers")
);
const out = path.join(explorers, "many-thinks-app");
const built = path.join(root, "dist/hia");
const assets = path.join(root, "offline/assets");

await build({ configFile: path.join(root, "offline/vite.hia.config.ts") });

// Typefaces: the offline edition embeds them; here each one becomes a file.
const byContent = new Map();
for (const file of await readdir(assets))
  if (file.endsWith(".woff2"))
    byContent.set((await readFile(path.join(assets, file))).toString("base64"), file);
const used = new Set();
const faces = (
  await readFile(path.join(assets, "fonts-inline.css"), "utf8")
).replace(/url\(data:font\/woff2;base64,([^)]+)\)/g, (_, data) => {
  const file = byContent.get(data);
  if (!file) throw new Error("A typeface has no matching woff2 file.");
  used.add(file);
  return `url(type/${file})`;
});

const styles = faces + "\n" + (await readFile(path.join(built, "many-thinks.css"), "utf8"));
const script = await readFile(path.join(built, "many-thinks.js"), "utf8");
// js/app.js leaves out a repeat visit's script when a line starts this way.
if (/^(?:class|const|let)\s/m.test(script))
  throw new Error("The page swap would leave this script out on a second visit.");
if (/import\.meta/.test(script)) throw new Error("import.meta remains in the script.");

await mkdir(path.join(out, "type"), { recursive: true });
for (const file of await readdir(built)) await cp(path.join(built, file), path.join(out, file));
for (const file of used) await cp(path.join(assets, file), path.join(out, "type", file));
await writeFile(path.join(out, "many-thinks.css"), styles);

const tag = createHash("sha256").update(styles).update(script).digest("hex").slice(0, 8);
const page = path.join(explorers, "many-thinks.html");
if (existsSync(page)) {
  const html = await readFile(page, "utf8");
  await writeFile(page, html.replace(/(many-thinks\.(?:js|css))\?v=[\w-]+/g, `$1?v=${tag}`));
}
console.log("Academy edition complete:", out, "| version", tag);
