import type { EntryMessageSender } from "../../../server/src/types/entry"
import { API_BASE_URL } from "../constants/apiConstants"
import type { ApiEntry } from "../types/entry"

type EntryResponse = {
  data?: ApiEntry | null
  message?: string
}

type EntriesResponse = {
  data?: ApiEntry[]
  message?: string
}

export const getCurrentEntrySession = async (): Promise<ApiEntry> => {
  const res = await fetch(`${API_BASE_URL}/api/entries/current`, {
    credentials: 'include',
  })

  const data: EntryResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to fetch current entry session')
  }

  return data.data
}

export const addEntryMessage = async (
  entryId: string,
  sender: EntryMessageSender,
  text: string
): Promise<ApiEntry> => {
  const res = await fetch(`${API_BASE_URL}/api/entries/${entryId}/messages`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      sender,
      text,
    }),
  })

  const data: EntryResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to add entry message')
  }

  return data.data
}

export const updateEntrySession = async (
  entryId: string,
  values: {
    painLevel?: number | null
    fatigue?: number | null
    mobility?: number | null
    confidence?: number | null
    notes?: string | null
    status?: 'in_progress' | 'completed'
  }
): Promise<ApiEntry> => {
  const res = await fetch(`${API_BASE_URL}/api/entries/${entryId}`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  })

  const data: EntryResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update entry session')
  }

  return data.data
}


export const getEntries = async (userId?: string): Promise<ApiEntry[]> => {
  const query = userId ? `?userId=${encodeURIComponent(userId)}` : ''

  const res = await fetch(`${API_BASE_URL}/api/entries${query}`, {
    credentials: 'include',
  })

  const data: EntriesResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to fetch entries')
  }

  return data.data
}
  
  export const getEntryByDate = async (entryDate: string): Promise<ApiEntry | null> => {
    const res = await fetch(`${API_BASE_URL}/api/entries/by-date/${entryDate}`, {
      credentials: 'include',
    })
  
    const data: EntryResponse = await res.json()
  
    if (!res.ok) {
      throw new Error(data.message || 'Failed to fetch entry')
    }
  
    return data.data ?? null
  }