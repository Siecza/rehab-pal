import { z } from "zod";

export const rehabNoteUserIdParamsSchema = z.object({
  id: z.string().trim().min(1, "User id is required"),
});

export const createRehabNoteSchema = z.object({
  note: z
    .string()
    .trim()
    .min(1, "Note is required")
    .max(2000, "Note is too long"),
});

export type CreateRehabNoteSchema = z.infer<typeof createRehabNoteSchema>;