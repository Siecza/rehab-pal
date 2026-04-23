import { createContext } from 'react'
import type { ApiAppointment } from '../../types/appointment'
import type { ApiEntry } from '../../types/entry'
import type { PhysioClient } from '../../types/user'
import type { RehabFormValues } from '../../types/rehab'
import type { AuthUser } from '../../types'

export type PhysioDashboardContextType = {
  user: AuthUser | null
  clients: PhysioClient[]
  appointments: ApiAppointment[]
  selectedClientEntries: ApiEntry[]
  selectedClientId: string
  setSelectedClientId: (value: string) => void
  loading: boolean
  error: string
  saveRehabInfo: (patientId: string, values: RehabFormValues) => Promise<void>
  completePhysioAppointment: (appointmentId: string) => Promise<void>
  refresh: () => Promise<void>
}

export const PhysioDashboardContext =
  createContext<PhysioDashboardContextType | null>(null)