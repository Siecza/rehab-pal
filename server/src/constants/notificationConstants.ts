export const NOTIFICATION_TYPES = [
  "ai_reminder",
  "summary_generated",
  "client_summary_generated",
  "appointment_reminder",
  "appointment_created",
  "appointment_updated",
  "appointment_cancelled",
  "settings_updated",
  "system",
] as const;

export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

export const NOTIFICATION_LINKS = {
  entries: "/entries",
  summaries: "/summaries",
  appointments: "/appointments",
  settings: "/settings",
} as const;
