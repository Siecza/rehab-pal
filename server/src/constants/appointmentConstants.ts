export const APPOINTMENT_STATUSES = [
    "upcoming",
    "completed",
    "cancelled",
    "rescheduled",
  ] as const;
  
  export type AppointmentStatus = (typeof APPOINTMENT_STATUSES)[number];