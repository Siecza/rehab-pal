import { useEffect, useState } from 'react'
import { addEntryMessage, getCurrentEntrySession, getEntries, updateEntrySession } from '../../api/entries'
import { getSummaries } from '../../api/summaries'
import { getCurrentAppointments } from '../../api/appointments'
import type { ApiEntry } from '../../types/entry'
import type { ApiSummary } from '../../types/summary'
import type { ApiAppointment } from '../../types/appointment'
import { DashboardContext } from '../../hooks/Dashboard/DashboardContext'
import type { QuickEntryValues } from '../../types/quickEntry'

export const DashboardProvider = ({ children }: { children: React.ReactNode }) => {
  const [entries, setEntries] = useState<ApiEntry[]>([])
  const [summaries, setSummaries] = useState<ApiSummary[]>([])
  const [appointments, setAppointments] = useState<ApiAppointment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [savingQuickEntry, setSavingQuickEntry] = useState(false)

  const loadData = async () => {
    try {
      setLoading(true)
      setError('')

      const [entriesData, summariesData, appointmentsData] = await Promise.all([
        getEntries(),
        getSummaries(),
        getCurrentAppointments(),
      ])

      setEntries(entriesData)
      setSummaries(summariesData)
      setAppointments(appointmentsData)
    } catch {
      setError('Failed to load dashboard')
      setEntries([])
      setSummaries([])
      setAppointments([])
    } finally {
      setLoading(false)
    }
  }

  const saveQuickEntry = async (values: QuickEntryValues) => {
    try {
      setSavingQuickEntry(true)
  
      const currentEntry = await getCurrentEntrySession()
  
      const responseToActivityLabel = {
        better: 'better',
        same: 'about the same',
        worse: 'worse',
      }[values.responseToActivity]
  
      const exerciseCompletionLabel = {
        none: 'none',
        some: 'some',
        all: 'all',
      }[values.exerciseCompletion]
  
      const summaryText = `Quick entry saved — Pain ${values.painLevel}/10, Fatigue ${values.fatigue}/10, Mobility ${values.mobility}/10, Confidence ${values.confidence}/10. Exercise completion: ${exerciseCompletionLabel}. Response to activity: ${responseToActivityLabel}.`
  
      await updateEntrySession(currentEntry._id, {
        painLevel: values.painLevel,
        fatigue: values.fatigue,
        mobility: values.mobility,
        confidence: values.confidence,
        notes: summaryText,
        status: 'in_progress',
      })
  
      await addEntryMessage(currentEntry._id, 'assistant', summaryText)
      await loadData()
    } finally {
      setSavingQuickEntry(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [])

  return (
    <DashboardContext.Provider
      value={{
        entries,
        summaries,
        appointments,
        loading,
        error,
        savingQuickEntry,
        saveQuickEntry,
        refresh: loadData,
      }}
    >
      {children}
    </DashboardContext.Provider>
  )
}