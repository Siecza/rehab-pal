import { Box, Grid, Group, Loader, Text } from "@mantine/core";
import {
  IconActivityHeartbeat,
  IconAlertCircle,
  IconChartDots3,
  IconMessageCircle2,
  IconWalk,
} from "@tabler/icons-react";
import SectionCard from "../../baseComponents/SectionCard/SectionCard";
import BaseButton from "../../baseComponents/BaseButton/BaseButton";
import styles from "./SummaryOutputCard.module.scss";

type SummaryOutputCardProps = {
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
  isGenerating?: boolean;
  isExportingPdf?: boolean;
  onExportPdf?: () => void;
};

type MetricCardProps = {
  label: string;
  value: string;
};

function MetricCard({ label, value }: MetricCardProps) {
  return (
    <Box className={styles.metricCard}>
      <Text className={styles.metricLabel}>{label}</Text>
      <Text className={styles.metricValue}>{value}</Text>
    </Box>
  );
}

type DetailBlockProps = {
  icon: React.ReactNode;
  title: string;
  text: string;
};

function DetailBlock({ icon, title, text }: DetailBlockProps) {
  return (
    <Box className={styles.detailBlock}>
      <Group gap="sm" className={styles.detailHeader}>
        <Box className={styles.iconWrap}>{icon}</Box>
        <Text className={styles.detailTitle}>{title}</Text>
      </Group>

      <Text className={styles.detailText}>{text}</Text>
    </Box>
  );
}

export default function SummaryOutputCard({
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
  isGenerating = false,
  isExportingPdf = false,
  onExportPdf,
}: SummaryOutputCardProps) {
  const hasSummary = Boolean(overview);

  return (
    <SectionCard title={title} className={styles.card}>
      <Box
        className={[
          styles.content,
          hasSummary ? styles.contentExpanded : styles.contentEmpty,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {isGenerating ? (
          <Box className={styles.loadingState}>
            <Loader size="md" />
            <Text className={styles.loadingTitle}>Generating summary...</Text>
            <Text className={styles.loadingText}>
              The AI is reviewing the selected entries and preparing the
              summary.
            </Text>
          </Box>
        ) : hasSummary ? (
          <Box className={styles.loadedState}>
            <Box className={styles.summaryHeader}>
              <Text className={styles.dateLabel}>{dateLabel}</Text>

              {onExportPdf && (
                <BaseButton
                  onClick={onExportPdf}
                  loading={isExportingPdf}
                  radius="xl"
                  size="sm"
                >
                  Export PDF
                </BaseButton>
              )}
            </Box>
            <Box className={styles.heroBlock}>
              <Text className={styles.heroTitle}>Summary Overview</Text>
              <Text className={styles.heroText}>{overview}</Text>
            </Box>

            <Box className={styles.metricsSection}>
              <Group gap="sm" className={styles.sectionHeading}>
                <Box className={styles.iconWrap}>
                  <IconChartDots3 size={18} />
                </Box>
                <Text className={styles.sectionLabel}>Patient Metrics</Text>
              </Group>

              <Grid gutter="md">
                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <MetricCard
                    label="Average Pain"
                    value={avgPain !== null ? `${avgPain.toFixed(1)}/10` : "—"}
                  />
                </Grid.Col>

                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <MetricCard
                    label="Average Fatigue"
                    value={
                      avgFatigue !== null ? `${avgFatigue.toFixed(1)}/10` : "—"
                    }
                  />
                </Grid.Col>

                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <MetricCard
                    label="Average Mobility"
                    value={
                      avgMobility !== null
                        ? `${avgMobility.toFixed(1)}/10`
                        : "—"
                    }
                  />
                </Grid.Col>

                <Grid.Col span={{ base: 12, sm: 6, lg: 3 }}>
                  <MetricCard
                    label="Average Confidence"
                    value={
                      avgConfidence !== null
                        ? `${avgConfidence.toFixed(1)}/10`
                        : "—"
                    }
                  />
                </Grid.Col>
              </Grid>
            </Box>

            <Grid gutter="md">
              <Grid.Col span={{ base: 12, md: 6 }}>
                <DetailBlock
                  icon={<IconAlertCircle size={18} />}
                  title="Main Issues"
                  text={mainIssues ?? "No main issues recorded."}
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 6 }}>
                <DetailBlock
                  icon={<IconWalk size={18} />}
                  title="Functional Progress"
                  text={
                    functionalProgress ?? "No functional progress recorded."
                  }
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 6 }}>
                <DetailBlock
                  icon={<IconActivityHeartbeat size={18} />}
                  title="Response to Activity"
                  text={responseToActivity ?? "No activity response recorded."}
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 6 }}>
                <DetailBlock
                  icon={<IconMessageCircle2 size={18} />}
                  title="Exercise Adherence"
                  text={exerciseAdherence ?? "No exercise adherence recorded."}
                />
              </Grid.Col>

              <Grid.Col span={{ base: 12, md: 12 }}>
                <DetailBlock
                  icon={<IconMessageCircle2 size={18} />}
                  title="Discussion Points"
                  text={
                    discussionPoints ??
                    "No discussion points were identified for this summary."
                  }
                />
              </Grid.Col>
            </Grid>
          </Box>
        ) : (
          <Box className={styles.emptyState}>
            <Text className={styles.emptyTitle}>No summary selected</Text>
            <Text className={styles.emptyText}>
              Generate a new summary above, or select a summary from the chosen
              day below.
            </Text>
          </Box>
        )}
      </Box>
    </SectionCard>
  );
}
