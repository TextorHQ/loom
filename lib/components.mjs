// Reads the component catalog: one Markdown page per component in components/.
// Each page starts with front matter, then the same sections in the same order.
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

export const groups = ["Text", "Actions", "Forms", "Navigation", "Layout", "Content", "Feedback", "Brand"];
export const sections = ["Use it for", "Don't use it for", "Anatomy", "Rules", "Web", "iOS", "Android", "Accessibility"];
export const statuses = ["stable", "draft", "proposed"];
export const products = ["website", "mordant"];

function frontMatter(text, file) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(`${file}: no front matter`);
  const data = {};
  for (const line of m[1].split("\n")) {
    const at = line.indexOf(":");
    if (at <= 0) continue;
    const raw = line.slice(at + 1).trim();
    data[line.slice(0, at).trim()] = raw.startsWith('"') ? JSON.parse(raw) : raw;
  }
  return { data, body: text.slice(m[0].length) };
}

/** The first html block under "## Web": the live example on the docs site. */
export function exampleOf(body) {
  const web = body.split(/^## Web$/m)[1]?.split(/^## /m)[0] ?? "";
  return (web.match(/```html\n([\s\S]*?)```/)?.[1] ?? "").replace(/\n$/, "");
}

export function parse(text, file) {
  const { data, body } = frontMatter(text, file);
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((h) => h[1]);
  return {
    title: data.title,
    summary: data.summary,
    group: data.group,
    status: data.status,
    usedBy: (data["used-by"] ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    headings,
    example: exampleOf(body),
    body,
  };
}

export function components(root) {
  const dir = join(root, "components");
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md") && f !== "README.md")
    .map((f) => ({ id: f.slice(0, -3), file: `components/${f}`, ...parse(readFileSync(join(dir, f), "utf8"), f) }))
    .sort((a, b) => groups.indexOf(a.group) - groups.indexOf(b.group) || a.title.localeCompare(b.title));
}
