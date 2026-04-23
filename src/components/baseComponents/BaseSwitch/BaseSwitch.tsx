import { Box, Switch } from '@mantine/core'
import type { SwitchProps } from '@mantine/core'
import styles from './BaseSwitch.module.scss'

type BaseSwitchProps = SwitchProps

export default function BaseSwitch({
  classNames,
  disabled,
  ...props
}: BaseSwitchProps) {
  return (
    <Box
      className={styles.wrapper}
      data-disabled={disabled ? 'true' : 'false'}
    >
      <Switch
        disabled={disabled}
        classNames={{
          root: styles.root,
          body: styles.body,
          track: styles.track,
          thumb: styles.thumb,
          label: styles.label,
          description: styles.description,
          ...classNames,
        }}
        {...props}
      />
    </Box>
  )
}