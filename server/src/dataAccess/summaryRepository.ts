import { Types } from 'mongoose'
import { SummaryModel } from '../models/Summary'

export const findSummariesByUserId = async (userId: string) => {
  if (!Types.ObjectId.isValid(userId)) {
    return []
  }

  return SummaryModel.find({
    userId: new Types.ObjectId(userId),
  })
    .populate('generatedByUserId', 'firstName lastName')
    .sort({ createdAt: -1 })
    .lean()
}

export const createSummary = async ({
  userId,
  generatedByUserId,
  title,
  dateFrom,
  dateTo,
  summaryText,
  overview,
  trendSnapshot,
  mainIssues,
  functionalProgress,
  responseToActivity,
  exerciseAdherence,
  discussionPoints,
}: {
  userId: string
  generatedByUserId: string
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
}) => {
  return SummaryModel.create({
    userId: new Types.ObjectId(userId),
    generatedByUserId: new Types.ObjectId(generatedByUserId),
    title,
    dateFrom,
    dateTo,
    summaryText,
    overview,
    trendSnapshot,
    mainIssues,
    functionalProgress,
    responseToActivity,
    exerciseAdherence,
    discussionPoints,
  })
}