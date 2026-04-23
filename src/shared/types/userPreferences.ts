import type { ThemeMode } from "../../../server/src/constants/userConstants"

export type UserPreferences = {
  id: string
  userId: string
  wellbeingRemindersEnabled: boolean
  reminderWindowFrom: string
  reminderWindowTo: string
  appointmentNotifications: boolean
}

export type UserSettingsFormValues = {
  themeMode: ThemeMode
  reduceMotion: boolean
  largerText: boolean
  highContrastMode: boolean
  largerTapTargets: boolean
  doNotDisturb: boolean
}