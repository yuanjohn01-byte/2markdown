export type ParsedListLine = {
  ordered: boolean;
  value: string;
};

const unorderedListPattern = /^[-*•●]\s+(.+)$/u;
const orderedListPattern = /^\d+[.)]\s+(.+)$/u;

export function parseListLine(text: string): ParsedListLine | null {
  const ordered = text.match(orderedListPattern);

  if (ordered) {
    return {
      ordered: true,
      value: ordered[1].trim(),
    };
  }

  const unordered = text.match(unorderedListPattern);

  if (unordered) {
    return {
      ordered: false,
      value: unordered[1].trim(),
    };
  }

  return null;
}
