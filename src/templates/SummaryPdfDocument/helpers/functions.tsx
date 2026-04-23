import { pdf } from "@react-pdf/renderer";
import SummaryPdfDocument from "../SummaryPdfDocument";

type GenerateSummaryPdfParams = {
  title: string;
  dateLabel: string;
  overview: string | null;
  avgPain: number | null;
  avgFatigue: number | null;
  avgMobility: number | null;
  avgConfidence: number | null;
  mainIssues: string | null;
  functionalProgress: string | null;
  responseToActivity: string | null;
  exerciseAdherence: string | null;
  discussionPoints: string | null;
  generatedBy?: string;
  fileName?: string;
};

const sanitizeFileName = (value: string) =>
  value.replace(/[<>:"/\\|?*]/g, "").trim();

export async function downloadSummaryPdf({
  fileName,
  ...documentProps
}: GenerateSummaryPdfParams) {
  const pdfDocument = <SummaryPdfDocument {...documentProps} />;
  const blob = await pdf(pdfDocument).toBlob();

  const safeFileName =
    sanitizeFileName(fileName || `${documentProps.title}.pdf`) || "summary.pdf";

  const url = URL.createObjectURL(blob);

  try {
    const link = window.document.createElement("a");
    link.href = url;
    link.download = safeFileName;
    window.document.body.appendChild(link);
    link.click();
    window.document.body.removeChild(link);
  } finally {
    URL.revokeObjectURL(url);
  }
}
