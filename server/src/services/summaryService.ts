import dayjs from 'dayjs'
import { findEntriesByUserId } from '../dataAccess/entryRepository'
import {
  createSummary,
  findSummariesByUserId,
} from '../dataAccess/summaryRepository'
import type { ApiSummary } from '../types/summary'
import { createNotificationForUser } from './notificationService'
import { NOTIFICATION_LINKS } from '../constants/notificationConstants'
import { findUserById } from '../dataAccess/userRepository'

type PopulatedUserLike =
  | {
      _id?: unknown
      firstName?: unknown
      lastName?: unknown
    }
  | string
  | null
  | undefined

const getUserId = (value: PopulatedUserLike) => {
  if (!value) return ''

  if (typeof value === 'string') {
    return value
  }

  if ('_id' in value && value._id) {
    return String(value._id)
  }

  return ''
}

const getUserFullName = (value: PopulatedUserLike) => {
  if (!value || typeof value === 'string') {
    return ''
  }

  const firstName = typeof value.firstName === 'string' ? value.firstName : ''
  const lastName = typeof value.lastName === 'string' ? value.lastName : ''

  return `${firstName} ${lastName}`.trim()
}

const mapSummaryToApi = (summary: {
  _id: unknown
  userId: unknown
  generatedByUserId?: PopulatedUserLike
  title: string
  dateFrom: string
  dateTo: string
  createdAt: Date | string
  summaryText: string
  overview: string
  trendSnapshot: string
  mainIssues: string
  functionalProgress: string
  responseToActivity: string
  exerciseAdherence: string
  discussionPoints: string
}): ApiSummary => {
  return {
    id: String(summary._id),
    userId: String(summary.userId),
    generatedByUserId: summary.generatedByUserId
      ? getUserId(summary.generatedByUserId) || null
      : null,
    generatedByUserName: summary.generatedByUserId
      ? getUserFullName(summary.generatedByUserId) || null
      : null,
    title: summary.title,
    dateFrom: summary.dateFrom,
    dateTo: summary.dateTo,
    createdAt: new Date(summary.createdAt).toISOString(),
    summaryText: summary.summaryText,
    overview: summary.overview,
    trendSnapshot: summary.trendSnapshot,
    mainIssues: summary.mainIssues,
    functionalProgress: summary.functionalProgress,
    responseToActivity: summary.responseToActivity,
    exerciseAdherence: summary.exerciseAdherence,
    discussionPoints: summary.discussionPoints,
  }
}

export const getUserSummaries = async (userId: string) => {
  const summaries = await findSummariesByUserId(userId)
  return summaries.map((summary) => mapSummaryToApi(summary))
}

export const createUserSummary = async (
  summaryUserId: string,
  generatedByUserId: string,
  input: {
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
  }
) => {
  const created = await createSummary({
    userId: summaryUserId,
    generatedByUserId,
    title: input.title,
    dateFrom: input.dateFrom,
    dateTo: input.dateTo,
    summaryText: input.summaryText,
    overview: input.overview,
    trendSnapshot: input.trendSnapshot,
    mainIssues: input.mainIssues,
    functionalProgress: input.functionalProgress,
    responseToActivity: input.responseToActivity,
    exerciseAdherence: input.exerciseAdherence,
    discussionPoints: input.discussionPoints,
  })

  const populatedCreated = await created.populate(
    'generatedByUserId',
    'firstName lastName'
  )

  const mappedSummary = mapSummaryToApi(populatedCreated.toObject())

  if (summaryUserId !== generatedByUserId) {
    await createNotificationForUser({
      userId: summaryUserId,
      type: 'summary_generated',
      title: 'New summary available',
      message: `Your physiotherapist created a summary for ${mappedSummary.dateFrom} to ${mappedSummary.dateTo}.`,
      link: NOTIFICATION_LINKS.summaries,
    })
  } else {
    const summaryUser = await findUserById(summaryUserId)

    if (summaryUser?.physiotherapistId) {
      const physiotherapistId =
        typeof summaryUser.physiotherapistId === 'string'
          ? summaryUser.physiotherapistId
          : String(summaryUser.physiotherapistId)

      await createNotificationForUser({
        userId: physiotherapistId,
        type: 'summary_generated',
        title: 'Client summary generated',
        message: `Your client generated a new summary for ${mappedSummary.dateFrom} to ${mappedSummary.dateTo}.`,
        link: NOTIFICATION_LINKS.summaries,
      })
    }
  }

  return mappedSummary
}

export const getEntriesForRange = async (
  userId: string,
  dateFrom: string,
  dateTo: string
) => {
  const entries = await findEntriesByUserId(userId)

  return entries.filter((entry) => {
    const entryDate = dayjs(entry.entryDate)

    return (
      entryDate.isSame(dateFrom, 'day') ||
      entryDate.isSame(dateTo, 'day') ||
      (entryDate.isAfter(dateFrom, 'day') && entryDate.isBefore(dateTo, 'day'))
    )
  })
}