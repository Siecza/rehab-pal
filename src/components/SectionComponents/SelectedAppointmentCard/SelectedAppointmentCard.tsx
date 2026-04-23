import { Badge, Box, Group, Text } from '@mantine/core'
import dayjs from 'dayjs'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import styles from './SelectedAppointmentCard.module.scss'

type AppointmentStatus =
  | 'completed'
  | 'upcoming'
  | 'cancelled'
  | 'canceled'
  | 'rescheduled'

  type AppointmentItem = {
    id: string
    date: string
    time: string
    durationMinutes: number
    status: AppointmentStatus
    type?: string
    with?: string
    isCompletable?: boolean
    isOverdueForCompletion?: boolean
  }

  type SelectedAppointmentCardProps = {
    selectedDate: string
    appointments: AppointmentItem[]
    selectedAppointmentId?: string | null
    onSelectAppointment: (appointmentId: string) => void
    onCompleteAppointment?: (appointmentId: string) => void
  }

function getStatusRowClass(status: AppointmentStatus) {
  if (status === 'completed') return styles.rowCompleted
  if (status === 'rescheduled') return styles.rowRescheduled
  if (status === 'cancelled' || status === 'canceled') return styles.rowCancelled
  return styles.rowUpcoming
}
function getStatusColor(status: AppointmentStatus) {
  if (status === 'completed') return 'green'
  if (status === 'rescheduled') return 'blue'
  if (status === 'cancelled' || status === 'canceled') return 'red'
  return 'yellow'
}

function getStatusLabel(status: AppointmentStatus) {
  if (status === 'canceled') return 'Cancelled'
  return status.charAt(0).toUpperCase() + status.slice(1)
}

function getEndTime(time: string, durationMinutes: number) {
  return dayjs(`2000-01-01 ${time}`, 'YYYY-MM-DD HH:mm')
    .add(durationMinutes, 'minute')
    .format('HH:mm')
}

export default function SelectedAppointmentCard({
  selectedDate,
  appointments,
  selectedAppointmentId,
  onSelectAppointment,
  onCompleteAppointment,
}: SelectedAppointmentCardProps) {
  return (
    <SectionCard
      title={`Appointments on ${dayjs(selectedDate).format('D MMMM YYYY')} (${appointments.length})`}
      className={styles.card}
    >
      <Box key={selectedDate} className={styles.wrapper}>
        {appointments.length > 0 ? (
          <Box className={styles.scrollArea}>
            {appointments.map((appointment) => {
              const isSelected = appointment.id === selectedAppointmentId

              return (
                <button
                  key={appointment.id}
                  type="button"
                  className={[
                    styles.appointmentRow,
                    getStatusRowClass(appointment.status),
                    isSelected ? styles.selected : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onClick={() => onSelectAppointment(appointment.id)}
                >
                  <Group justify="space-between" align="flex-start" gap="sm" wrap="nowrap">
                    <Box className={styles.timeBlock}>
                      <Text className={styles.timeText}>
                        {appointment.time} -{' '}
                        {getEndTime(appointment.time, appointment.durationMinutes)}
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
                    <Text className={styles.titleText}>
                      {appointment.type ?? 'Appointment'}
                    </Text>

                    <Text className={styles.metaText}>
                      {appointment.with ? `With: ${appointment.with}` : 'With: —'}
                    </Text>
                  </Box>
                  {appointment.isCompletable && onCompleteAppointment && (
                    <Box className={styles.actionsRow}>
                      <button
                        type="button"
                        className={[
                          styles.completeButton,
                          appointment.isOverdueForCompletion ? styles.completeButtonUrgent : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onClick={(event) => {
                          event.stopPropagation()
                          onCompleteAppointment(appointment.id)
                        }}
                      >
                        {appointment.isOverdueForCompletion
                          ? 'Appointment completed?'
                          : 'Complete appointment'}
                      </button>
                    </Box>
                  )}                  
                </button>
              )
            })}
          </Box>
        ) : (
          <Box className={styles.emptyState}>
            <Text className={styles.emptyTitle}>No appointments on this day</Text>
            <Text className={styles.emptyText}>
              Select another date from the calendar to view scheduled appointments.
            </Text>
          </Box>
        )}
      </Box>
    </SectionCard>
  )
}