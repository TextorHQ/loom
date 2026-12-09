// @ts-check
import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// The docs link to each other as Markdown files, so they work on GitHub. On the site,
// a link to docs/x.md goes to /x/, components/x.md to /components/x/, anything else to GitHub.
function siteHref(from, href) {
  const m = href.match(/^([^:#?]+\.md)(#.*)?$/);
  if (!m) return href;
  const target = relative(repo, resolve(dirname(from), m[1])).replaceAll("\\", "/");
  const hash = m[2] ?? "";
  if (target === "components/README.md") return `/components/${hash}`;
  if (target === "README.md") return `/${hash}`;
  const doc = target.match(/^(docs|components)\/([a-z0-9-]+)\.md$/);
  if (doc) return `${doc[1] === "docs" ? "" : "/components"}/${doc[2]}/${hash}`;
  return `https://github.com/TextorHQ/loom/blob/main/${target}${hash}`;
}

/** @returns {import("unified").Transformer<any>} */
function rehypeLinks() {
  return (tree, file) => {
    const from = file.path ?? file.history?.[0];
    const walk = (node) => {
      if (node.tagName === "a" && typeof node.properties?.href === "string" && from) node.properties.href = siteHref(from, node.properties.href);
      node.children?.forEach(walk);
      // Code blocks scroll sideways inside a box a keyboard can reach.
      if (node.tagName === "pre") {
        const pre = { ...node };
        Object.assign(node, { tagName: "div", properties: { className: ["code-scroll"], tabIndex: 0 }, children: [pre] });
      }
      // Wide tables scroll on their own, so the page never scrolls sideways.
      if (node.tagName === "table") {
        const table = { ...node };
        Object.assign(node, { tagName: "div", properties: { className: ["table-scroll"] }, children: [table] });
      }
    };
    walk(tree);
    // A component page's title and summary come from its front matter on the site,
    // so the live example can sit between them and the rest of the page.
    if (from && /\/components\/(?!README)[a-z0-9-]+\.md$/.test(from)) {
      const h1 = tree.children.findIndex((n) => n.tagName === "h1");
      const p = tree.children.findIndex((n, i) => i > h1 && n.tagName === "p");
      if (h1 >= 0 && p > h1) tree.children.splice(h1, p - h1 + 1);
    }
  };
}

export default defineConfig({
  site: process.env.SITE ?? "https://loom.textorhq.com",
  trailingSlash: "always",
  build: { assets: "assets" },
  // Loom has no hues for code, so no syntax colours.
  markdown: { syntaxHighlight: false, processor: unified({ rehypePlugins: [rehypeLinks] }) },
  vite: { server: { fs: { allow: [repo] } } },
});
