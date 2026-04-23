import { DateInput } from "@mantine/dates";
import type { DateInputProps } from "@mantine/dates";
import styles from "./BaseDateInput.module.scss";

type BaseDateInputProps = DateInputProps;

export default function BaseDateInput({
  classNames,
  ...props
}: BaseDateInputProps) {
  return (
    <DateInput
      classNames={{
        input: styles.input,
        label: styles.label,
        description: styles.description,
        error: styles.error,
        calendarHeaderLevel: styles.calendarHeaderLevel,
        weekday: styles.weekday,
        day: styles.day,
        monthCell: styles.monthCell,
        ...classNames,
      }}
      {...props}
    />
  );
}
