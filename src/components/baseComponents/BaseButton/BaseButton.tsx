import { Button } from '@mantine/core'
import type { ButtonProps, ElementProps } from '@mantine/core'
import styles from './BaseButton.module.scss'

type BaseButtonProps = ButtonProps &
  ElementProps<'button', keyof ButtonProps>

export default function BaseButton({
  className,
  ...props
}: BaseButtonProps) {
  return (
    <Button
      radius="xl"
      variant="filled"
      className={[styles.button, className].filter(Boolean).join(' ')}
      {...props}
    />
  )
}