export type CalendarMode = 'single' | 'range'

export type CalendarSize = 'sm' | 'md' | 'lg' | 'xlg'

export type CalendarMarkerStatus =
  | 'entry'
  | 'completed'
  | 'upcoming'
  | 'cancelled'
  | 'rescheduled'

export type CalendarMarker = {
  date: string
  status: CalendarMarkerStatus
}