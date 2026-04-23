import { z } from "zod";

export const addEntryMessageSchema = z.object({
  sender: z.enum(["user", "assistant"]),
  text: z
    .string()
    .trim()
    .min(1, "Message text is required")
    .max(2000, "Message is too long"),
});

export const updateEntrySessionSchema = z.object({
  painLevel: z.number().min(0).max(10).nullable().optional(),
  fatigue: z.number().min(0).max(10).nullable().optional(),
  mobility: z.number().min(0).max(10).nullable().optional(),
  confidence: z.number().min(0).max(10).nullable().optional(),
  notes: z.string().trim().nullable().optional(),
  status: z.enum(["in_progress", "completed"]).optional(),
});

export const entryAiReplySchema = z.object({
  messages: z
    .array(z.string().trim().min(1))
    .min(1, "At least one message is required"),
});

export const getEntriesQuerySchema = z.object({
  userId: z.string().trim().optional(),
});

export const getEntryByDateParamsSchema = z.object({
  date: z.string().min(1, "Date is required"),
});

export type AddEntryMessageSchema = z.infer<typeof addEntryMessageSchema>;
export type UpdateEntrySessionSchema = z.infer<typeof updateEntrySessionSchema>;
export type EntryAiReplySchema = z.infer<typeof entryAiReplySchema>;
