import { Badge, Box, Group, Text } from '@mantine/core'
import {
  IconAlertCircle,
  IconCalendarEvent,
  IconClock,
  IconRefresh,
  IconCircleCheck,
} from '@tabler/icons-react'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import BaseButton from '../../baseComponents/BaseButton/BaseButton'
import styles from './NextAppointmentCard.module.scss'

type AppointmentStatus = 'completed' | 'upcoming' | 'cancelled' | 'canceled' | 'rescheduled'

type NextAppointmentCardProps = {
  title: string
  date: string
  time: string
  notes?: string
  buttonLabel?: string
  onViewDetails?: () => void
  status?: AppointmentStatus
  compact?: boolean
}

function getStatusLabel(status: AppointmentStatus) {
  if (status === 'canceled') return 'Cancelled'
  return status.charAt(0).toUpperCase() + status.slice(1)
}

function getStatusColor(status: AppointmentStatus) {
  if (status === 'completed') return 'green'
  if (status === 'rescheduled') return 'blue'
  if (status === 'cancelled' || status === 'canceled') return 'red'
  return 'yellow'
}

function getStatusClass(status: AppointmentStatus) {
  if (status === 'completed') return styles.completed
  if (status === 'rescheduled') return styles.rescheduled
  if (status === 'cancelled' || status === 'canceled') return styles.cancelled
  return styles.upcoming
}

function getStatusIcon(status: AppointmentStatus) {
  if (status === 'completed') return <IconCircleCheck size={16} />
  if (status === 'rescheduled') return <IconRefresh size={16} />
  if (status === 'cancelled' || status === 'canceled') return <IconAlertCircle size={16} />
  return <IconClock size={16} />
}

export default function NextAppointmentCard({
  title,
  date,
  time,
  notes,
  buttonLabel = 'View Details',
  onViewDetails,
  status = 'upcoming',
  compact = false,
}: NextAppointmentCardProps) {
  return (
    <SectionCard
      title={title}
      className={[
        styles.card,
        getStatusClass(status),
        compact ? styles.compact : '',
      ]
        .filter(Boolean)
        .join(' ')}
      rightSection={
        onViewDetails ? (
          <BaseButton
            variant="light"
            radius="xl"
            size="xs"
            className={styles.viewButton}
            onClick={onViewDetails}
          >
            {buttonLabel}
          </BaseButton>
        ) : null
      }
    >
      <Box className={styles.wrapper}>
        <Group gap="xs" className={styles.detailRow}>
          <Box className={styles.iconWrap}>
            <IconCalendarEvent size={16} />
          </Box>
          <Text className={styles.detailText}>{date}</Text>
        </Group>

        <Group gap="xs" className={styles.detailRow}>
          <Box className={styles.iconWrap}>
            <IconClock size={16} />
          </Box>
          <Text className={styles.detailText}>{time}</Text>
        </Group>

        {notes && (
          <Box className={styles.notesCard}>
            <Text className={styles.notesLabel}>Notes for this appointment:</Text>
            <Text className={styles.notesValue}>{notes}</Text>
          </Box>
        )}

        <Group justify="flex-start" className={styles.statusRow}>
          <Badge
            variant="light"
            color={getStatusColor(status)}
            radius="xl"
            leftSection={getStatusIcon(status)}
            className={styles.statusBadge}
          >
            {getStatusLabel(status)}
          </Badge>
        </Group>
      </Box>
    </SectionCard>
  )
}