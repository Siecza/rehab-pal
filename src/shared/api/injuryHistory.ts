import { API_BASE_URL } from '../constants/apiConstants'
import type { CreateRehabNoteResponse, InjuryHistoryNote, RehabNotesResponse } from '../types/injuryHistory'


export const getRehabNotesByUserId = async (
  userId: string
): Promise<InjuryHistoryNote[]> => {
  const res = await fetch(`${API_BASE_URL}/api/users/${userId}/rehab-notes`, {
    credentials: 'include',
  })
  const data: RehabNotesResponse = await res.json()
  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to load rehab notes')
  }
  return data.data
}

export const createRehabNoteByUserId = async (
  userId: string,
  note: string
): Promise<InjuryHistoryNote> => {
  const res = await fetch(`${API_BASE_URL}/api/users/${userId}/rehab-notes`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      note,
    }),
  })
  const data: CreateRehabNoteResponse = await res.json()
  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to add rehab note')
  }
  return data.data
}