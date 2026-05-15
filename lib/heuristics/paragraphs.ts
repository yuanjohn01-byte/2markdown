import type { BlockContent, Code, Heading, List } from "mdast";
import { html, paragraph, textNode } from "@/lib/ast/utils";
import { getHeadingDepth } from "./headings";
import { isCodeLine } from "./code";
import { parseListLine } from "./lists";
import { isTableCandidate, tableRowsToMarkdownTable } from "./tables";

type RawTextItem = {
  str: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontName: string;
  fontSize: number;
};

export type TextSegment = {
  text: string;
  x: number;
  width: number;
};

export type TextLine = {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontName: string;
  fontSize: number;
  gapBefore: number;
  columnCount: number;
  tableCandidate: boolean;
  segments: TextSegment[];
};

export function groupTextItemsIntoLines(items: RawTextItem[]): TextLine[] {
  const sorted = [...items].sort((a, b) => a.y - b.y || a.x - b.x);
  const lines: RawTextItem[][] = [];

  for (const item of sorted) {
    const current = lines.at(-1);
    const averageHeight = current
      ? current.reduce((sum, part) => sum + part.height, 0) / current.length
      : item.height;
    const sameLineThreshold = Math.max(2.5, averageHeight * 0.45);

    if (
      current &&
      Math.abs(current.reduce((sum, part) => sum + part.y, 0) / current.length - item.y) <=
        sameLineThreshold
    ) {
      current.push(item);
    } else {
      lines.push([item]);
    }
  }

  return lines.map((lineItems, index) => {
    const parts = [...lineItems].sort((a, b) => a.x - b.x);
    const text = joinLineText(parts);
    const y = average(parts.map((part) => part.y));
    const fontSize = median(parts.map((part) => part.fontSize));
    const x = Math.min(...parts.map((part) => part.x));
    const right = Math.max(...parts.map((part) => part.x + part.width));
    const previous = index > 0 ? lines[index - 1] : null;
    const previousY = previous
      ? average(previous.map((part) => part.y))
      : y;
    const segments = parts.map((part) => ({
      text: part.str,
      x: part.x,
      width: part.width,
    }));
    const columnCount = estimateColumns(segments, fontSize);

    return {
      text,
      x,
      y,
      width: right - x,
      height: median(parts.map((part) => part.height)),
      fontName: mostCommon(parts.map((part) => part.fontName)),
      fontSize,
      gapBefore: index === 0 ? 0 : Math.max(0, y - previousY),
      columnCount,
      tableCandidate: segments.length >= 3 && columnCount >= 3,
      segments,
    };
  });
}

export function buildMarkdownBlocks(lines: TextLine[]) {
  const bodyFontSize = median(lines.map((line) => line.fontSize)) || 12;
  const blocks: BlockContent[] = [];
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];
    const listLine = parseListLine(line.text);
    const headingDepth = getHeadingDepth(line, bodyFontSize);

    if (line.tableCandidate) {
      const tableLines = takeWhile(lines, index, (candidate) =>
        isTableCandidate(candidate),
      );

      if (tableLines.length >= 2) {
        blocks.push(tableRowsToMarkdownTable(tableLines));
        index += tableLines.length;
        continue;
      }
    }

    if (headingDepth) {
      blocks.push({
        type: "heading",
        depth: headingDepth as Heading["depth"],
        children: [textNode(line.text)],
      });
      index += 1;
      continue;
    }

    if (listLine) {
      const { list, nextIndex } = takeList(lines, index, bodyFontSize);
      blocks.push(list);
      index = nextIndex;
      continue;
    }

    if (isCodeLine(line)) {
      const codeLines = takeWhile(lines, index, (candidate) =>
        isCodeLine(candidate),
      );
      const codeBlock: Code = {
        type: "code",
        value: codeLines.map((candidate) => candidate.text).join("\n"),
      };
      blocks.push(codeBlock);
      index += codeLines.length;
      continue;
    }

    const paragraphLines = takeParagraphLines(lines, index, bodyFontSize);
    blocks.push(paragraph(joinFlowText(paragraphLines.map((part) => part.text))));
    index += paragraphLines.length;
  }

  if (blocks.length === 0) {
    return [html("<!-- empty-pdf-text-layer -->")];
  }

  return blocks;
}

