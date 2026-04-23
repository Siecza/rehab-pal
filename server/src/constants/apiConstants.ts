export const API_MESSAGES = {
  UNAUTHORISED: "Unauthorised",
  FORBIDDEN: "Forbidden",
  VALIDATION_FAILED: "Validation failed",

  USER_NOT_FOUND: "User not found",
  ENTRY_NOT_FOUND: "Entry not found",
  APPOINTMENT_NOT_FOUND: "Appointment not found",
  NOTIFICATION_NOT_FOUND: "Notification not found",

  INVALID_USER_ID: "Invalid user id",
  INVALID_REHAB_NOTE: "Invalid rehab note",
  UNKNOWN_USER: "Unknown user",

  EMAIL_ALREADY_EXISTS: "A user with this email already exists.",
} as const;

export const API_ERRORS = {
  FETCH_CURRENT_ENTRY_FAILED: "Failed to fetch current entry session",
  FETCH_ENTRIES_FAILED: "Failed to fetch entries",
  FETCH_ENTRY_FAILED: "Failed to fetch entry",
  ADD_ENTRY_MESSAGE_FAILED: "Failed to add entry message",
  UPDATE_ENTRY_SESSION_FAILED: "Failed to update entry session",
  COMPLETE_ENTRY_SESSION_FAILED: "Failed to complete entry session",

  GENERATE_AI_REPLY_FAILED: "Failed to generate AI reply",

  FETCH_APPOINTMENTS_FAILED: "Failed to fetch appointments",
  CREATE_APPOINTMENT_FAILED: "Failed to create appointment",
  COMPLETE_APPOINTMENT_SESSION_FAILED: "Failed to complete appointment session",
  UPDATE_APPOINTMENT_FAILED: "Failed to update appointment",
  CANCEL_APPOINTMENT_FAILED: "Failed to cancel appointment",
  RESCHEDULE_APPOINTMENT_FAILED: "Failed to reschedule appointment",
  FETCH_PRACTICE_APPOINTMENTS_FAILED: "Failed to fetch practice appointments",
  COMPLETE_APPOINTMENT_FAILED: "Failed to complete appointment",

  FETCH_NOTIFICATIONS_FAILED: "Failed to fetch notifications",
  FETCH_UNREAD_NOTIFICATION_COUNT_FAILED:
    "Failed to fetch unread notification count",
  MARK_NOTIFICATION_AS_READ_FAILED: "Failed to mark notification as read",
  CLEAR_NOTIFICATIONS_FAILED: "Failed to clear notifications",
  CREATE_WELLBEING_REMINDER_FAILED: "Failed to create wellbeing reminder",

  FETCH_REHAB_NOTES_FAILED: "Failed to fetch rehab notes",
  CREATE_REHAB_NOTE_FAILED: "Failed to create rehab note",

  FETCH_SUMMARIES_FAILED: "Failed to fetch summaries",
  CREATE_SUMMARY_FAILED: "Failed to create summary",
  GENERATE_SUMMARY_FAILED: "Failed to generate summary",

  FETCH_PHYSIOTHERAPISTS_FAILED: "Failed to fetch physiotherapists",
  FETCH_CLIENTS_FAILED: "Failed to fetch clients",
  FETCH_USER_FAILED: "Failed to fetch user",
  CREATE_USER_FAILED: "Failed to create user",
  FETCH_CURRENT_USER_FAILED: "Failed to fetch current user",
  USER_UPDATE_FAILED: "Failed to update user",
} as const;
