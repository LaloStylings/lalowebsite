type RichTextNode = { type?: string; value?: string; children?: RichTextNode[] };

/**
 * Turns a metafield value into paragraphs of plain text.
 * Supports text fields (line breaks become paragraphs) and Shopify rich text (JSON).
 */
export function metafieldParagraphs(field: { value: string; type: string } | null): string[] {
  if (!field?.value) return [];
  if (field.type === "rich_text_field") {
    try {
      const root = JSON.parse(field.value) as RichTextNode;
      const text = (node: RichTextNode): string => node.value ?? (node.children ?? []).map(text).join("");
      const blocks = (node: RichTextNode): string[] =>
        node.type === "paragraph" || node.type === "heading" || node.type === "list-item"
          ? [text(node)]
          : (node.children ?? []).flatMap(blocks);
      return blocks(root).filter((p) => p.trim());
    } catch {
      return [field.value];
    }
  }
  return field.value.split(/\n+/).filter((p) => p.trim());
}
