import { Box, Group, Stack, Text } from "@mantine/core";
import dayjs from "dayjs";
import type { ApiSummary } from "../../../shared/types/summary";
import SectionCard from "../../baseComponents/SectionCard/SectionCard";
import styles from "./DailySummariesListCard.module.scss";
import BaseButton from "../../baseComponents/BaseButton/BaseButton";

type DailySummariesListCardProps = {
  selectedDate: string | null;
  summaries: ApiSummary[];
  activeSummaryId?: string | null;
  onSelectSummary: (summary: ApiSummary) => void;
};

function getRangeLabel(summary: ApiSummary) {
  return `${summary.dateFrom} → ${summary.dateTo}`;
}

function getGeneratedLabel(summary: ApiSummary) {
  const createdAt = dayjs(summary.createdAt);
  const createdText = createdAt.isValid()
    ? createdAt.format("DD MMM YYYY, HH:mm")
    : summary.createdAt;

  const generatedBy =
    "generatedByUserName" in summary &&
    typeof summary.generatedByUserName === "string" &&
    summary.generatedByUserName.trim()
      ? summary.generatedByUserName
      : null;

  return generatedBy
    ? `Generated ${createdText} by ${generatedBy}`
    : `Generated ${createdText}`;
}

export default function DailySummariesListCard({
  selectedDate,
  summaries,
  activeSummaryId,
  onSelectSummary,
}: DailySummariesListCardProps) {
  return (
    <SectionCard title="Summaries for Selected Day" className={styles.card}>
      <Stack gap="md" className={styles.content}>
        <Text className={styles.selectedDate}>
          {selectedDate ?? "No date selected"}
        </Text>

        <Box className={styles.list}>
          {summaries.length > 0 ? (
            summaries.map((summary) => {
              const isActive = summary.id === activeSummaryId;

              return (
                <Box
                  key={summary.id}
                  className={[styles.item, isActive ? styles.itemActive : ""]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <Group
                    justify="space-between"
                    align="flex-start"
                    wrap="nowrap"
                  >
                    <Box>
                      <Text className={styles.rangeLabel}>
                        {getRangeLabel(summary)}
                      </Text>
                      <Text className={styles.meta}>
                        {getGeneratedLabel(summary)}
                      </Text>
                    </Box>

                    <BaseButton
                      radius="xl"
                      variant={isActive ? "filled" : "light"}
                      onClick={() => onSelectSummary(summary)}
                      disabled={isActive}
                    >
                      {isActive ? "Opened" : "Open"}
                    </BaseButton>
                  </Group>
                </Box>
              );
            })
          ) : (
            <Text className={styles.emptyText}>
              No summaries were created on this date.
            </Text>
          )}
        </Box>
      </Stack>
    </SectionCard>
  );
}
