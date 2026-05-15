import type { Table, TableCell, TableRow } from "mdast";
import { textNode } from "@/lib/ast/utils";
import type { TextLine } from "./paragraphs";

export function isTableCandidate(line: TextLine) {
  return line.segments.length >= 3 && line.columnCount >= 3;
}

export function tableRowsToMarkdownTable(lines: TextLine[]): Table {
  const rows = withInferredHeader(
    normalizeRowWidths(
      lines
        .map((line) =>
          line.segments
            .map((segment) => segment.text.replace(/\s+/g, " ").trim())
            .filter(Boolean),
        )
        .filter((row) => row.length > 0),
    ),
  );

  const columnCount = Math.max(...rows.map((row) => row.length), 0);

  return {
    type: "table",
    align: Array.from({ length: columnCount }, () => null),
    children: rows.map(tableRow),
  };
}

function normalizeRowWidths(rows: string[][]) {
  const columnCount = Math.max(...rows.map((row) => row.length), 0);

  return rows.map((row) => [
    ...row,
    ...Array.from({ length: columnCount - row.length }, () => ""),
  ]);
}

function withInferredHeader(rows: string[][]) {
  if (rows.length < 2) {
    return rows;
  }

  const inferredHeader = rows[0].map((cell) =>
    cell.replace(/\s+\d+$/u, "").trim(),
  );
  const changedEveryCell = inferredHeader.every(
    (cell, index) => cell.length > 0 && cell !== rows[0][index],
  );
  const nextRowsUseSameLabels = rows.slice(1, Math.min(rows.length, 5)).every(
    (row) =>
      row.every((cell, index) =>
        cell.startsWith(`${inferredHeader[index]} `),
      ),
  );

  if (changedEveryCell && nextRowsUseSameLabels) {
    return [inferredHeader, ...rows];
  }

  return rows;
}

function tableRow(cells: string[]): TableRow {
  return {
    type: "tableRow",
    children: cells.map(tableCell),
  };
}

function tableCell(value: string): TableCell {
  return {
    type: "tableCell",
    children: [textNode(value)],
  };
}
