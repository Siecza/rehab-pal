import { Types } from "mongoose";
import { RehabNoteModel } from "../models/RehabNote";
import { CreateRehabNoteInput } from "../types/rehabNotes";

export const findRehabNotesByUserId = async (userId: string) => {
  if (!Types.ObjectId.isValid(userId)) {
    return [];
  }

  return RehabNoteModel.find({ userId })
    .sort({ createdAt: -1 })
    .lean();
};

export const createRehabNote = async (input: CreateRehabNoteInput) => {
  if (!Types.ObjectId.isValid(input.userId)) {
    return null;
  }

  if (!Types.ObjectId.isValid(input.authorId)) {
    return null;
  }

  const createdNote = await RehabNoteModel.create({
    userId: input.userId,
    authorId: input.authorId,
    authorName: input.authorName,
    note: input.note.trim(),
  });

  return createdNote.toObject();
};