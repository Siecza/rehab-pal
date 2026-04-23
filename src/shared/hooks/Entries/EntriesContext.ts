import { createContext } from 'react'
import type { ApiEntry } from '../../types/entry'
import type { QuickEntryValues } from '../../types/quickEntry'
import type { AuthUser } from '../../types/auth'

export type EntriesContextType = {
  user: AuthUser | null
  entryHistory: ApiEntry[]
  currentEntrySession: ApiEntry | null
  selectedDate: string | null
  setSelectedDate: (value: string | null) => void
  loading: boolean
  error: string
  isAiTyping: boolean
  refreshEntries: () => Promise<void>
  sendMessage: (value: string) => Promise<void>
  saveQuickEntry: (values: QuickEntryValues) => Promise<void>
  viewConversationByDate: (date: string) => Promise<void>
  goToToday: () => Promise<void>
}

export const EntriesContext = createContext<EntriesContextType | null>(null)