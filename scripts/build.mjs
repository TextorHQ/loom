#!/usr/bin/env node
// Writes every generated file from tokens/tokens.json.
// `--check` writes nothing and fails when a generated file is stale.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { components, groups } from "../lib/components.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokens = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const check = process.argv.includes("--check");
const banner = "Generated from tokens/tokens.json by scripts/build.mjs. Do not edit.";

export function hexOf(role, theme) {
  const step = tokens.color[role]?.[theme];
  const hex = tokens.palette[step]?.hex;
  if (!hex) throw new Error(`colour ${role} (${theme}) names no palette step`);
  return hex;
}

const roles = Object.keys(tokens.color);
const lights = Object.entries(tokens.agent).filter(([n]) => !n.startsWith("$"));
const px = (n) => `${n}px`;
const ms = (n) => `${n}ms`;

function css() {
  const lines = [`/* ${banner} */`, ":root {", "  color-scheme: light dark;", ""];
  lines.push("  /* Colour. Each role is light-dark(light, dark). */");
  for (const role of roles) {
    lines.push(`  --${role}: light-dark(${hexOf(role, "light")}, ${hexOf(role, "dark")});`);
  }
  lines.push("", "  /* Type. */");
  for (const [name, f] of Object.entries(tokens.font)) lines.push(`  --font-${name}: ${f.stack};`);
  for (const [name, v] of Object.entries(tokens.text)) if (!name.startsWith("$")) lines.push(`  --text-${name}: ${v};`);
  for (const [name, v] of Object.entries(tokens.leading)) lines.push(`  --leading-${name}: ${v};`);
  lines.push("", "  /* Space, on a 4 then 8 px step. */");
  for (const [n, v] of Object.entries(tokens.space)) lines.push(`  --space-${n}: ${px(v)};`);
  lines.push("", "  /* Sizes. */");
  for (const [name, v] of Object.entries(tokens.size)) {
    if (name.startsWith("gutter-") || name.startsWith("target-")) continue;
    lines.push(`  --${name}: ${px(v)};`);
  }
  lines.push("", "  /* Lines, corners and motion. */");
  for (const [name, v] of Object.entries(tokens.stroke)) lines.push(`  --stroke-${name}: ${px(v)};`);
  for (const [name, v] of Object.entries(tokens.radius)) lines.push(`  --${name}: ${px(v)};`);
  lines.push(`  --dur-micro: ${ms(tokens.motion.micro)};`, `  --dur-short: ${ms(tokens.motion.short)};`, `  --ease: ${tokens.motion.ease};`);
  lines.push("", "  /* Agent lights. The only hues that glow. */");
  for (const [name, l] of lights) for (const part of ["light", "mid", "deep"]) lines.push(`  --agent-${name}-${part}: ${l[part]};`);
  lines.push("}", "");
  lines.push(`:root[data-theme="light"] { color-scheme: light; }`, `:root[data-theme="dark"] { color-scheme: dark; }`, "");
  lines.push(`@media (max-width: 60rem) { :root { --gutter: ${px(tokens.size["gutter-tablet"])}; --rail: 64px; } }`);
  lines.push(`@media (max-width: 40rem) { :root { --gutter: ${px(tokens.size["gutter-phone"])}; --rail: 36px; } }`, "");
  return lines.join("\n");
}

function resolved() {
  const color = Object.fromEntries(roles.map((r) => [r, { light: hexOf(r, "light"), dark: hexOf(r, "dark"), use: tokens.color[r].use }]));
  const { palette, contrast, ...rest } = tokens;
  delete rest.$comment;
  return { $comment: banner, ...rest, color };
}

// iOS: one colour set per role. The app tint is the set named AccentColor.
const pascal = (name) => name.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
const iosName = (role) => (role === "accent" ? "AccentColor" : `Loom${pascal(role)}`);
function component(hex) {
  const part = (i) => `0x${hex.slice(i, i + 2).toUpperCase()}`;
  return { "color-space": "srgb", components: { red: part(1), green: part(3), blue: part(5), alpha: "1.000" } };
}
function colorset(role) {
  return {
    colors: [
      { idiom: "universal", color: component(hexOf(role, "light")) },
      { idiom: "universal", appearances: [{ appearance: "luminosity", value: "dark" }], color: component(hexOf(role, "dark")) },
    ],
    info: { author: "xcode", version: 1 },
  };
}

// Android: loom_<role> in values/ and values-night/.
function androidXml(theme) {
  const rows = roles.map((r) => `    <color name="loom_${r.replaceAll("-", "_")}">${hexOf(r, theme)}</color>`);
  return `<?xml version="1.0" encoding="utf-8"?>\n<!-- ${banner} -->\n<resources>\n${rows.join("\n")}\n</resources>\n`;
}


