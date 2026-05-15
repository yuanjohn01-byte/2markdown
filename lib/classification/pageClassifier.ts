import type { ExtractedPdf, ExtractedPdfPage } from "@/lib/parsers/pdf";

export type PageTier = "tier1" | "tier2";

export type PageClassification = {
  pageNumber: number;
  tier: PageTier;
  hasTextLayer: boolean;
  textDensity: number;
  complexityScore: number;
  reasons: string[];
};

export function classifyPage(page: ExtractedPdfPage): PageClassification {
  const characters = page.items.reduce(
    (total, item) => total + item.str.trim().length,
    0,
  );
  const pageArea = Math.max(page.width * page.height, 1);
  const textDensity = characters / pageArea;
  const hasTextLayer = characters > 20;
  const fontCount = new Set(
    page.items.map((item) => `${item.fontName}:${Math.round(item.fontSize)}`),
  ).size;
  const tableLikeLines = page.lines.filter((line) => line.tableCandidate).length;
  const wideSpreadLines = page.lines.filter((line) => line.columnCount > 1).length;
  const complexityScore =
    fontCount * 0.25 + tableLikeLines * 0.8 + wideSpreadLines * 0.4;
  const reasons: string[] = [];

  if (!hasTextLayer) {
    reasons.push("no-text-layer");
  }

  if (textDensity < 0.00008) {
    reasons.push("low-text-density");
  }

  if (complexityScore >= 8) {
    reasons.push("complex-layout");
  }

  return {
    pageNumber: page.pageNumber,
    tier: reasons.length > 0 ? "tier2" : "tier1",
    hasTextLayer,
    textDensity,
    complexityScore,
    reasons,
  };
}

export function classifyPdf(pdf: ExtractedPdf) {
  return pdf.pages.map(classifyPage);
}
