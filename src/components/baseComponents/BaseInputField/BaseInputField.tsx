import { TextInput } from '@mantine/core'
import type { TextInputProps } from '@mantine/core'
import styles from './BaseInputField.module.scss'

type BaseInputFieldProps = TextInputProps

export default function BaseInputField({
  classNames,
  ...props
}: BaseInputFieldProps) {
  return (
    <TextInput
      classNames={{
        input: styles.input,
        label: styles.label,
        description: styles.description,
        error: styles.error,
        ...classNames,
      }}
      {...props}
    />
  )
}