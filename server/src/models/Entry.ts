import dayjs from 'dayjs'
import { Schema, model } from 'mongoose'
import { EntryDocument, EntryMessage } from '../types/entry'

const EntryMessageSchema = new Schema<EntryMessage>(
  {
    sender: {
      type: String,
      enum: ['user', 'assistant'],
      required: true,
    },
    text: {
      type: String,
      required: true,
      trim: true,
    },
    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  { _id: false }
)

const EntrySchema = new Schema<EntryDocument>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    entryDate: {
    type: String,
    required: true,
    default: () => dayjs().format('YYYY-MM-DD'),
    index: true,
    },
    status: {
      type: String,
      enum: ['in_progress', 'completed'],
      required: true,
      default: 'in_progress',
      index: true,
    },
    messages: {
      type: [EntryMessageSchema],
      default: [],
    },
    painLevel: {
      type: Number,
      default: null,
    },
    fatigue: {
      type: Number,
      default: null,
    },
    mobility: {
      type: Number,
      default: null,
    },
    confidence: {
      type: Number,
      default: null,
    },
    notes: {
      type: String,
      default: null,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
)

export const EntryModel = model<EntryDocument>('Entry', EntrySchema)