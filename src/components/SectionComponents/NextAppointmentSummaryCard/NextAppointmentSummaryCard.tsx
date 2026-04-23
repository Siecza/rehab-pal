import { Badge, Box, Group, Text } from "@mantine/core";
import { IconCalendarEvent, IconClock } from "@tabler/icons-react";
import BaseButton from "../../baseComponents/BaseButton/BaseButton";
import styles from "./NextAppointmentSummaryCard.module.scss";
import type { AppointmentStatus } from "../../../shared/types/appointment";

type NextAppointmentSummaryCardProps = {
  date: string;
  time: string;
  withName?: string;
  status: AppointmentStatus;
  onViewDetails?: () => void;
};

function getStatusColor(status: AppointmentStatus) {
  if (status === "completed") return "green";
  if (status === "rescheduled") return "blue";
  if (status === "cancelled") return "red";
  return "yellow";
}

function getStatusLabel(status: AppointmentStatus) {
  return status.charAt(0).toUpperCase() + status.slice(1);
}

export default function NextAppointmentSummaryCard({
  date,
  time,
  withName,
  status,
  onViewDetails,
}: NextAppointmentSummaryCardProps) {
  return (
    <Box className={styles.card}>
      <Group
        justify="space-between"
        align="center"
        wrap="nowrap"
        className={styles.inner}
      >
        <Box className={styles.left}>
          <Text className={styles.title}>Next Appointment</Text>

          <Group gap="md" className={styles.metaRow}>
            <Group gap="xs" wrap="nowrap">
              <IconCalendarEvent size={14} className={styles.icon} />
              <Text className={styles.metaText}>{date}</Text>
            </Group>

            <Group gap="xs" wrap="nowrap">
              <IconClock size={14} className={styles.icon} />
              <Text className={styles.metaText}>{time}</Text>
            </Group>

            <Text className={styles.withText}>
              {withName ? `With: ${withName}` : "With: —"}
            </Text>
          </Group>
        </Box>

        <Group gap="sm" wrap="nowrap" className={styles.right}>
          <Badge
            variant="light"
            color={getStatusColor(status)}
            radius="xl"
            className={styles.statusBadge}
          >
            {getStatusLabel(status)}
          </Badge>

          {onViewDetails && (
            <BaseButton
              size="xs"
              radius="xl"
              variant="light"
              onClick={onViewDetails}
            >
              View
            </BaseButton>
          )}
        </Group>
      </Group>
    </Box>
  );
}
