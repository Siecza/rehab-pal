import dayjs from "dayjs";
import { Box, Group, Text } from "@mantine/core";
import { parseSummarySections } from "../../../shared/functions/SummaryFunctions/functions";
import type { ApiSummary } from "../../../shared/types/summary";
import SectionCard from "../../baseComponents/SectionCard/SectionCard";
import BaseButton from "../../baseComponents/BaseButton/BaseButton";
import styles from "./LatestSummaryCard.module.scss";

type LatestSummaryCardProps = {
  summary: ApiSummary | null;
  onViewSummary?: () => void;
};

export default function LatestSummaryCard({
  summary,
  onViewSummary,
}: LatestSummaryCardProps) {
  const parsedSummary = summary
    ? parseSummarySections(summary.summaryText)
    : null;

  return (
    <SectionCard title="Latest Summary" className={styles.card}>
      {summary ? (
        <Box className={styles.wrapper}>
          <Group
            justify="space-between"
            align="flex-start"
            className={styles.headerRow}
          >
            <Box>
              <Text className={styles.dateLabel}>
                {dayjs(summary.createdAt).format("D MMMM YYYY")}
              </Text>
              <Text className={styles.rangeLabel}>
                {dayjs(summary.dateFrom).format("D MMM")} →{" "}
                {dayjs(summary.dateTo).format("D MMM")}
              </Text>
            </Box>

            <BaseButton
              radius="xl"
              variant="light"
              className={styles.viewButton}
              onClick={onViewSummary}
            >
              View Summary
            </BaseButton>
          </Group>

          <Box className={styles.summaryCard}>
            <Text className={styles.sectionLabel}>Overview</Text>
            <Text className={styles.summaryText}>
              {parsedSummary?.overview ?? "No overview available."}
            </Text>
          </Box>

          <Box className={styles.issueCard}>
            <Text className={styles.sectionLabel}>Main Issue</Text>
            <Text className={styles.issueText}>
              {parsedSummary?.mainIssues ?? "No main issues recorded."}
            </Text>
          </Box>
        </Box>
      ) : (
        <Box className={styles.emptyState}>
          <Text className={styles.emptyTitle}>No summaries yet</Text>
          <Text className={styles.emptyText}>
            Generate a summary from your entries to see it here.
          </Text>
        </Box>
      )}
    </SectionCard>
  );
}
