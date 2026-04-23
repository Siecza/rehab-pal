import { Box, Group, Text, UnstyledButton } from '@mantine/core'
import { IconPlus } from '@tabler/icons-react'
import styles from './StartEntryCard.module.scss'

type StartEntryCardProps = {
  label: string
  compact?: boolean
  onClick?: () => void
}

export default function StartEntryCard({
  label,
  compact = false,
  onClick,
}: StartEntryCardProps) {
  return (
      <UnstyledButton
        type="button"
        onClick={onClick}
        className={styles.button}
      >
        <Box className={styles.wrapper}>
          <Group
            justify="center"
            align="center"
            gap="md"
            className={styles.content}
            wrap="nowrap"
          >
            <Box
              className={styles.iconButton}
              aria-hidden="true"
            >
              <IconPlus size={compact ? 22 : 28} stroke={2.2} />
            </Box>

            <Text className={styles.label}>{label}</Text>
          </Group>
        </Box>
      </UnstyledButton>
  )
}