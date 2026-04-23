import { NumberInput } from "@mantine/core";
import type { NumberInputProps } from "@mantine/core";
import styles from "./BaseNumberInput.module.scss";

type BaseNumberInputProps = NumberInputProps;

export default function BaseNumberInput({
  classNames,
  ...props
}: BaseNumberInputProps) {
  return (
    <NumberInput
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
