import {
  IconCalendarEvent,
  IconClipboardText,
  IconFileAnalytics,
  IconHome,
  IconSettings,
  IconUser,
  IconUsers,
} from '@tabler/icons-react'
import { IconDots } from '@tabler/icons-react'
import { PATHS } from './routes'

export const CLIENT_NAVBAR_DATA = [
  { label: 'Dashboard', path: PATHS.DASHBOARD, icon: IconHome },
  { label: 'Entries', path: PATHS.ENTRIES, icon: IconClipboardText },
  { label: 'Summaries', path: PATHS.SUMMARIES, icon: IconFileAnalytics },
  { label: 'Appointments', path: PATHS.APPOINTMENTS, icon: IconCalendarEvent },
  { label: 'Profile', path: PATHS.PROFILE, icon: IconUser },
  { label: 'Settings', path: PATHS.SETTINGS, icon: IconSettings },
]

export const PHYSIO_NAVBAR_DATA = [
  { label: 'Dashboard', path: PATHS.PHYSIO_DASHBOARD, icon: IconHome },
  { label: 'Summaries', path: PATHS.SUMMARIES, icon: IconFileAnalytics },
  { label: 'Appointments', path: PATHS.APPOINTMENTS, icon: IconCalendarEvent },
  { label: 'Profile', path: PATHS.PROFILE, icon: IconUser },
  { label: 'Settings', path: PATHS.SETTINGS, icon: IconSettings },
]

export const PHYSIO_ADMIN_NAVBAR_DATA = [
  { label: 'Dashboard', path: PATHS.PHYSIO_DASHBOARD, icon: IconHome },
  { label: 'Summaries', path: PATHS.SUMMARIES, icon: IconFileAnalytics },
  { label: 'Appointments', path: PATHS.APPOINTMENTS, icon: IconCalendarEvent },
  { label: 'Profile', path: PATHS.PROFILE, icon: IconUser },
  { label: 'Settings', path: PATHS.SETTINGS, icon: IconSettings },
]

export const ADMIN_MAIN_NAVBAR_DATA = [
  { label: 'Profile', path: PATHS.PROFILE, icon: IconUser },
  { label: 'Settings', path: PATHS.SETTINGS, icon: IconSettings },
]

export const PHYSIO_SECONDARY_NAVBAR_DATA = [
  { label: 'Client Management', path: PATHS.CLIENT_MANAGEMENT, icon: IconUsers },
  { label: 'Practice Calendar', path: PATHS.PRACTICE_CALENDAR, icon: IconCalendarEvent },
]

export const PHYSIO_ADMIN_SECONDARY_NAVBAR_DATA = [
  { label: 'Client Management', path: PATHS.CLIENT_MANAGEMENT, icon: IconUsers },
  { label: 'User Management', path: PATHS.USER_MANAGEMENT, icon: IconUsers },
  { label: 'Practice Calendar', path: PATHS.PRACTICE_CALENDAR, icon: IconCalendarEvent },
]

export const ADMIN_NAVBAR_DATA = [
  { label: 'User Management', path: PATHS.USER_MANAGEMENT, icon: IconUsers },
  { label: 'Practice Calendar', path: PATHS.PRACTICE_CALENDAR, icon: IconCalendarEvent },
]

export const CLIENT_BOTTOM_NAV = [
  { label: 'Dashboard', path: PATHS.DASHBOARD, icon: IconHome },
  { label: 'Entries', path: PATHS.ENTRIES, icon: IconClipboardText },
  { label: 'Summaries', path: PATHS.SUMMARIES, icon: IconFileAnalytics },
  { label: 'Appointments', path: PATHS.APPOINTMENTS, icon: IconCalendarEvent },
  { label: 'More', path: '#more', icon: IconDots },
]

export const CLIENT_BOTTOM_NAV_MORE = [
  { label: 'Profile', path: PATHS.PROFILE, icon: IconUser },
  { label: 'Settings', path: PATHS.SETTINGS, icon: IconSettings },
]

export const PHYSIO_BOTTOM_NAV = [
  { label: 'Dashboard', path: PATHS.PHYSIO_DASHBOARD, icon: IconHome },
  { label: 'Summaries', path: PATHS.SUMMARIES, icon: IconFileAnalytics },
  { label: 'Appointments', path: PATHS.APPOINTMENTS, icon: IconCalendarEvent },
  { label: 'Clients', path: PATHS.CLIENT_MANAGEMENT, icon: IconUsers },
  { label: 'More', path: '#more', icon: IconDots },
]

export const PHYSIO_BOTTOM_NAV_MORE = [
  { label: 'Profile', path: PATHS.PROFILE, icon: IconUser },
  { label: 'Settings', path: PATHS.SETTINGS, icon: IconSettings },
  { label: 'Practice Calendar', path: PATHS.PRACTICE_CALENDAR, icon: IconCalendarEvent },
]

export const PHYSIO_ADMIN_BOTTOM_NAV = [
  { label: 'Dashboard', path: PATHS.PHYSIO_DASHBOARD, icon: IconHome },
  { label: 'Summaries', path: PATHS.SUMMARIES, icon: IconFileAnalytics },
  { label: 'Appointments', path: PATHS.APPOINTMENTS, icon: IconCalendarEvent },
  { label: 'Clients', path: PATHS.CLIENT_MANAGEMENT, icon: IconUsers },
  { label: 'More', path: '#more', icon: IconDots },
]

export const PHYSIO_ADMIN_BOTTOM_NAV_MORE = [
  { label: 'Profile', path: PATHS.PROFILE, icon: IconUser },
  { label: 'Settings', path: PATHS.SETTINGS, icon: IconSettings },
  { label: 'User Management', path: PATHS.USER_MANAGEMENT, icon: IconUsers },
  { label: 'Practice Calendar', path: PATHS.PRACTICE_CALENDAR, icon: IconCalendarEvent },
]

export const ADMIN_BOTTOM_NAV = [
  { label: 'Profile', path: PATHS.PROFILE, icon: IconUser },
  { label: 'Settings', path: PATHS.SETTINGS, icon: IconSettings },
  { label: 'Users', path: PATHS.USER_MANAGEMENT, icon: IconUsers },
  { label: 'Calendar', path: PATHS.PRACTICE_CALENDAR, icon: IconCalendarEvent },
]