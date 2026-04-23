import type { ApiEntry } from "../../types/entry";

export type ParsedSummarySections = {
  overview: string | null;
  mainIssues: string | null;
  functionalProgress: string | null;
  responseToActivity: string | null;
  exerciseAdherence: string | null;
  discussionPoints: string | null;
};

const extractSection = (
  summaryText: string,
  label: string,
  nextLabel?: string
) => {
  const startIndex = summaryText.indexOf(`${label}:`);

  if (startIndex === -1) {
    return null;
  }

  const contentStart = startIndex + label.length + 1;
  const endIndex = nextLabel
    ? summaryText.indexOf(`${nextLabel}:`, contentStart)
    : summaryText.length;

  const value = summaryText
    .slice(contentStart, endIndex === -1 ? summaryText.length : endIndex)
    .trim();

  return value || null;
};

export const parseSummarySections = (
  summaryText: string
): ParsedSummarySections => {
  return {
    overview: extractSection(summaryText, "Overview", "Main Issues"),
    mainIssues: extractSection(
      summaryText,
      "Main Issues",
      "Functional Progress"
    ),
    functionalProgress: extractSection(
      summaryText,
      "Functional Progress",
      "Response to Activity"
    ),
    responseToActivity: extractSection(
      summaryText,
      "Response to Activity",
      "Exercise Adherence"
    ),
    exerciseAdherence: extractSection(
      summaryText,
      "Exercise Adherence",
      "Discussion Points"
    ),
    discussionPoints:
      extractSection(summaryText, "Discussion Points") ??
      extractSection(summaryText, "Suggested Physio Discussion"),
  };
};

export const getAverageSummaryMetric = (
  entries: ApiEntry[],
  key: "painLevel" | "fatigue" | "mobility" | "confidence"
) => {
  const validEntries = entries.filter((entry) => entry[key] !== null);

  if (!validEntries.length) {
    return null;
  }

  const total = validEntries.reduce(
    (sum, entry) => sum + Number(entry[key] ?? 0),
    0
  );

  return total / validEntries.length;
};