// Tables in docs/*.md between <!-- tokens:name --> and <!-- /tokens:name --> come from the tokens.
const swatch = (h) => `\`${h}\``;
const tables = {
  color: () => ["| Role | Light | Dark | Use |", "| --- | --- | --- | --- |",
    ...roles.map((r) => `| \`${r}\` | ${tokens.color[r].light} ${swatch(hexOf(r, "light"))} | ${tokens.color[r].dark} ${swatch(hexOf(r, "dark"))} | ${tokens.color[r].use} |`)],
  contrast: () => ["| Text or mark | Ground | Floor | Light | Dark |", "| --- | --- | --- | --- | --- |",
    ...tokens.contrast.pairs.map(([fg, bg, floor]) => `| \`${fg}\` | \`${bg}\` | ${floor}:1 | ${ratio(hexOf(fg, "light"), hexOf(bg, "light"))}:1 | ${ratio(hexOf(fg, "dark"), hexOf(bg, "dark"))}:1 |`)],
  palette: () => ["| Step | Hex | From |", "| --- | --- | --- |",
    ...Object.entries(tokens.palette).map(([n, p]) => `| ${n} | ${swatch(p.hex)} | ${p.from} |`)],
  font: () => ["| Face | Token | Weights | Use |", "| --- | --- | --- | --- |",
    ...Object.entries(tokens.font).map(([n, f]) => `| ${f.stack.split(",")[0].replaceAll('"', "")} | \`--font-${n}\` | ${f.weights.join(", ")} | ${f.use} |`)],
  text: () => ["| Token | Size |", "| --- | --- |",
    ...Object.entries(tokens.text).filter(([n]) => !n.startsWith("$")).map(([n, v]) => `| \`--text-${n}\` | ${v.startsWith("clamp") ? `\`${v}\`` : `${v} (${parseFloat(v) * 16} px)`} |`)],
  space: () => ["| Token | px |", "| --- | --- |", ...Object.entries(tokens.space).map(([n, v]) => `| \`--space-${n}\` | ${v} |`)],
  size: () => ["| Token | px |", "| --- | --- |", ...Object.entries(tokens.size).map(([n, v]) => `| \`${n.startsWith("gutter-") || n.startsWith("target-") ? n : `--${n}`}\` | ${v} |`)],
  stroke: () => ["| Token | px |", "| --- | --- |", ...Object.entries(tokens.stroke).map(([n, v]) => `| \`--stroke-${n}\` | ${v} |`), ...Object.entries(tokens.radius).map(([n, v]) => `| \`--${n}\` | ${v} |`)],
  components: () => groups.flatMap((g) => {
    const list = components(root).filter((c) => c.group === g);
    if (list.length === 0) return [];
    return [`### ${g}`, "", "| Component | What it is for | Status | Used by |", "| --- | --- | --- | --- |",
      ...list.map((c) => `| [${c.title}](${c.id}.md) | ${c.summary} | ${c.status} | ${c.usedBy.join(", ")} |`), ""];
  }).slice(0, -1),
  agent: () => ["| Light | Face | Body and glow | Eyes |", "| --- | --- | --- | --- |",
    ...lights.map(([n, l]) => `| \`${n}\` | ${swatch(l.light)} | ${swatch(l.mid)} | ${swatch(l.deep)} |`)],
  motion: () => ["| Token | Value |", "| --- | --- |", `| \`--dur-micro\` | ${tokens.motion.micro} ms |`, `| \`--dur-short\` | ${tokens.motion.short} ms |`, `| \`--ease\` | \`${tokens.motion.ease}\` |`],
};
function luminance(h) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi + 0.05) / (lo + 0.05)).toFixed(2);
}
function fillDoc(text) {
  return text.replace(/<!-- tokens:(\w+) -->[\s\S]*?<!-- \/tokens:\1 -->/g, (_, name) => {
    if (!tables[name]) throw new Error(`no table named ${name}`);
    return `<!-- tokens:${name} -->\n${tables[name]().join("\n")}\n<!-- /tokens:${name} -->`;
  });
}

const json = (v) => `${JSON.stringify(v, null, 2)}\n`;
const files = new Map([
  ["dist/tokens.css", css()],
  ["dist/tokens.json", json(resolved())],
  ["dist/ios/Loom.xcassets/Contents.json", json({ info: { author: "xcode", version: 1 } })],
  ["dist/android/res/values/loom_colors.xml", androidXml("light")],
  ["dist/android/res/values-night/loom_colors.xml", androidXml("dark")],
]);
for (const dir of ["docs", "components"]) {
  for (const f of readdirSync(join(root, dir))) {
    if (!f.endsWith(".md")) continue;
    const text = readFileSync(join(root, dir, f), "utf8");
    if (text.includes("<!-- tokens:")) files.set(`${dir}/${f}`, fillDoc(text));
  }
}
for (const role of roles) files.set(`dist/ios/Loom.xcassets/${iosName(role)}.colorset/Contents.json`, json(colorset(role)));

if (import.meta.url === `file://${process.argv[1]}`) {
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
  // A colour set left behind by a removed role is stale too.
  const sets = join(root, "dist/ios/Loom.xcassets");
  if (existsSync(sets)) {
    for (const name of readdirSync(sets)) {
      if (name.endsWith(".colorset") && !files.has(`dist/ios/Loom.xcassets/${name}/Contents.json`)) stale.push(`dist/ios/Loom.xcassets/${name} (remove it)`);
    }
  }
  if (stale.length > 0) {
    console.error(`${check ? "Stale" : "Left over"} generated files. Run "npm run build" and commit:\n${stale.join("\n")}`);
    process.exit(1);
  }
  console.log(check ? "Generated files are up to date." : `Wrote ${files.size} files.`);
}
