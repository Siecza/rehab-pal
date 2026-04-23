import { Badge, Box, Group, Text } from '@mantine/core'
import dayjs from 'dayjs'
import BaseButton from '../../baseComponents/BaseButton/BaseButton'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import styles from './SelectedAppointmentDetailsCard.module.scss'
import type { AppointmentStatus } from '../../../shared/types/appointment'

type AppointmentItem = {
  id: string
  date: string
  time: string
  durationMinutes: number
  status: AppointmentStatus
  type?: string
  with?: string
  notes?: string
} | null

type SelectedAppointmentDetailsCardProps = {
  appointment: AppointmentItem
  onEdit?: () => void
  onReschedule?: () => void
  onCancel?: () => void
}

function getStatusColor(status: AppointmentStatus) {
  if (status === 'completed') return 'green'
  if (status === 'rescheduled') return 'blue'
  if (status === 'cancelled') return 'red'
  return 'yellow'
}

function getStatusLabel(status: AppointmentStatus) {
  return status.charAt(0).toUpperCase() + status.slice(1)
}

function getEndTime(time: string, durationMinutes: number) {
  return dayjs(`2000-01-01 ${time}`, 'YYYY-MM-DD HH:mm')
    .add(durationMinutes, 'minute')
    .format('HH:mm')
}

export default function SelectedAppointmentDetailsCard({
  appointment,
  onEdit,
  onReschedule,
  onCancel,
}: SelectedAppointmentDetailsCardProps) {
  if (!appointment) {
    return (
      <SectionCard title="Selected Appointment" className={styles.card}>
        <Box className={styles.emptyState}>
          <Text className={styles.emptyTitle}>No appointment selected</Text>
          <Text className={styles.emptyText}>
            Select an appointment from the list above to view full details.
          </Text>
        </Box>
      </SectionCard>
    )
  }

  return (
    <SectionCard title="Selected Appointment" className={styles.card}>
      <Box className={styles.wrapper}>
        <Box className={styles.headerPanel}>
          <Group justify="space-between" align="flex-start" gap="sm" wrap="wrap">
            <Box>
              <Text className={styles.timeText}>
                {appointment.time} - {getEndTime(appointment.time, appointment.durationMinutes)}
              </Text>
              <Text className={styles.durationText}>
                {appointment.durationMinutes} min
              </Text>
            </Box>

            <Badge
              variant="light"
              color={getStatusColor(appointment.status)}
              radius="xl"
              className={styles.statusBadge}
            >
              {getStatusLabel(appointment.status)}
            </Badge>
          </Group>

          <Box className={styles.infoBlock}>
            <Text className={styles.typeText}>
              {appointment.type ?? 'Appointment'}
            </Text>

            <Text className={styles.metaText}>
              {appointment.with ? `With: ${appointment.with}` : 'With: —'}
            </Text>

            <Text className={styles.metaText}>
              {dayjs(appointment.date).format('DD MMMM YYYY')}
            </Text>
          </Box>
        </Box>

        {appointment.notes && (
          <Box className={styles.notesCard}>
            <Text className={styles.notesLabel}>Notes for this appointment:</Text>
            <Text className={styles.notesValue}>{appointment.notes}</Text>
          </Box>
        )}

        <Group justify="flex-end" className={styles.actionsRow}>
          {onEdit && (
            <BaseButton size="xs" radius="xl" variant="subtle" onClick={onEdit}>
              Edit
            </BaseButton>
          )}

          {onReschedule && (
            <BaseButton size="xs" radius="xl" variant="subtle" onClick={onReschedule}>
              Reschedule
            </BaseButton>
          )}

          {onCancel && (
            <BaseButton size="xs" radius="xl" variant="subtle" onClick={onCancel}>
              Cancel
            </BaseButton>
          )}
        </Group>
      </Box>
    </SectionCard>
  )
}