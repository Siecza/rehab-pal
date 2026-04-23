import { createContext } from 'react'
import type { ApiEntry } from '../../types/entry'
import type { ApiSummary } from '../../types/summary'
import type { ApiUser } from '../../types/user'
import type { SummaryPreset } from '../../../components/SectionComponents/GenerateSummaryBar/GenerateSummaryBar'

export type SummariesContextType = {
  isPhysio: boolean
  clients: ApiUser[]
  selectedClientId: string | null
  setSelectedClientId: (value: string | null) => void
  activePreset: SummaryPreset
  setActivePreset: (value: SummaryPreset) => void
  fromDate: string
  setFromDate: (value: string) => void
  toDate: string
  setToDate: (value: string) => void
  selectedHistoryDate: string | null
  setSelectedHistoryDate: (value: string | null) => void
  selectedSummary: ApiSummary | null
  setSelectedSummary: (value: ApiSummary | null) => void
  userEntries: ApiEntry[]
  previousSummaries: ApiSummary[]
  isGeneratingSummary: boolean
  loading: boolean
  error: string
  generateNewSummary: () => Promise<void>
  refresh: () => Promise<void>
}

export const SummariesContext = createContext<SummariesContextType | null>(null)