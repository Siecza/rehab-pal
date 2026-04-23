import { useContext } from 'react'
import { PracticeCalendarContext } from './PracticeCalendarContext'

export const usePracticeCalendar = () => {
  const ctx = useContext(PracticeCalendarContext)

  if (!ctx) {
    throw new Error(
      'usePracticeCalendar must be used within PracticeCalendarProvider'
    )
  }

  return ctx
}