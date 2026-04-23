import { Schema, model, Types } from 'mongoose'

export type SummaryDocument = {
  userId: Types.ObjectId
  generatedByUserId: Types.ObjectId
  title: string
  dateFrom: string
  dateTo: string
  createdAt: Date
  updatedAt: Date
  summaryText: string
  overview: string
  trendSnapshot: string
  mainIssues: string
  functionalProgress: string
  responseToActivity: string
  exerciseAdherence: string
  discussionPoints: string
}

const SummarySchema = new Schema<SummaryDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    generatedByUserId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      default: 'Summary Output',
    },
    dateFrom: {
      type: String,
      required: true,
      index: true,
    },
    dateTo: {
      type: String,
      required: true,
      index: true,
    },
    summaryText: {
      type: String,
      required: true,
      trim: true,
    },
    overview: {
      type: String,
      required: true,
      trim: true,
    },
    trendSnapshot: {
      type: String,
      required: true,
      trim: true,
    },
    mainIssues: {
      type: String,
      required: true,
      trim: true,
    },
    functionalProgress: {
      type: String,
      required: true,
      trim: true,
    },
    responseToActivity: {
      type: String,
      required: true,
      trim: true,
    },
    exerciseAdherence: {
      type: String,
      required: true,
      trim: true,
    },
    discussionPoints: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

export const SummaryModel = model<SummaryDocument>('Summary', SummarySchema)