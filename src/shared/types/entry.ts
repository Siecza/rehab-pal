export type Entry = {
  id: string
  userId: string
  date: string
  painLevel: number
  fatigue: number
  mobility: number
  confidence: number
  exerciseCompletion: 'none' | 'some' | 'all'
  responseToActivity: 'better' | 'same' | 'worse'
  notes: string
}

export type ApiEntry = {
  _id: string
  userId: string
  entryDate: string
  status: 'in_progress' | 'completed'
  messages: ApiEntryMessage[]
  painLevel: number | null
  fatigue: number | null
  mobility: number | null
  confidence: number | null
  notes: string | null
  createdAt: string
  updatedAt: string
}

type EntryMessageSender = 'user' | 'assistant'

export type ApiEntryMessage = {
  sender: EntryMessageSender
  text: string
  createdAt: string
}