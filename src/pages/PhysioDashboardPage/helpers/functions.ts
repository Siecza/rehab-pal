import dayjs from 'dayjs'
import type { ApiEntry } from '../../../shared/types/entry'
import type { PhysioClient } from '../../../shared/types/user'
import type { AuthUser } from '../../../shared/types'
import type { DashboardTrendPoint } from '../../../shared/types/dashboard'
import type { RehabFormValues } from '../../../shared/types/rehab'
import type { ApiAppointment } from '../../../shared/types/appointment'
import styles from '../PhysioDashboardPage.module.scss'

export function getClientOptions(clients: PhysioClient[]) {
  return clients.map((client) => ({
    value: client._id,
    label: `${client.firstName} ${client.lastName}`,
  }))
}

export function getTodaysAppointments(appointments: ApiAppointment[]) {
  const today = dayjs().format('YYYY-MM-DD')

  return [...appointments]
    .filter((appointment) => appointment.date === today)
    .sort((a, b) => {
      const aDate = dayjs(`${a.date} ${a.time}`, 'YYYY-MM-DD HH:mm').valueOf()
      const bDate = dayjs(`${b.date} ${b.time}`, 'YYYY-MM-DD HH:mm').valueOf()
      return aDate - bDate
    })
}

export function getNextAppointment(todaysAppointments: ApiAppointment[]) {
  const now = dayjs()

  return (
    todaysAppointments.find((appointment) => {
      if (
        appointment.status === 'completed' ||
        appointment.status === 'cancelled'
      ) {
        return false
      }

      const end = dayjs(
        `${appointment.date} ${appointment.time}`,
        'YYYY-MM-DD HH:mm'
      ).add(appointment.durationMinutes ?? 60, 'minute')

      return end.isAfter(now)
    }) ?? null
  )
}

export function getNextPatient(
  clients: PhysioClient[],
  nextAppointment: ApiAppointment | null
) {
  if (!nextAppointment) return null

  return clients.find((client) => client._id === nextAppointment.patientId) ?? null
}

export function getTrendData(entries: ApiEntry[]): DashboardTrendPoint[] {
  return [...entries]
    .filter(
      (entry) =>
        entry.painLevel !== null ||
        entry.fatigue !== null ||
        entry.mobility !== null ||
        entry.confidence !== null
    )
    .sort((a, b) => dayjs(a.entryDate).valueOf() - dayjs(b.entryDate).valueOf())
    .map((entry) => ({
      rawDate: entry.entryDate,
      date: dayjs(entry.entryDate).format('D MMM'),
      pain: entry.painLevel,
      fatigue: entry.fatigue,
      mobility: entry.mobility,
      confidence: entry.confidence,
    }))
}

export function getRecoveryWeekLabel(
  injuryDate: string | null | undefined,
  operationDate: string | null | undefined
) {
  const baseDate = operationDate || injuryDate

  if (!baseDate) {
    return 'Not enough information'
  }

  const start = dayjs(baseDate)
  const today = dayjs()

  if (!start.isValid()) {
    return 'Not enough information'
  }

  const diffDays = Math.max(0, today.diff(start, 'day'))
  const week = Math.floor(diffDays / 7) + 1

  if (operationDate) {
    return `Week ${week} - after operation`
  }

  return `Week ${week} - from injury`
}

export function getStatusLabel(status: ApiAppointment['status']) {
  if (status === 'completed') return 'Completed'
  if (status === 'rescheduled') return 'Rescheduled'
  if (status === 'cancelled') return 'Cancelled'
  return 'Upcoming'
}

export function getStatusBadgeClass(
  status: ApiAppointment['status'],
  classNames: typeof styles
) {
  if (status === 'completed') return classNames.statusCompleted
  if (status === 'rescheduled') return classNames.statusRescheduled
  if (status === 'cancelled') return classNames.statusCancelled
  return classNames.statusUpcoming
}

export function getCurrentPhysioOptions(user: AuthUser | null) {
    return [
      {
        value: user?.id ?? '',
        label: user?.fullName ?? 'Current Physiotherapist',
      },
    ]
  }

export function getNextPatientRehabValues(
  nextPatient: PhysioClient | null,
  user: AuthUser | null
): RehabFormValues | null {
  if (!nextPatient) return null

  return {
    injury: nextPatient.injury ?? '',
    injuryDate: nextPatient.injuryDate ? new Date(nextPatient.injuryDate) : null,
    operationDate: nextPatient.operationDate
      ? new Date(nextPatient.operationDate)
      : null,
    noOperation: !nextPatient.operationDate,
    physiotherapist: nextPatient.physiotherapistId ?? user?.id ?? '',
    phase: nextPatient.phase ?? '',
    affectedSide:
      nextPatient.affectedSide === 'left' || nextPatient.affectedSide === 'right'
        ? nextPatient.affectedSide
        : null,
    noAffectedSide: !nextPatient.affectedSide,
  }
}