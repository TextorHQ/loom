import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { test } from "node:test";
import { components, groups, products, sections, statuses } from "../lib/components.mjs";
import { marks, read, svg } from "../lib/stitch.mjs";

const root = new URL("..", import.meta.url).pathname;
const tokens = JSON.parse(readFileSync(`${root}tokens/tokens.json`, "utf8"));
const themes = ["light", "dark"];
const hex = (role, theme) => tokens.palette[tokens.color[role][theme]].hex;

function luminance(h) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
const contrast = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const cssFiles = ["css/base.css", ...readdirSync(`${root}css/components`).map((f) => `css/components/${f}`)];
const allCss = cssFiles.map((f) => readFileSync(`${root}${f}`, "utf8")).join("\n");
const list = components(root);

test("every colour role names a palette step in both themes", () => {
  for (const [role, c] of Object.entries(tokens.color)) {
    for (const theme of themes) assert.ok(tokens.palette[c[theme]], `${role} (${theme}) names "${c[theme]}", which is not in the palette`);
    assert.ok(c.use, `${role} says what it is for`);
  }
});

for (const theme of themes) {
  test(`every listed pair meets its floor in ${theme}`, () => {
    for (const [fg, bg, floor] of tokens.contrast.pairs) {
      const ratio = contrast(hex(fg, theme), hex(bg, theme));
      assert.ok(ratio >= floor, `${fg} on ${bg} in ${theme} is ${ratio.toFixed(2)}:1, under ${floor}:1`);
    }
  });
}

test("the panel turns every role over and still meets the floors", () => {
  for (const theme of themes) {
    const panel = hex("panel", theme);
    assert.ok(contrast(hex("on-panel", theme), panel) >= 7, `on-panel in ${theme}`);
    assert.ok(contrast(hex("on-panel-muted", theme), panel) >= 4.5, `on-panel-muted in ${theme}`);
    // The main button on a panel is on-panel with panel text.
    assert.ok(contrast(panel, hex("on-panel", theme)) >= 4.5, `button on panel in ${theme}`);
  }
});

test("generated files match the tokens", () => {
  execFileSync("node", ["scripts/build.mjs", "--check"], { cwd: root, stdio: "pipe" });
});

test("the logo files match logo/mark.json and logo/wordmark.json", () => {
  execFileSync("node", ["scripts/logo.mjs", "--check"], { cwd: root, stdio: "pipe" });
});

test("every custom property a stylesheet reads is defined", () => {
  const defined = new Set([...readFileSync(`${root}dist/tokens.css`, "utf8").matchAll(/--([a-z0-9-]+):/g), ...allCss.matchAll(/--([a-z0-9-]+):/g)].map((m) => m[1]));
  for (const file of cssFiles) {
    for (const m of readFileSync(`${root}${file}`, "utf8").matchAll(/var\(--([a-z0-9-]+)/g)) {
      assert.ok(defined.has(m[1]), `${file} reads --${m[1]}, which nothing defines`);
    }
  }
});

test("every component page has the same parts in the same order", () => {
  assert.ok(list.length > 0);
  for (const c of list) {
    assert.ok(c.title && c.summary, `${c.file}: title and summary`);
    assert.ok(groups.includes(c.group), `${c.file}: group "${c.group}" is not one of ${groups.join(", ")}`);
    assert.ok(statuses.includes(c.status), `${c.file}: status "${c.status}" is not one of ${statuses.join(", ")}`);
    for (const p of c.usedBy) assert.ok(products.includes(p), `${c.file}: used-by names "${p}"`);
    assert.deepEqual(c.headings, sections, `${c.file}: sections must be exactly ${sections.join(", ")}`);
    assert.ok(c.example.trim(), `${c.file}: the Web part needs an html example for the catalog`);
  }
});

test("every component has a stylesheet, and loom.css imports it", () => {
  const index = readFileSync(`${root}css/loom.css`, "utf8");
  for (const c of list) {
    assert.ok(existsSync(`${root}css/components/${c.id}.css`), `css/components/${c.id}.css is missing`);
    assert.ok(index.includes(`./components/${c.id}.css`), `css/loom.css does not import ${c.id}.css`);
  }
});

test("every class an example uses is styled by Loom", () => {
  const styled = new Set([...allCss.matchAll(/\.([a-z][a-z0-9-]*)/g)].map((m) => m[1]));
  for (const c of list) {
    for (const m of c.example.matchAll(/class="([^"]+)"/g)) {
      for (const name of m[1].split(/\s+/)) assert.ok(styled.has(name), `${c.file}: class "${name}" has no style in css/`);
    }
  }
});

test("examples never set a colour or a size inline", () => {
  for (const c of list) assert.ok(!/style="/.test(c.example), `${c.file}: an example uses style=""; use a token or a class`);
});

test("the stitch spells what it is given", () => {
  for (const s of ["one thread at a time", "agents need memory", "nothing is hidden from you", "sos"]) {
    assert.equal(read(marks(s)), s.toUpperCase());
  }
  assert.throws(() => marks("hi!"), /can't spell/);
  assert.match(svg("hi", { label: "hi" }), /role="img" aria-label="hi"/);
  assert.match(svg("hi"), /aria-hidden="true"/);
});
