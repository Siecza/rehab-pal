import dayjs from 'dayjs'
import type { ApiAppointment, AppointmentStatus } from '../../../shared/types/appointment'
import type { ApiUser } from '../../../shared/types/user'
import type { AuthUser } from '../../../shared/types/auth'
import type { EditAppointmentFormValues } from '../../../components/modals/EditAppointmentModal/EditAppointmentModal'
import type { RescheduleAppointmentFormValues } from '../../../components/modals/RescheduleAppointmentModal/RescheduleAppointmentModal'

export type AppointmentViewItem = {
  id: string
  userId: string
  physioUserId: string
  with?: string
  date: string
  time: string
  durationMinutes: number
  status: AppointmentStatus
  type: string
  notes: string
  isCompletable: boolean
  isOverdueForCompletion: boolean
}

export function getPatientOptions(clients: ApiUser[]) {
  return clients.map((client) => ({
    value: client._id,
    label: `${client.firstName} ${client.lastName}`,
  }))
}

export function getPhysiotherapistOptions(user: AuthUser | null) {
  return [
    {
      value: user?.id ?? '',
      label: user?.fullName ?? '',
    },
  ]
}

export function getUserAppointments(
  appointments: ApiAppointment[],
  isPhysio: boolean
): AppointmentViewItem[] {
  const now = dayjs()

  return appointments
    .map((appointment) => {
      const start = dayjs(
        `${appointment.date} ${appointment.time}`,
        'YYYY-MM-DD HH:mm'
      )

      const end = start.add(appointment.durationMinutes, 'minute')

      const isActiveStatus =
        appointment.status === 'upcoming' || appointment.status === 'rescheduled'

      const isCompletable = isPhysio && isActiveStatus && now.isAfter(start)
      const isOverdueForCompletion =
        isPhysio && isActiveStatus && now.isAfter(end)

      return {
        id: appointment._id,
        userId: appointment.patientId,
        physioUserId: appointment.physiotherapistId,
        with: isPhysio
          ? appointment.patientName
          : appointment.physiotherapistName,
        date: appointment.date,
        time: appointment.time,
        durationMinutes: appointment.durationMinutes,
        status: appointment.status,
        type: appointment.type,
        notes: appointment.notes ?? '',
        isCompletable,
        isOverdueForCompletion,
      }
    })
    .sort((a, b) => {
      const aDate = dayjs(`${a.date} ${a.time}`, 'YYYY-MM-DD HH:mm').valueOf()
      const bDate = dayjs(`${b.date} ${b.time}`, 'YYYY-MM-DD HH:mm').valueOf()
      return aDate - bDate
    })
}

export function getSelectedDayAppointments(
  appointments: AppointmentViewItem[],
  selectedDate: string
) {
  return appointments.filter((appointment) => appointment.date === selectedDate)
}

export function getNextAppointment(appointments: AppointmentViewItem[]) {
  const now = dayjs()

  return (
    appointments.find((appointment) => {
      const appointmentDate = dayjs(
        `${appointment.date} ${appointment.time}`,
        'YYYY-MM-DD HH:mm'
      )

      return (
        (appointment.status === 'upcoming' ||
          appointment.status === 'rescheduled') &&
        appointmentDate.isAfter(now)
      )
    }) ?? null
  )
}

export function getSelectedAppointment(
  appointments: AppointmentViewItem[],
  selectedDayAppointments: AppointmentViewItem[],
  selectedAppointmentId: string | null
) {
  if (!selectedAppointmentId) {
    return selectedDayAppointments[0] ?? null
  }

  return (
    appointments.find((appointment) => appointment.id === selectedAppointmentId) ??
    null
  )
}

export function getModalAppointment(
  appointments: AppointmentViewItem[],
  modalAppointmentId: string | null
) {
  if (!modalAppointmentId) return null

  return (
    appointments.find((appointment) => appointment.id === modalAppointmentId) ??
    null
  )
}

export function getCanManageAppointment(
  isPhysio: boolean,
  appointment: AppointmentViewItem | null
) {
  return (
    isPhysio &&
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