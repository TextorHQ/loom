#!/usr/bin/env node
// Writes the Loom logo files from logo/mark.json and logo/wordmark.json. `--check` fails when one is stale.
// The mark follows the Textor needle and the Mordant drop: same grid, same cloth line, same lockup geometry.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const mark = read("logo/mark.json");
const word = read("logo/wordmark.json");
const tokens = read("tokens/tokens.json");
const ink = tokens.palette.ink.hex;
const paper = tokens.palette.paper.hex;
const check = process.argv.includes("--check");

const n = (v) => Number(v.toFixed(2)).toString();

// A bar with each end either fully round (a free thread end) or softened by `soft` (a cut end).
function bar({ x, y, w, h, ends }) {
  const s = mark.soft;
  const top = ends === "round" || ends === "round-top" ? w / 2 : s;
  const bottom = ends === "round" || ends === "round-bottom" ? w / 2 : s;
  const [r, b] = [x + w, y + h];
  return [
    `M${n(x)},${n(y + top)}`,
    `A${n(top)},${n(top)} 0 0 1 ${n(x + top)},${n(y)}`,
    `L${n(r - top)},${n(y)}`,
    `A${n(top)},${n(top)} 0 0 1 ${n(r)},${n(y + top)}`,
    `L${n(r)},${n(b - bottom)}`,
    `A${n(bottom)},${n(bottom)} 0 0 1 ${n(r - bottom)},${n(b)}`,
    `L${n(x + bottom)},${n(b)}`,
    `A${n(bottom)},${n(bottom)} 0 0 1 ${n(x)},${n(b - bottom)}`,
    "Z",
  ].join("");
}

const draw = (parts) => parts.map((p) => `<path d="${bar(p)}"/>`).join("");
const svg = (w, h, body, extra = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Loom"${extra}>${body}</svg>\n`;
const symbol = (fill, parts = mark.mark) => svg(mark.grid, mark.grid, draw(parts), ` fill="${fill}"`);

// The lockup uses the Textor and Mordant geometry: the mark at 2.95 times its grid, the name at a cap
// height of 140, starting 239.17 from the left with its baseline at 165.98.
const width = Math.ceil(239.17 + word.left + word.width + 4);
const lockup = (fill) => svg(width, 180, `<g transform="translate(0,-5.90) scale(2.95)">${draw(mark.mark)}</g><path transform="translate(239.17,165.98)" d="${word.d}"/>`, ` fill="${fill}"`);

// Favicon and app icon: the mark in paper on a square of ink. The compact mark is for 32 px and under.
const favicon = svg(64, 64, `<rect width="64" height="64" fill="${ink}"/><g fill="${paper}">${draw(mark.compact)}</g>`);
const appIcon = svg(1024, 1024, `<rect width="1024" height="1024" fill="${ink}"/><g transform="translate(192,192) scale(10)" fill="${paper}">${draw(mark.mark)}</g>`);

const files = new Map([
  ["logo/mark.svg", symbol(ink)],
  ["logo/mark-dark.svg", symbol(paper)],
  ["logo/mark-ink.svg", symbol("currentColor")],
  ["logo/mark-compact.svg", symbol(ink, mark.compact)],
  ["logo/lockup.svg", lockup(ink)],
  ["logo/lockup-dark.svg", lockup(paper)],
  ["logo/lockup-ink.svg", lockup("currentColor")],
  ["logo/favicon.svg", favicon],
  ["logo/app-icon.svg", appIcon],
  ["site/public/brand/loom-lockup.svg", lockup(ink)],
  ["site/public/brand/loom-lockup-dark.svg", lockup(paper)],
  ["site/public/brand/loom-mark.svg", symbol(ink)],
  ["site/public/brand/loom-mark-dark.svg", symbol(paper)],
  ["site/public/brand/loom-favicon.svg", favicon],
]);

const stale = [];
for (const [path, text] of files) {
  const full = join(root, path);
  if (check) {
    if (!existsSync(full) || readFileSync(full, "utf8") !== text) stale.push(path);
  } else {
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, text);
  }
}
if (stale.length > 0) {
  console.error(`Stale logo files. Run "npm run build" and commit:\n${stale.join("\n")}`);
  process.exit(1);
}
console.log(check ? "Logo files are up to date." : `Wrote ${files.size} logo files.`);
