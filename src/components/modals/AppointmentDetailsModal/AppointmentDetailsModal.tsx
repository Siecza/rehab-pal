import { Box, Group, Text } from "@mantine/core";
import {
  IconAlertCircle,
  IconCircleCheck,
  IconClock,
  IconRefresh,
  IconUser,
} from "@tabler/icons-react";
import type { AppointmentStatus } from "../../../shared/types/appointment";
import type { ReactNode } from "react";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./AppointmentDetailsModal.module.scss";

type AppointmentDetailsModalProps = {
  opened: boolean;
  onClose: () => void;
  title: string;
  date: string;
  time: string;
  withName?: string;
  appointmentType?: string;
  status: AppointmentStatus;
  notes?: string;
  onCancelAppointment?: () => void;
  onRescheduleAppointment?: () => void;
};

const STATUS_CONFIG: Record<
  AppointmentStatus,
  {
    label: string;
    pillClass: string;
    accentClass: string;
    icon: ReactNode;
  }
> = {
  upcoming: {
    label: "Upcoming",
    pillClass: styles.statusUpcoming,
    accentClass: styles.accentUpcoming,
    icon: <IconClock size={14} />,
  },
  completed: {
    label: "Completed",
    pillClass: styles.statusCompleted,
    accentClass: styles.accentCompleted,
    icon: <IconCircleCheck size={14} />,
  },
  cancelled: {
    label: "Cancelled",
    pillClass: styles.statusCancelled,
    accentClass: styles.accentCancelled,
    icon: <IconAlertCircle size={14} />,
  },
  rescheduled: {
    label: "Rescheduled",
    pillClass: styles.statusRescheduled,
    accentClass: styles.accentRescheduled,
    icon: <IconRefresh size={14} />,
  },
};

export default function AppointmentDetailsModal({
  opened,
  onClose,
  title,
  date,
  time,
  withName,
  appointmentType,
  status,
  notes,
}: AppointmentDetailsModalProps) {
  const statusConfig = STATUS_CONFIG[status];

  return (
    <BaseModal
      opened={opened}
      onClose={onClose}
      title={title}
      size="min(34rem, 92vw)"
    >
      <Box className={styles.wrapper}>
        <Box className={`${styles.highlightBox} ${statusConfig.accentClass}`}>
          <Group
            justify="space-between"
            align="flex-start"
            className={styles.topRow}
          >
            <Box>
              <Text className={styles.appointmentType}>
                {appointmentType ?? "Appointment"}
              </Text>

              <Group gap="xs" className={styles.withRow}>
                <Box className={styles.iconWrap}>
                  <IconUser size={14} />
                </Box>
                <Text className={styles.withText}>With: {withName ?? "—"}</Text>
              </Group>
            </Box>

            <Box className={`${styles.statusPill} ${statusConfig.pillClass}`}>
              <Group gap={6} wrap="nowrap">
                {statusConfig.icon}
                <span>{statusConfig.label}</span>
              </Group>
            </Box>
          </Group>
        </Box>

        <Box className={styles.detailsGrid}>
          <Box className={styles.detailRow}>
            <Text className={styles.detailLabel}>Date</Text>
            <Text className={styles.detailValue}>{date}</Text>
          </Box>

          <Box className={styles.detailRow}>
            <Text className={styles.detailLabel}>Time</Text>
            <Text className={styles.detailValue}>{time}</Text>
          </Box>
        </Box>

        {notes && (
          <Box className={styles.notesCard}>
            <Text className={styles.notesLabel}>
              Notes for this appointment:
            </Text>
            <Text className={styles.notesValue}>{notes}</Text>
          </Box>
        )}
      </Box>
    </BaseModal>
  );
}