function takeList(
  lines: TextLine[],
  start: number,
  bodyFontSize: number,
) {
  const first = parseListLine(lines[start].text);
  const ordered = first?.ordered ?? false;
  const list: List = {
    type: "list",
    ordered,
    spread: false,
    children: [],
  };
  let index = start;

  while (index < lines.length) {
    const parsed = parseListLine(lines[index].text);

    if (!parsed || parsed.ordered !== ordered) {
      break;
    }

    const itemLines = [parsed.value];
    index += 1;

    while (index < lines.length) {
      const candidate = lines[index];

      if (
        parseListLine(candidate.text) ||
        candidate.gapBefore > bodyFontSize * 1.45 ||
        getHeadingDepth(candidate, bodyFontSize) ||
        isCodeLine(candidate) ||
        candidate.tableCandidate
      ) {
        break;
      }

      itemLines.push(candidate.text);
      index += 1;
    }

    list.children.push({
      type: "listItem",
      spread: false,
      children: [paragraph(joinFlowText(itemLines))],
    });
  }

  return {
    list,
    nextIndex: index,
  };
}

function joinFlowText(lines: string[]) {
  return lines
    .join(" ")
    .replace(/([A-Za-z])-\s+([A-Za-z])/gu, "$1$2")
    .replace(/\s+([,.;:!?%])/gu, "$1")
    .replace(/\(\s+/gu, "(")
    .replace(/\s+\)/gu, ")")
    .replace(/\s+/g, " ")
    .trim();
}

function takeParagraphLines(
  lines: TextLine[],
  start: number,
  bodyFontSize: number,
) {
  const result: TextLine[] = [];

  for (let index = start; index < lines.length; index += 1) {
    const line = lines[index];

    if (
      index !== start &&
      (line.gapBefore > bodyFontSize * 1.65 ||
        getHeadingDepth(line, bodyFontSize) ||
        parseListLine(line.text) ||
        isCodeLine(line) ||
        line.tableCandidate)
    ) {
      break;
    }

    result.push(line);
  }

  return result;
}

function takeWhile(
  lines: TextLine[],
  start: number,
  predicate: (line: TextLine) => boolean,
) {
  const result: TextLine[] = [];

  for (let index = start; index < lines.length; index += 1) {
    if (!predicate(lines[index])) {
      break;
    }

    result.push(lines[index]);
  }

  return result;
}

function joinLineText(parts: RawTextItem[]) {
  return parts
    .reduce<string[]>((acc, item, index) => {
      const previous = parts[index - 1];
      const gap = previous ? item.x - (previous.x + previous.width) : 0;
      const prefix = previous && gap > item.fontSize * 0.35 ? " " : "";
      acc.push(`${prefix}${item.str}`);
      return acc;
    }, [])
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

function estimateColumns(segments: TextSegment[], fontSize: number) {
  if (segments.length <= 1) {
    return 1;
  }

  let columns = 1;

  for (let index = 1; index < segments.length; index += 1) {
    const previous = segments[index - 1];
    const current = segments[index];
    const gap = current.x - (previous.x + previous.width);

    if (gap > Math.max(18, fontSize * 1.8)) {
      columns += 1;
    }
  }

  return columns;
}

function median(values: number[]) {
  const sorted = values.filter(Number.isFinite).sort((a, b) => a - b);

  if (sorted.length === 0) {
    return 0;
  }

  return sorted[Math.floor(sorted.length / 2)];
}

function average(values: number[]) {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function mostCommon(values: string[]) {
  const counts = new Map<string, number>();

  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }

  return [...counts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? "";
}
