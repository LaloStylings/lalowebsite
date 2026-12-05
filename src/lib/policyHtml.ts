/**
 * Turns the HTML of a Shopify policy into a small, safe tree (no dependencies). Only an allowlist
 * survives: paragraphs, headings, lists, line breaks, bold, italics, links and rules. Every
 * attribute is dropped (inline styles, classes, data-*) except a link's href, and only for
 * http(s), mailto, tel, site paths and anchors. Scripts, styles, iframes and comments are removed
 * with their content. Any other tag (div, span, font, table...) is unwrapped and keeps its text.
 * The tree is rendered as React elements (see PolicyBody), never injected as raw HTML.
 */

export type PolicyNode =
  | { type: "text"; text: string }
  | { type: "p" | "h3" | "h4" | "ul" | "ol" | "li" | "strong" | "em" | "br" | "hr"; children: PolicyNode[] }
  | { type: "a"; href: string | null; children: PolicyNode[] };

type Element = Exclude<PolicyNode, { type: "text" }>;
type ElementType = Element["type"];

/** Source tag -> element kept. Headings drop a level: the policy title is the h2 of the tab. */
const TAGS: Record<string, ElementType> = {
  p: "p",
  div: "p",
  h1: "h3",
  h2: "h3",
  h3: "h4",
  h4: "h4",
  h5: "h4",
  h6: "h4",
  ul: "ul",
  ol: "ol",
  li: "li",
  strong: "strong",
  b: "strong",
  em: "em",
  i: "em",
  a: "a",
  br: "br",
  hr: "hr",
};

const VOID: ElementType[] = ["br", "hr"];
const BLOCKS: ElementType[] = ["p", "h3", "h4", "ul", "ol", "hr"];
/** Elements that may hold blocks; a block opened anywhere else first closes what is open. */
const BLOCK_PARENTS = new Set<ElementType | "root">(["root", "li"]);

const ENTITIES: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: "\u00a0",
  rsquo: "\u2019",
  lsquo: "\u2018",
  rdquo: "\u201d",
  ldquo: "\u201c",
  ndash: "\u2013",
  mdash: "\u2014",
  hellip: "\u2026",
  copy: "\u00a9",
  reg: "\u00ae",
  trade: "\u2122",
};

function decode(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code: string) => {
    if (code[0] === "#") {
      const n = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "";
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

function safeHref(attributes: string): string | null {
  const match = attributes.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
  const href = decode(match?.[1] ?? match?.[2] ?? match?.[3] ?? "").trim();
  return /^(https?:|mailto:|tel:|\/(?!\/)|#)/i.test(href) ? href : null;
}

export function parsePolicyHtml(html: string): PolicyNode[] {
  const clean = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|iframe|object|embed|svg|math|template|noscript|head|title)\b[\s\S]*?<\/\1\s*>/gi, "")
    .replace(/<(script|style|iframe|object|embed|svg|math|template|noscript)\b[^>]*\/?>/gi, "");

  const root: { type: "root"; children: PolicyNode[] } = { type: "root", children: [] };
  const stack: (Element | typeof root)[] = [root];
  const top = () => stack[stack.length - 1];
  const closeUntil = (accept: (node: Element | typeof root) => boolean) => {
    while (stack.length > 1 && !accept(top())) stack.pop();
  };

  const tokens = /<\/?([a-zA-Z][a-zA-Z0-9]*)\b([^>]*)>|([^<]+)|</g;
  for (const [token, name, attributes, text] of clean.matchAll(tokens)) {
    if (text !== undefined || token === "<") {
      const value = decode(text ?? "<");
      if (value) top().children.push({ type: "text", text: value });
      continue;
    }
    const type = TAGS[name.toLowerCase()];
    if (!type) continue; // unknown tag: unwrapped, its text stays
    const closing = token.startsWith("</");

    if (closing) {
      const index = stack.findLastIndex((node) => node.type === type);
      if (index > 0) stack.length = index;
      continue;
    }

    if (BLOCKS.includes(type)) closeUntil((node) => BLOCK_PARENTS.has(node.type));
    if (type === "li") {
      const list = stack.findLastIndex((node) => node.type === "ul" || node.type === "ol");
      if (list > 0) stack.length = list + 1;
      else closeUntil((node) => BLOCK_PARENTS.has(node.type));
    }

    const element: Element = type === "a" ? { type, href: safeHref(attributes), children: [] } : { type, children: [] };
    top().children.push(element);
    if (!VOID.includes(type)) stack.push(element);
  }

  return prune(root.children);
}

/** Drops empty paragraphs, headings, links and list items (Shopify editors leave many). */
function prune(nodes: PolicyNode[]): PolicyNode[] {
  return nodes.flatMap((node) => {
    if (node.type === "text" || node.type === "br" || node.type === "hr") return [node];
    let children = prune(node.children);
    // Lists hold only items: the spaces between <li> tags go.
    if (node.type === "ul" || node.type === "ol") children = children.filter((child) => child.type === "li");
    const hasText = children.some((child) => child.type !== "br" && (child.type !== "text" || child.text.trim()));
    if (!hasText) return [];
    return [{ ...node, children } as PolicyNode];
  });
}
