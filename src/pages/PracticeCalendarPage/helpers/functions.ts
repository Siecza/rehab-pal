import dayjs from 'dayjs'
import type {
  ApiAppointment,
  AppointmentViewItem,
} from '../../../shared/types/appointment'
import type { ApiUser } from '../../../shared/types/user'
import type { EditAppointmentFormValues } from '../../../components/modals/EditAppointmentModal/EditAppointmentModal'
import type { RescheduleAppointmentFormValues } from '../../../components/modals/RescheduleAppointmentModal/RescheduleAppointmentModal'

export function getPatientOptions(users: ApiUser[]) {
  return users
    .filter((managedUser) => managedUser.roles.includes('patient'))
    .map((managedUser) => ({
      value: managedUser._id,
      label: `${managedUser.firstName} ${managedUser.lastName}`,
    }))
}

export function getAllPhysioOptions(
  physiotherapistOptions: { value: string; label: string }[]
) {
  return [{ value: 'all', label: 'All Physiotherapists' }, ...physiotherapistOptions]
}

export function getStatusOptions() {
  return [
    { value: 'all', label: 'All Statuses' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'rescheduled', label: 'Rescheduled' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
  ]
}

export function getMappedAppointments(
  appointments: ApiAppointment[]
): AppointmentViewItem[] {
  return [...appointments]
    .map((appointment) => ({
      id: appointment._id,
      userId: appointment.patientId,
      physioUserId: appointment.physiotherapistId,
      patientName: appointment.patientName,
      physiotherapistName: appointment.physiotherapistName,
      with: appointment.patientName,
      date: appointment.date,
      time: appointment.time,
      durationMinutes: appointment.durationMinutes,
      status: appointment.status,
      type: appointment.type,
      notes: appointment.notes ?? '',
    }))
    .sort((a, b) => {
      const aDate = dayjs(`${a.date} ${a.time}`, 'YYYY-MM-DD HH:mm').valueOf()
      const bDate = dayjs(`${b.date} ${b.time}`, 'YYYY-MM-DD HH:mm').valueOf()
      return aDate - bDate
    })
}

export function getFilteredAppointments(
  appointments: AppointmentViewItem[],
  selectedPhysioId: string,
  selectedStatus: string
) {
  return appointments.filter((appointment) => {
    const matchesPhysio =
      selectedPhysioId === 'all' || appointment.physioUserId === selectedPhysioId

    const matchesStatus =
      selectedStatus === 'all' || appointment.status === selectedStatus

    return matchesPhysio && matchesStatus
  })
}

export function getSelectedDayAppointments(
  appointments: AppointmentViewItem[],
  selectedDate: string
) {
  return appointments.filter((appointment) => appointment.date === selectedDate)
}

export function getSelectedAppointment(
  filteredAppointments: AppointmentViewItem[],
  selectedDayAppointments: AppointmentViewItem[],
  selectedAppointmentId: string | null
) {
  if (selectedDayAppointments.length === 0) {
    return null
  }

  if (!selectedAppointmentId) {
    return selectedDayAppointments[0]
  }

  const selectedFromDay = selectedDayAppointments.find(
    (appointment) => appointment.id === selectedAppointmentId
  )

  if (selectedFromDay) {
    return selectedFromDay
  }

  return (
    filteredAppointments.find(
      (appointment) => appointment.id === selectedAppointmentId
    ) ?? selectedDayAppointments[0]
  )
}

export function getCanManageAppointment(
  canManageAppointments: boolean,
  appointment: AppointmentViewItem | null
) {
  return (
    canManageAppointments &&
    appointment != null &&
    !['cancelled', 'completed'].includes(appointment.status)
  )
}

export function getEditInitialValues(
  appointment: AppointmentViewItem | null
): EditAppointmentFormValues {
  return {
    type: appointment?.type ?? '',
    notes: appointment?.notes ?? '',
  }
}

export function getRescheduleInitialValues(
  appointment: AppointmentViewItem | null
): RescheduleAppointmentFormValues {
  return {
    date: appointment ? new Date(appointment.date) : null,
    time: appointment?.time ?? '',
    durationMinutes: appointment?.durationMinutes ?? 60,
  }
}