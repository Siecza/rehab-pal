import { useContext } from 'react'
import { EntriesContext } from './EntriesContext'

export const useEntries = () => {
  const ctx = useContext(EntriesContext)
  if (!ctx) {
    throw new Error('useEntries must be used within EntriesProvider')
  }
  return ctx
}