import type { TextLine } from "./paragraphs";

const monoPattern = /(mono|courier|consolas|menlo|code|typewriter)/i;

export function isCodeLine(line: TextLine) {
  if (monoPattern.test(line.fontName)) {
    return true;
  }

  return /^\s{2,}\S/.test(line.text) || /[{};]\s*$/.test(line.text);
}
