import { createContext } from 'react'
import type { ApiEntry } from '../../types/entry'
import type { ApiSummary } from '../../types/summary'
import type { ApiAppointment } from '../../types/appointment'
import type { QuickEntryValues } from '../../types/quickEntry'

export type DashboardContextType = {
  entries: ApiEntry[]
  summaries: ApiSummary[]
  appointments: ApiAppointment[]
  loading: boolean
  error: string
  refresh: () => Promise<void>
  savingQuickEntry: boolean
  saveQuickEntry: (values: QuickEntryValues) => Promise<void>
}

export const DashboardContext = createContext<DashboardContextType | null>(null)