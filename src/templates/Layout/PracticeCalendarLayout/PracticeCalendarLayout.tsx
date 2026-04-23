import { PracticeCalendarProvider } from '../../../shared/providers/PracticeCalendarProvider/PracticeCalendarProvider'
import PracticeCalendarPage from '../../../pages/PracticeCalendarPage/PracticeCalendarPage'

export default function PracticeCalendarLayout() {
  return (
    <PracticeCalendarProvider>
      <PracticeCalendarPage />
    </PracticeCalendarProvider>
  )
}