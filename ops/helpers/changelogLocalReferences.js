import { remark } from "remark";
import remarkGfm from "remark-gfm";
import { visit } from "unist-util-visit";

// Changelogs are published to npm and rendered on codsen.com, so a link has to
// resolve from both. An allowlist also rejects the local forms nobody has
// thought of yet: "file:", "vscode:", "C:\...", "./src/main.ts".
const PUBLISHED_URL = /^(?:https?:\/\/|mailto:|#|\/os\/)/i;

// A home directory discloses a username even outside a link, code included.
// The lookbehind skips web addresses such as "https://example.com/home/news/".
const HOME_DIRECTORY = /(?<![\w.-])[\\/](?:Users|home)[\\/][^\\/\s]+[\\/]/;

const HTML_URL_ATTRIBUTE =
  /\s(?:href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/gi;

const parser = remark().use(remarkGfm);

/**
 * Finds references which only resolve on the author's computer.
 *
 * @param {string} markdown changelog source
 * @returns {{ line: number, reference: string }[]} at most one per line
 */
function findLocalReferences(markdown) {
  const found = new Map();
  const report = (line, reference) => {
    if (!found.has(line)) {
      found.set(line, reference);
    }
  };

  visit(parser.parse(markdown), (node) => {
    if (typeof node.url === "string" && !PUBLISHED_URL.test(node.url)) {
      report(node.position.start.line, node.url);
    } else if (node.type === "html") {
      for (const match of node.value.matchAll(HTML_URL_ATTRIBUTE)) {
        const url = match[1] ?? match[2] ?? match[3];
        if (!PUBLISHED_URL.test(url)) {
          const linesBefore =
            node.value.slice(0, match.index).split("\n").length - 1;
          report(node.position.start.line + linesBefore, url);
        }
      }
    }
  });

  markdown.split(/\r?\n/).forEach((line, index) => {
    const match = HOME_DIRECTORY.exec(line);
    if (match) {
      report(index + 1, match[0]);
    }
  });

  return [...found]
    .map(([line, reference]) => ({ line, reference }))
    .sort((a, b) => a.line - b.line);
}

export { findLocalReferences };
