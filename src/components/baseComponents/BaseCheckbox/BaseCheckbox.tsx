import { Checkbox } from "@mantine/core";
import type { CheckboxProps } from "@mantine/core";
import styles from "./BaseCheckbox.module.scss";

type BaseCheckboxProps = CheckboxProps;

export default function BaseCheckbox({
  classNames,
  ...props
}: BaseCheckboxProps) {
  return (
    <Checkbox
      classNames={{
        root: styles.root,
        body: styles.body,
        input: styles.input,
        icon: styles.icon,
        label: styles.label,
        description: styles.description,
        error: styles.error,
        ...classNames,
      }}
      {...props}
    />
  );
}
