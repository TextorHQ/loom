// The running stitch: a sentence written in Morse code as short and long stitches.
// A dot is a short stitch, a dash a long one. Same rule as the brand's source/morse.cjs.

export const morse = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---", K: "-.-", L: ".-..", M: "--",
  N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--..",
  0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-", 5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----.",
  ".": ".-.-.-", ",": "--..--", "-": "-....-", "'": ".----.",
};

/** Stitches along one line, in units: each is { at, len, kind }. Gaps: 1 inside a letter, 3 between letters, 7 between words. */
export function marks(text, unit = 6) {
  const out = [];
  let at = 0;
  for (const word of text.toUpperCase().split(/\s+/).filter(Boolean)) {
    for (const ch of word) {
      const code = morse[ch];
      if (!code) throw new Error(`The stitch can't spell "${ch}". Use letters, digits and . , - '`);
      for (const s of code) {
        const len = (s === "." ? 1.6 : 4) * unit;
        out.push({ at, len, kind: s === "." ? "dot" : "dash" });
        at += len + unit;
      }
      at += 2 * unit;
    }
    at += 4 * unit;
  }
  return out;
}

/** Reads a list of marks back into text. Used by the tests, and handy for checking a drawing. */
export function read(list, unit = 6) {
  const back = Object.fromEntries(Object.entries(morse).map(([k, v]) => [v, k]));
  let text = "";
  let code = "";
  list.forEach((m, i) => {
    code += m.kind === "dot" ? "." : "-";
    const next = list[i + 1];
    const gap = next ? next.at - (m.at + m.len) : Infinity;
    if (gap > unit * 1.5) { text += back[code] ?? "?"; code = ""; }
    if (gap > unit * 5) text += next ? " " : "";
  });
  return text;
}

/**
 * An SVG string. The stitch takes `currentColor`.
 * Pass `label` when the page does not say the sentence nearby; otherwise the SVG is hidden from screen readers.
 */
export function svg(text, { unit = 6, vertical = false, label, className = "stitch" } = {}) {
  const list = marks(text, unit);
  const thick = unit * 1.6;
  const length = Math.max(...list.map((m) => m.at + m.len));
  const [w, h] = vertical ? [thick, length] : [length, thick];
  const a11y = label ? `role="img" aria-label="${label.replaceAll('"', "&quot;")}"` : `aria-hidden="true"`;
  const rects = list
    .map((m) => (vertical
      ? `<rect x="0" y="${m.at}" width="${thick}" height="${m.len}" rx="${thick / 2}"/>`
      : `<rect x="${m.at}" y="0" width="${m.len}" height="${thick}" rx="${thick / 2}"/>`))
    .join("");
  return `<svg class="${className}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" fill="currentColor" ${a11y}>${rects}</svg>`;
}
