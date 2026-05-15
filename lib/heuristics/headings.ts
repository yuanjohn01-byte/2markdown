import type { TextLine } from "./paragraphs";

export function getHeadingDepth(line: TextLine, bodyFontSize: number) {
  if (line.text.length > 140) {
    return null;
  }

  if (line.fontSize >= bodyFontSize * 1.65) {
    return 1;
  }

  if (line.fontSize >= bodyFontSize * 1.35) {
    return 2;
  }

  if (line.fontSize >= bodyFontSize * 1.18) {
    return 3;
  }

  return null;
}
