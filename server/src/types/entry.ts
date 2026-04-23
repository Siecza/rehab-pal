import { Types } from "mongoose"

export type ApiEntryMessage = {
    sender: 'user' | 'assistant'
    text: string
    createdAt: string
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

  export type EntryMessageSender = 'user' | 'assistant'

export type EntryMessage = {
  sender: EntryMessageSender
  text: string
  createdAt: Date
}

export type EntryStatus = 'in_progress' | 'completed'

export type EntryDocument = {
  userId: Types.ObjectId
  entryDate: string
  status: EntryStatus
  messages: EntryMessage[]
  painLevel?: number | null
  fatigue?: number | null
  mobility?: number | null
  confidence?: number | null
  notes?: string | null
  createdAt: Date
  updatedAt: Date
}