import { z } from "zod";

export const getEntryAiReplySchema = z.object({
  messages: z
    .array(z.string().trim().min(1, "Message cannot be empty"))
    .min(1, "At least one message is required"),
});

export type GetEntryAiReplySchema = z.infer<typeof getEntryAiReplySchema>;