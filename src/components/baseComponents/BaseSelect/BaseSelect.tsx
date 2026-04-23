import { Select } from "@mantine/core";
import type { SelectProps } from "@mantine/core";
import styles from "./BaseSelect.module.scss";

type BaseSelectProps = SelectProps;

export default function BaseSelect({ classNames, ...props }: BaseSelectProps) {
  return (
    <Select
      classNames={{
        input: styles.input,
        label: styles.label,
        description: styles.description,
        error: styles.error,
        dropdown: styles.dropdown,
        option: styles.option,
        ...classNames,
      }}
      {...props}
    />
  );
}
