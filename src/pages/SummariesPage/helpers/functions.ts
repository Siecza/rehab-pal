import dayjs from 'dayjs'
import type { ApiEntry } from '../../../shared/types/entry'
import type { ApiSummary } from '../../../shared/types/summary'
import type { ApiUser } from '../../../shared/types/user'
import type { SummaryPreset } from '../../../components/SectionComponents/GenerateSummaryBar/GenerateSummaryBar'

export type SummaryEntry = ApiEntry & {
  date: string
}

export function getClientOptions(clients: ApiUser[]) {
  return clients.map((client) => ({
    value: client._id,
    label: `${client.firstName} ${client.lastName}`,
  }))
}

export function mapEntriesToSummaryEntries(entries: ApiEntry[]): SummaryEntry[] {
  return entries.map((entry) => ({
    ...entry,
    date: entry.entryDate,
  }))
}

export function getRangedEntries(
  userEntries: SummaryEntry[],
  fromDate: string,
  toDate: string
) {
  return userEntries.filter((entry) => {
    const entryDate = dayjs(entry.date)

    return (
      entryDate.isSame(fromDate, 'day') ||
      entryDate.isSame(toDate, 'day') ||
      (entryDate.isAfter(fromDate, 'day') && entryDate.isBefore(toDate, 'day'))
    )
  })
}

export function getSummaryCreatedDates(previousSummaries: ApiSummary[]) {
  return previousSummaries.map((summary) =>
    dayjs(summary.createdAt).format('YYYY-MM-DD')
  )
}

export function getSummariesForSelectedDate(
  previousSummaries: ApiSummary[],
  selectedHistoryDate: string | null
) {
  if (!selectedHistoryDate) return []

  return previousSummaries.filter(
    (summary) =>
      dayjs(summary.createdAt).format('YYYY-MM-DD') === selectedHistoryDate
  )
}

export function getSummaryEntries(
  displayedSummary: ApiSummary | null,
  userEntries: SummaryEntry[]
) {
  if (!displayedSummary) return []

  return userEntries.filter((entry) => {
    const entryDate = dayjs(entry.date)

    return (
      entryDate.isSame(displayedSummary.dateFrom, 'day') ||
      entryDate.isSame(displayedSummary.dateTo, 'day') ||
      (entryDate.isAfter(displayedSummary.dateFrom, 'day') &&
        entryDate.isBefore(displayedSummary.dateTo, 'day'))
    )
  })
}

export function getAverageMetric(
  entries: SummaryEntry[],
  key: 'painLevel' | 'fatigue' | 'mobility' | 'confidence'
) {
  return entries.length
    ? entries.reduce((sum, entry) => sum + (entry[key] ?? 0), 0) / entries.length
    : null
}

export function getSummaryDayProps(
  date: string,
  summaryCreatedDates: string[],
  styles: Record<string, string>
) {
  const hasSummary = summaryCreatedDates.includes(date)

  return {
    disabled: !hasSummary,
    className: hasSummary
      ? styles.summaryHistoryDay
      : styles.summaryHistoryDisabledDay,
  }
}

export function getSelectedClientLabel(
  clientOptions: { value: string; label: string }[],
  effectiveSelectedClientId: string
) {
  return (
    clientOptions.find((option) => option.value === effectiveSelectedClientId)
      ?.label ?? ''
  )
}

export function handleSummaryPreset(
  preset: SummaryPreset,
  setActivePreset: (value: SummaryPreset) => void,
  setFromDate: (value: string) => void,
  setToDate: (value: string) => void
) {
  setActivePreset(preset)

  if (preset === '7d') {
    setFromDate(dayjs().subtract(6, 'day').format('YYYY-MM-DD'))
    setToDate(dayjs().format('YYYY-MM-DD'))
  }

  if (preset === '14d') {
    setFromDate(dayjs().subtract(13, 'day').format('YYYY-MM-DD'))
    setToDate(dayjs().format('YYYY-MM-DD'))
  }

  if (preset === '28d') {
    setFromDate(dayjs().subtract(27, 'day').format('YYYY-MM-DD'))
    setToDate(dayjs().format('YYYY-MM-DD'))
  }

  if (preset === 'month') {
    setFromDate(dayjs().startOf('month').format('YYYY-MM-DD'))
    setToDate(dayjs().endOf('month').format('YYYY-MM-DD'))
  }

  if (preset === 'custom') {
    setActivePreset('custom')
  }
}