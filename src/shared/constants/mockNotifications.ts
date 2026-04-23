import type { AppNotification } from "../types/notifications";

export const mockNotifications: AppNotification[] = [
  {
    id: '1',
    type: 'ai_reminder',
    title: 'Daily check-in',
    message: 'How are you feeling today? Add your daily entry.',
    createdAt: new Date().toISOString(),
    isRead: false,
    link: '/entries',
  },
  {
    id: '2',
    type: 'summary_generated',
    title: 'New summary ready',
    message: 'Your latest recovery summary is now available.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
    isRead: false,
    link: '/summaries',
  },
  {
    id: '3',
    type: 'appointment_reminder',
    title: 'Upcoming appointment',
    message: 'You have an appointment tomorrow at 10:00.',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    isRead: true,
    link: '/appointments',
  },
]