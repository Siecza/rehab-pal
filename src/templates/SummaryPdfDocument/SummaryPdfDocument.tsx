import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

type SummaryPdfDocumentProps = {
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
};

const styles = StyleSheet.create({
  page: {
    paddingTop: 32,
    paddingBottom: 32,
    paddingHorizontal: 32,
    fontSize: 11,
    color: "#111827",
    backgroundColor: "#ffffff",
  },
  header: {
    marginBottom: 18,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#d1d5db",
  },
  title: {
    fontSize: 20,
    fontWeight: 700,
    marginBottom: 4,
  },
  dateLabel: {
    fontSize: 10,
    color: "#6b7280",
  },
  heroBlock: {
    marginBottom: 18,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#f3f8fe",
    borderWidth: 1,
    borderColor: "#dbeafe",
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 700,
    marginBottom: 8,
  },
  heroText: {
    fontSize: 11,
    lineHeight: 1.55,
  },
  metricsSection: {
    marginBottom: 18,
  },
  metricGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  metricCard: {
    width: "48%",
    marginBottom: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#f9fafb",
  },
  metricLabel: {
    fontSize: 10,
    color: "#6b7280",
    marginBottom: 6,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: 700,
  },
  detailsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  detailBlockHalf: {
    width: "48%",
    marginBottom: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#ffffff",
  },
  detailBlockFull: {
    width: "100%",
    marginBottom: 10,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#ffffff",
  },
  detailTitle: {
    fontSize: 12,
    fontWeight: 700,
    marginBottom: 6,
  },
  detailText: {
    fontSize: 11,
    lineHeight: 1.55,
  },
  footer: {
    marginTop: 18,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    fontSize: 9,
    color: "#6b7280",
  },
});

function formatMetric(value: number | null) {
  return value !== null ? `${value.toFixed(1)}/10` : "—";
}

function safeText(value: string | null | undefined, fallback: string) {
  return value?.trim() ? value : fallback;
}

export default function SummaryPdfDocument({
  title,
  dateLabel,
  overview,
  avgPain,
  avgFatigue,
  avgMobility,
  avgConfidence,
  mainIssues,
  functionalProgress,
  responseToActivity,
  exerciseAdherence,
  discussionPoints,
  generatedBy,
}: SummaryPdfDocumentProps) {
  return (
    <Document title={title}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.dateLabel}>{dateLabel}</Text>
        </View>

        <View style={styles.heroBlock}>
          <Text style={styles.sectionTitle}>Summary Overview</Text>
          <Text style={styles.heroText}>
            {safeText(overview, "No overview available.")}
          </Text>
        </View>

        <View style={styles.metricsSection}>
          <Text style={styles.sectionTitle}>Patient Metrics</Text>

          <View style={styles.metricGrid}>
            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Average Pain</Text>
              <Text style={styles.metricValue}>{formatMetric(avgPain)}</Text>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Average Fatigue</Text>
              <Text style={styles.metricValue}>{formatMetric(avgFatigue)}</Text>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Average Mobility</Text>
              <Text style={styles.metricValue}>
                {formatMetric(avgMobility)}
              </Text>
            </View>

            <View style={styles.metricCard}>
              <Text style={styles.metricLabel}>Average Confidence</Text>
              <Text style={styles.metricValue}>
                {formatMetric(avgConfidence)}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.detailsGrid}>
          <View style={styles.detailBlockHalf}>
            <Text style={styles.detailTitle}>Main Issues</Text>
            <Text style={styles.detailText}>
              {safeText(mainIssues, "No main issues recorded.")}
            </Text>
          </View>

          <View style={styles.detailBlockHalf}>
            <Text style={styles.detailTitle}>Functional Progress</Text>
            <Text style={styles.detailText}>
              {safeText(functionalProgress, "No functional progress recorded.")}
            </Text>
          </View>

          <View style={styles.detailBlockHalf}>
            <Text style={styles.detailTitle}>Response to Activity</Text>
            <Text style={styles.detailText}>
              {safeText(responseToActivity, "No activity response recorded.")}
            </Text>
          </View>

          <View style={styles.detailBlockHalf}>
            <Text style={styles.detailTitle}>Exercise Adherence</Text>
            <Text style={styles.detailText}>
              {safeText(exerciseAdherence, "No exercise adherence recorded.")}
            </Text>
          </View>

          <View style={styles.detailBlockFull}>
            <Text style={styles.detailTitle}>Discussion Points</Text>
            <Text style={styles.detailText}>
              {safeText(
                discussionPoints,
                "No discussion points were identified for this summary."
              )}
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          {generatedBy
            ? `Generated by ${generatedBy}`
            : "Generated by Rehab Pal"}
        </Text>
      </Page>
    </Document>
  );
}
