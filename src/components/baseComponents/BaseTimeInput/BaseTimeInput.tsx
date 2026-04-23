import { TimeInput } from "@mantine/dates";
import type { TimeInputProps } from "@mantine/dates";
import styles from "./BaseTimeInput.module.scss";

type BaseTimeInputProps = TimeInputProps;

export default function BaseTimeInput({
  classNames,
  ...props
}: BaseTimeInputProps) {
  return (
    <TimeInput
      classNames={{
        input: styles.input,
        label: styles.label,
        description: styles.description,
        error: styles.error,
        ...classNames,
      }}
      {...props}
    />
  );
}
