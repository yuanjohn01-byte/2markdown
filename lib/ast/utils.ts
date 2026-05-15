import type { BlockContent, Html, Paragraph, Text } from "mdast";

export function textNode(value: string): Text {
  return {
    type: "text",
    value,
  };
}

export function paragraph(value: string): Paragraph {
  return {
    type: "paragraph",
    children: [textNode(value)],
  };
}

export function html(value: string): Html {
  return {
    type: "html",
    value,
  };
}

export function compactBlocks(blocks: Array<BlockContent | null>) {
  return blocks.filter((block): block is BlockContent => Boolean(block));
}
