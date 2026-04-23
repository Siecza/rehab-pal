import { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import { useAuth } from '../../hooks/Auth/useAuth'
import { getCurrentPhysioClients } from '../../api/users'
import { getEntries } from '../../api/entries'
import { generateSummary, getSummaries } from '../../api/summaries'
import { SummariesContext } from '../../hooks/Summaries/SummariesContext'
import type { ApiEntry } from '../../types/entry'
import type { ApiSummary } from '../../types/summary'
import type { ApiUser } from '../../types/user'
import type { SummaryPreset } from '../../../components/SectionComponents/GenerateSummaryBar/GenerateSummaryBar'

const today = dayjs().format('YYYY-MM-DD')

export const SummariesProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const { user } = useAuth()
  const isPhysio = user?.roles.includes('physio') ?? false

  const [clients, setClients] = useState<ApiUser[]>([])
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null)

  const [activePreset, setActivePreset] = useState<SummaryPreset>('14d')
  const [fromDate, setFromDate] = useState(
    dayjs().subtract(13, 'day').format('YYYY-MM-DD')
  )
  const [toDate, setToDate] = useState(today)
  const [selectedHistoryDate, setSelectedHistoryDate] = useState<string | null>(today)
  const [selectedSummary, setSelectedSummary] = useState<ApiSummary | null>(null)

  const [userEntries, setUserEntries] = useState<ApiEntry[]>([])
  const [previousSummaries, setPreviousSummaries] = useState<ApiSummary[]>([])
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadClients = async () => {
    if (!isPhysio) {
      setClients([])
      return []
    }

    try {
      const data = await getCurrentPhysioClients()
      setClients(data)
      return data
    } catch {
      setClients([])
      return []
    }
  }

  const loadSummaryData = async (targetUserId: string) => {
    if (!targetUserId) {
      setUserEntries([])
      setPreviousSummaries([])
      return
    }

    const [entriesData, summariesData] = await Promise.all([
      getEntries(targetUserId),
      getSummaries(targetUserId),
    ])

    setUserEntries(entriesData)
    setPreviousSummaries(summariesData)
  }

  useEffect(() => {
    const initialise = async () => {
      try {
        setLoading(true)
        setError('')

        const loadedClients = await loadClients()

        const resolvedUserId = isPhysio
          ? selectedClientId ?? loadedClients[0]?._id ?? ''
          : user?.id ?? ''

        if (isPhysio && !selectedClientId && loadedClients.length > 0) {
          setSelectedClientId(loadedClients[0]._id)
        }

        if (resolvedUserId) {
          await loadSummaryData(resolvedUserId)
        } else {
          setUserEntries([])
          setPreviousSummaries([])
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to load summaries'
        )
        setUserEntries([])
        setPreviousSummaries([])
      } finally {
        setLoading(false)
      }
    }

    void initialise()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPhysio, selectedClientId, user?.id])

  const refresh = async () => {
    try {
      setLoading(true)
      setError('')

      const targetUserId = isPhysio
        ? selectedClientId ?? clients[0]?._id ?? ''
        : user?.id ?? ''

      if (!targetUserId) {
        setUserEntries([])
        setPreviousSummaries([])
        return
      }

      await loadSummaryData(targetUserId)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load summaries'
      )
      setUserEntries([])
      setPreviousSummaries([])
    } finally {
      setLoading(false)
    }
  }

  const generateNewSummary = async () => {
    const targetUserId = isPhysio
      ? selectedClientId ?? clients[0]?._id ?? ''
      : user?.id ?? ''

    if (!targetUserId || isGeneratingSummary) return

    try {
      setIsGeneratingSummary(true)

      const generated = await generateSummary({
        userId: targetUserId,
        dateFrom: fromDate,
        dateTo: toDate,
      })

      setSelectedSummary(generated)
      setSelectedHistoryDate(dayjs(generated.createdAt).format('YYYY-MM-DD'))

      const summariesData = await getSummaries(targetUserId)
      setPreviousSummaries(summariesData)
    } finally {
      setIsGeneratingSummary(false)
    }
  }

  return (
    <SummariesContext.Provider
      value={{
        isPhysio,
        clients,
        selectedClientId,
        setSelectedClientId,
        activePreset,
        setActivePreset,
        fromDate,
        setFromDate,
        toDate,
        setToDate,
        selectedHistoryDate,
        setSelectedHistoryDate,
        selectedSummary,
        setSelectedSummary,
        userEntries,
        previousSummaries,
        isGeneratingSummary,
        loading,
        error,
        generateNewSummary,
        refresh,
      }}
    >
      {children}
    </SummariesContext.Provider>
  )
}