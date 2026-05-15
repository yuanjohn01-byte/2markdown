import { toMarkdown } from "mdast-util-to-markdown";
import { gfmToMarkdown } from "mdast-util-gfm";
import type { DocAST } from "@/lib/ast/types";

export function renderMarkdown(doc: DocAST) {
  return toMarkdown(doc, {
    bullet: "-",
    emphasis: "_",
    extensions: [gfmToMarkdown({ tablePipeAlign: false })],
    fences: true,
    listItemIndent: "one",
    rule: "-",
  }).trim();
}

export function normalizeMarkdown(markdown: string) {
  return normalizeHtmlTables(markdown).trim();
}

function normalizeHtmlTables(markdown: string) {
  return markdown.replace(/<table[\s\S]*?<\/table>/giu, (tableHtml) => {
    const rows = [...tableHtml.matchAll(/<tr[\s\S]*?>([\s\S]*?)<\/tr>/giu)]
      .map((rowMatch) =>
        [...rowMatch[1].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/giu)]
          .map((cellMatch) => plainTextCell(cellMatch[1]))
          .filter((cell) => cell.length > 0),
      )
      .filter((row) => row.length > 0);

    if (rows.length < 2) {
      return tableHtml;
    }

    return rowsToMarkdownTable(rows);
  });
}

function rowsToMarkdownTable(rows: string[][]) {
  const columnCount = Math.max(...rows.map((row) => row.length), 0);
  const normalizedRows = rows.map((row) => [
    ...row,
    ...Array.from({ length: columnCount - row.length }, () => ""),
  ]);
  const header = normalizedRows[0];
  const separator = Array.from({ length: columnCount }, () => "---");
  const body = normalizedRows.slice(1);

  return [
    markdownTableRow(header),
    markdownTableRow(separator),
    ...body.map(markdownTableRow),
  ].join("\n");
}

function markdownTableRow(cells: string[]) {
  return `| ${cells.map(escapeMarkdownTableCell).join(" | ")} |`;
}

function plainTextCell(value: string) {
  return decodeHtmlEntities(value.replace(/<[^>]+>/gu, ""))
    .replace(/\s+/g, " ")
    .trim();
}

function decodeHtmlEntities(value: string) {
  return value
    .replace(/&nbsp;/giu, " ")
    .replace(/&amp;/giu, "&")
    .replace(/&lt;/giu, "<")
    .replace(/&gt;/giu, ">")
    .replace(/&quot;/giu, '"')
    .replace(/&#39;/giu, "'");
}

function escapeMarkdownTableCell(value: string) {
  return value.replaceAll("|", "\\|").replace(/\s+/g, " ").trim();
}

export async function convertPdfToMarkdown(input: ArrayBuffer | Uint8Array) {
  const { parsePdfToDocAST } = await import("@/lib/parsers/pdf");
  const doc = await parsePdfToDocAST(input);

  return renderMarkdown(doc);
}
