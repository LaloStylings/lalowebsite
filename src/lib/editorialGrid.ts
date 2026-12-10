/*
 * Editorial collection grid: product cards with large editorial photos ("tiles") woven in.
 * Mobile has 2 columns, desktop (lg) 4; the grid uses grid-auto-flow: dense.
 *
 * - The first photo opens the grid; the next ones come every 6 products, alternating sides.
 * - On desktop an inline tile is 2×2, beside a 2×2 block of cards; on mobile it is a full row.
 * - A tile is only placed inline when enough cards follow to fill the space beside it.
 *   Photos left over (few products) go at the end: on desktop in pairs (2 columns each),
 *   an odd one full width (16:9); on mobile full width.
 * - Leftover photos never follow an incomplete row of cards: they go before that last row,
 *   so the only partly filled row is the very last one, as in any product grid.
 *
 * The DOM follows the mobile order; desktop reorders with the CSS `order` property.
 */

export type DesktopTile = "left" | "right" | "half" | "wide";

export type EditorialItem =
  | { type: "product"; index: number; desktopOrder: number }
  | { type: "image"; index: number; desktopOrder: number; desktop: DesktopTile };

type Entry = { type: "product" | "image"; index: number };

/** Products after which inline tile j may go (0, 6, 12…). */
const slot = (j: number) => j * 6;

/**
 * Builds one breakpoint's order: inline tiles while they fit, then the leftover photos placed
 * before the trailing incomplete row. `need(j)` is how many cards from the slot on tile j needs;
 * `block(j)` how many of them sit beside it (the cards after those flow in full rows).
 */
function sequence(products: number, images: number, cols: number, need: (j: number) => number, block: (j: number) => number) {
  let inline = 0;
  while (inline < images && products - slot(inline) >= need(inline)) inline += 1;
  // Cards after the last inline tile's block flow in full rows; the remainder is the last row.
  const blockEnd = inline === 0 ? 0 : slot(inline - 1) + block(inline - 1);
  const trailing = (products - blockEnd) % cols;
  const leftoversAt = products - trailing;

  const order: Entry[] = [];
  let next = 0;
  for (let p = 0; p <= products; p++) {
    while (next < inline && slot(next) === p) order.push({ type: "image", index: next++ });
    if (p === leftoversAt) for (let i = inline; i < images; i++) order.push({ type: "image", index: i });
    if (p < products) order.push({ type: "product", index: p });
  }
  return { order, inline };
}

export function editorialLayout(products: number, images: number): EditorialItem[] {
  // Mobile: a tile is a full row and the slots come after an even number of cards; one card after it is enough.
  const mobile = sequence(products, images, 2, () => 1, () => 0);
  // Desktop: a left tile (slots 0, 12…) needs 4 cards beside it; a right tile (6, 18…) needs 2 more.
  const desktopNeed = (j: number) => (j % 2 === 0 ? 4 : 2);
  const desktop = sequence(products, images, 4, desktopNeed, desktopNeed);

  const leftovers = images - desktop.inline;
  const desktopTile = (index: number): DesktopTile => {
    if (index < desktop.inline) return index % 2 === 0 ? "left" : "right";
    // Leftovers go in pairs; with an odd count, the last one is full width.
    return leftovers % 2 === 1 && index === images - 1 ? "wide" : "half";
  };
  const desktopOrder = new Map(desktop.order.map((entry, i) => [`${entry.type}-${entry.index}`, i]));

  return mobile.order.map((entry) => {
    const order = desktopOrder.get(`${entry.type}-${entry.index}`) ?? 0;
    return entry.type === "product"
      ? { type: "product", index: entry.index, desktopOrder: order }
      : { type: "image", index: entry.index, desktopOrder: order, desktop: desktopTile(entry.index) };
  });
}
