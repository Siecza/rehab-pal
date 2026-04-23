import dayjs from 'dayjs'
import type { ApiEntry } from '../../../shared/types/entry'
import type { ApiSummary } from '../../../shared/types/summary'
import type { ApiAppointment } from '../../../shared/types/appointment'

export function isMeaningfulEntry(entry: ApiEntry) {
  const hasStructuredData =
    entry.painLevel !== null ||
    entry.fatigue !== null ||
    entry.mobility !== null ||
    entry.confidence !== null

  const hasNotes = Boolean(entry.notes?.trim())

  const hasUserMessage = entry.messages.some(
    (message) => message.sender === 'user' && message.text.trim()
  )

  return hasStructuredData || hasNotes || hasUserMessage
}

export function getSortedEntries(entries: ApiEntry[]) {
  return [...entries].sort(
    (a, b) => dayjs(b.entryDate).valueOf() - dayjs(a.entryDate).valueOf()
  )
}

export function getLatestMeaningfulEntry(entries: ApiEntry[]) {
  return getSortedEntries(entries).find(isMeaningfulEntry) ?? null
}

export function getSortedSummaries(summaries: ApiSummary[]) {
  return [...summaries].sort(
    (a, b) => dayjs(b.createdAt).valueOf() - dayjs(a.createdAt).valueOf()
  )
}

export function getLatestSummary(summaries: ApiSummary[]) {
  return getSortedSummaries(summaries)[0] ?? null
}

export function getSummaryEntries(entries: ApiEntry[], summary: ApiSummary | null) {
  if (!summary) return []

  return entries.filter((entry) => {
    const entryDate = dayjs(entry.entryDate).valueOf()
    const fromDate = dayjs(summary.dateFrom).startOf('day').valueOf()
    const toDate = dayjs(summary.dateTo).endOf('day').valueOf()

    return entryDate >= fromDate && entryDate <= toDate
  })
}

export function getNextAppointment(appointments: ApiAppointment[]) {
  const now = dayjs()

  return (
    [...appointments]
      .filter((appointment) => {
        const appointmentDate = dayjs(
          `${appointment.date} ${appointment.time}`,
          'YYYY-MM-DD HH:mm'
        )

        return (
          (appointment.status === 'upcoming' ||
            appointment.status === 'rescheduled') &&
          appointmentDate.isAfter(now)
        )
      })
      .sort((a, b) => {
        const aDate = dayjs(`${a.date} ${a.time}`, 'YYYY-MM-DD HH:mm').valueOf()
        const bDate = dayjs(`${b.date} ${b.time}`, 'YYYY-MM-DD HH:mm').valueOf()
        return aDate - bDate
      })[0] ?? null
  )
}

export function getDashboardTrendData(entries: ApiEntry[]) {
  return [...entries]
    .filter(
      (entry) =>
        entry.painLevel !== null ||
        entry.fatigue !== null ||
        entry.mobility !== null ||
        entry.confidence !== null
    )
    .sort((a, b) => dayjs(a.entryDate).valueOf() - dayjs(b.entryDate).valueOf())
    .map((entry) => ({
      rawDate: entry.entryDate,
      date: dayjs(entry.entryDate).format('D MMM'),
      pain: entry.painLevel,
      fatigue: entry.fatigue,
      mobility: entry.mobility,
      confidence: entry.confidence,
    }))
}