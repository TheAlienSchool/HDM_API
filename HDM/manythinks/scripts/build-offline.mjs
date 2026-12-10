import { build } from "vite";
import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = process.argv[2] || "/home/ubuntu/output/Many-Things-offline.html";
await build({ configFile: path.join(root, "offline/vite.config.ts") });
const built = path.join(root, "dist/offline");
const files = await readdir(built);
const cssFiles = files.filter(file => file.endsWith(".css"));
let styles = await readFile(path.join(root, "offline/assets/fonts-inline.css"), "utf8");
for (const file of cssFiles) styles += "\n" + await readFile(path.join(built, file), "utf8");
let script = await readFile(path.join(built, "many-thinks.js"), "utf8");
script = script.replace(/<\/script/gi, "<\\/script");
styles = styles.replace(/<\/style/gi, "<\\/style");
const icon = (await readFile(path.join(root, "offline/assets/image-2.webp"))).toString("base64");
if (/url\(["']?https?:/i.test(styles)) throw new Error("Offline styles retain a remote font or asset.");
if (script.includes("/manus-storage/async-images/")) throw new Error("Offline script retains a remote artwork reference.");
const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#161715">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; connect-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="description" content="The self-contained playable geometry adventure from THE ÅLïEN SCöÕL for Creative Thinking. Lessons, experiments, proofs, and progression work offline.">
<title>Many Things Can Be Triangle At Once · Offline Edition</title>
<link rel="icon" href="data:image/webp;base64,${icon}">
<style>${styles}</style>
</head>
<body>
<div id="root"></div>
<noscript>This playable geometry book uses JavaScript. Open this saved HTML file in a browser with JavaScript enabled.</noscript>
<script>${script}</script>
</body>
</html>
`;
await mkdir(path.dirname(output), { recursive: true });
await writeFile(output, html, "utf8");
console.log("Offline edition complete:", output);
console.log("Bytes:", Buffer.byteLength(html), "| Script files: 1 inline | Styles, fonts, and artwork: embedded");
