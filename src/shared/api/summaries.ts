import { API_BASE_URL } from '../constants/apiConstants'
import type { ApiSummary } from '../types/summary'

type SummariesResponse = {
  data?: ApiSummary[]
  message?: string
}

type SummaryResponse = {
  data?: ApiSummary
  message?: string
}

export const getSummaries = async (userId?: string): Promise<ApiSummary[]> => {
  const query = userId ? `?userId=${encodeURIComponent(userId)}` : ''

  const res = await fetch(`${API_BASE_URL}/api/summaries${query}`, {
    credentials: 'include',
  })

  const data: SummariesResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to fetch summaries')
  }

  return data.data
}

export const createSummary = async (values: {
  userId?: string
  title: string
  dateFrom: string
  dateTo: string
  summaryText: string
  overview: string
  trendSnapshot: string
  mainIssues: string
  functionalProgress: string
  responseToActivity: string
  exerciseAdherence: string
  discussionPoints: string
}): Promise<ApiSummary> => {
  const res = await fetch(`${API_BASE_URL}/api/summaries`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  })

  const data: SummaryResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to create summary')
  }

  return data.data
}

type GenerateSummaryRequest = {
  userId?: string
  dateFrom: string
  dateTo: string
  title?: string
}

export const generateSummary = async (
  payload: GenerateSummaryRequest
): Promise<ApiSummary> => {
  const res = await fetch(`${API_BASE_URL}/api/summaries/generate`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const data: SummaryResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to generate summary')
  }

  return data.data
}