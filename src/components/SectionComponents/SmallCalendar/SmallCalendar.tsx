import { Box } from '@mantine/core'
import { DatePicker } from '@mantine/dates'
import styles from './SmallCalendar.module.scss'

type SmallCalendarProps = {
  value: string | null
  onChange: (value: string | null) => void
  getDayProps?: (date: string) => { disabled?: boolean; className?: string }
  className?: string
}

export default function SmallCalendar({
  value,
  onChange,
  getDayProps,
  className,
}: SmallCalendarProps) {
  return (
    <Box className={[styles.calendar, className].filter(Boolean).join(' ')}>
      <DatePicker
        value={value}
        onChange={onChange}
        size="md"
        getDayProps={getDayProps}
      />
    </Box>
  )
}