import { Types } from 'mongoose'
import { EntryModel } from '../models/Entry'
import { EntryMessageSender, EntryStatus } from '../types/entry'

export const findCurrentInProgressEntryByUserId = async (
    userId: string,
    entryDate: string
  ) => {
    if (!Types.ObjectId.isValid(userId)) {
      return null
    }
    return EntryModel.findOne({
        userId: new Types.ObjectId(userId),
        entryDate,
      }).sort({ updatedAt: -1 })
  }

  export const createEntrySession = async (userId: string, entryDate: string) => {
    return EntryModel.create({
      userId: new Types.ObjectId(userId),
      entryDate,
      messages: [],
    })
  }

export const appendMessageToEntry = async (
  entryId: string,
  sender: EntryMessageSender,
  text: string
) => {
  if (!Types.ObjectId.isValid(entryId)) {
    return null
  }

  return EntryModel.findByIdAndUpdate(
    new Types.ObjectId(entryId),
    {
      $push: {
        messages: {
          sender,
          text,
          createdAt: new Date(),
        },
      },
    },
    { returnDocument: 'after' }
  )
}

export const updateEntryStructuredFields = async (
  entryId: string,
  values: {
    painLevel?: number | null
    fatigue?: number | null
    mobility?: number | null
    confidence?: number | null
    notes?: string | null
    status?: EntryStatus
  }
) => {
  if (!Types.ObjectId.isValid(entryId)) {
    return null
  }

  return EntryModel.findByIdAndUpdate(
    new Types.ObjectId(entryId),
    {
      $set: {
        ...(values.painLevel !== undefined ? { painLevel: values.painLevel } : {}),
        ...(values.fatigue !== undefined ? { fatigue: values.fatigue } : {}),
        ...(values.mobility !== undefined ? { mobility: values.mobility } : {}),
        ...(values.confidence !== undefined ? { confidence: values.confidence } : {}),
        ...(values.notes !== undefined ? { notes: values.notes } : {}),
        ...(values.status ? { status: values.status } : {}),
      },
    },
    { returnDocument: 'after' }
  )
}

export const findEntriesByUserId = async (userId: string) => {
    if (!Types.ObjectId.isValid(userId)) {
      return []
    }
  
    return EntryModel.find({
      userId: new Types.ObjectId(userId),
    })
      .sort({ entryDate: -1, updatedAt: -1 })
      .lean()
  }
  
  export const findEntryByDate = async (userId: string, entryDate: string) => {
    if (!Types.ObjectId.isValid(userId)) {
      return null
    }
  
    return EntryModel.findOne({
      userId: new Types.ObjectId(userId),
      entryDate,
    }).lean()
  }

  export const completeEntryById = async (entryId: string) => {
    if (!Types.ObjectId.isValid(entryId)) {
      return null
    }
  
    return EntryModel.findByIdAndUpdate(
      new Types.ObjectId(entryId),
      {
        $set: {
          status: 'completed',
        },
      },
      { returnDocument: 'after' }
    )
  }