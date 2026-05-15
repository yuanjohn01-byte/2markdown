import * as pdfjs from "pdfjs-dist/legacy/build/pdf.mjs";
import { createDocAST, type DocAST } from "@/lib/ast/types";
import {
  buildMarkdownBlocks,
  groupTextItemsIntoLines,
  type TextLine,
} from "@/lib/heuristics/paragraphs";

export type ExtractedTextItem = {
  str: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontName: string;
  fontSize: number;
};

export type ExtractedPdfPage = {
  pageNumber: number;
  width: number;
  height: number;
  items: ExtractedTextItem[];
  lines: TextLine[];
};

export type ExtractedPdf = {
  pageCount: number;
  pages: ExtractedPdfPage[];
};

function toUint8Array(input: ArrayBuffer | Uint8Array) {
  if (input instanceof Uint8Array) {
    return new Uint8Array(
      input.buffer.slice(input.byteOffset, input.byteOffset + input.byteLength),
    );
  }

  return new Uint8Array(input);
}

function configurePdfJs() {
  if (typeof window !== "undefined" && !pdfjs.GlobalWorkerOptions.workerSrc) {
    pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
  }
}

export async function extractPdf(input: ArrayBuffer | Uint8Array) {
  configurePdfJs();

  const documentTask = pdfjs.getDocument({
    data: toUint8Array(input),
    cMapPacked: true,
    cMapUrl: "/pdfjs/cmaps/",
    disableFontFace: true,
    standardFontDataUrl: "/pdfjs/standard_fonts/",
    useWorkerFetch: false,
  });
  const pdf = await documentTask.promise;
  const pages: ExtractedPdfPage[] = [];

  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber);
    const viewport = page.getViewport({ scale: 1 });
    const textContent = await page.getTextContent({
      includeMarkedContent: false,
      disableNormalization: false,
    });

    const styles = textContent.styles as Record<
      string,
      { fontFamily?: string; ascent?: number; descent?: number }
    >;

    const items = textContent.items
      .filter((item) => "str" in item)
      .map((item) => {
        const textItem = item as PdfTextItem;
        const transform = textItem.transform;
        const fontSize = Math.max(
          Math.abs(transform[0] ?? 0),
          Math.abs(transform[3] ?? 0),
          textItem.height || 0,
          1,
        );
        const style = styles[textItem.fontName] ?? {};

        return {
          str: textItem.str,
          x: transform[4] ?? 0,
          y: viewport.height - (transform[5] ?? 0),
          width: textItem.width ?? 0,
          height: textItem.height || fontSize,
          fontName: style.fontFamily || textItem.fontName || "",
          fontSize,
        };
      })
      .filter((item) => item.str.trim().length > 0);

    pages.push({
      pageNumber,
      width: viewport.width,
      height: viewport.height,
      items,
      lines: groupTextItemsIntoLines(items),
    });
  }

  await pdf.destroy();

  return {
    pageCount: pdf.numPages,
    pages,
  };
}

export async function parsePdfToDocAST(
  input: ArrayBuffer | Uint8Array,
): Promise<DocAST> {
  const extracted = await extractPdf(input);

  return extractedPdfToDocAST(extracted);
}

export function extractedPdfToDocAST(extracted: ExtractedPdf): DocAST {
  const children = extracted.pages.flatMap((page) =>
    buildMarkdownBlocks(page.lines),
  );
  return createDocAST(children);
}

type PdfTextItem = {
  str: string;
  transform: number[];
  width?: number;
  height?: number;
  fontName: string;
};
