import { z } from "zod";

export const notificationIdParamsSchema = z.object({
  id: z.string().trim().min(1, "Notification id is required"),
});
