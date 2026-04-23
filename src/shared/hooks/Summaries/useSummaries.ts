import { useContext } from 'react'
import { SummariesContext } from './SummariesContext'

export const useSummaries = () => {
  const ctx = useContext(SummariesContext)
  if (!ctx) {
    throw new Error('useSummaries must be used within SummariesProvider')
  }

  return ctx
}