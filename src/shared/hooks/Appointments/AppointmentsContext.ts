import { createContext } from 'react'
import type { ApiAppointment } from '../../types/appointment'
import type { ApiUser } from '../../types/user'
import type { CreateAppointmentFormValues } from '../../../components/modals/CreateAppointmentModal/CreateAppointmentModal'
import type { EditAppointmentFormValues } from '../../../components/modals/EditAppointmentModal/EditAppointmentModal'
import type { RescheduleAppointmentFormValues } from '../../../components/modals/RescheduleAppointmentModal/RescheduleAppointmentModal'

export type AppointmentsContextType = {
  appointments: ApiAppointment[]
  clients: ApiUser[]
  loading: boolean
  error: string
  refresh: () => Promise<void>
  createNewAppointment: (values: CreateAppointmentFormValues) => Promise<void>
  editExistingAppointment: (
    appointmentId: string,
    values: EditAppointmentFormValues
  ) => Promise<void>
  rescheduleExistingAppointment: (
    appointmentId: string,
    currentType: string,
    currentNotes: string,
    values: RescheduleAppointmentFormValues
  ) => Promise<void>
  cancelExistingAppointment: (appointmentId: string) => Promise<void>
  completeExistingAppointment: (appointmentId: string) => Promise<void>
}

export const AppointmentsContext =
  createContext<AppointmentsContextType | null>(null)