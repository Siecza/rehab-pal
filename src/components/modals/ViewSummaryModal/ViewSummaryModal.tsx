import { Box, Grid, Group, Text } from "@mantine/core";
import {
  IconActivityHeartbeat,
  IconAlertCircle,
  IconChartDots3,
  IconMessageCircle2,
  IconWalk,
} from "@tabler/icons-react";
import {
  getAverageSummaryMetric,
  parseSummarySections,
} from "../../../shared/functions/SummaryFunctions/functions";
import type { ApiSummary } from "../../../shared/types/summary";
import type { ApiEntry } from "../../../shared/types/entry";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./ViewSummaryModal.module.scss";

type ViewSummaryModalProps = {
  opened: boolean;
  onClose: () => void;
  summary: ApiSummary | null;
  entries: ApiEntry[];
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

export default function ViewSummaryModal({
  opened,
  onClose,
  summary,
  entries,
}: ViewSummaryModalProps) {
  if (!summary) {
    return (
      <BaseModal
        opened={opened}
        onClose={onClose}
        title="View Summary"
        size="72rem"
        footerMode="close-only"
      >
        <Box className={styles.scrollArea}>
          <Box className={styles.wrapper}>
            <Box className={styles.emptyState}>
              <Text className={styles.emptyTitle}>No summary selected</Text>
              <Text className={styles.emptyText}>
                Open a summary from the dashboard to view it here.
              </Text>
            </Box>
          </Box>
        </Box>
      </BaseModal>
    );
  }

  const {
    overview,
    mainIssues,
    functionalProgress,
    responseToActivity,
    exerciseAdherence,
    discussionPoints,
  } = parseSummarySections(summary.summaryText);

  const avgPain = getAverageSummaryMetric(entries, "painLevel");
  const avgFatigue = getAverageSummaryMetric(entries, "fatigue");
  const avgMobility = getAverageSummaryMetric(entries, "mobility");
  const avgConfidence = getAverageSummaryMetric(entries, "confidence");

  return (
    <BaseModal
      opened={opened}
      onClose={onClose}
      title="View Summary"
      size="72rem"
      footerMode="close-only"
    >
      <Box className={styles.scrollArea}>
        <Box className={styles.wrapper}>
          <Text className={styles.dateLabel}>
            {summary.dateFrom} → {summary.dateTo}
          </Text>

          <Box className={styles.heroBlock}>
            <Text className={styles.heroTitle}>Summary Overview</Text>
            <Text className={styles.heroText}>
              {overview || "No overview available."}
            </Text>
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
                    avgMobility !== null ? `${avgMobility.toFixed(1)}/10` : "—"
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
                text={mainIssues || "No main issues recorded."}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <DetailBlock
                icon={<IconWalk size={18} />}
                title="Functional Progress"
                text={functionalProgress || "No functional progress recorded."}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <DetailBlock
                icon={<IconActivityHeartbeat size={18} />}
                title="Response to Activity"
                text={responseToActivity || "No activity response recorded."}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 6 }}>
              <DetailBlock
                icon={<IconMessageCircle2 size={18} />}
                title="Exercise Adherence"
                text={exerciseAdherence || "No exercise adherence recorded."}
              />
            </Grid.Col>

            <Grid.Col span={{ base: 12 }}>
              <DetailBlock
                icon={<IconMessageCircle2 size={18} />}
                title="Discussion Points"
                text={
                  discussionPoints ||
                  "No discussion points were identified for this summary."
                }
              />
            </Grid.Col>
          </Grid>
        </Box>
      </Box>
    </BaseModal>
  );
}
