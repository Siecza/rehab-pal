import { Box, Group, Text } from '@mantine/core'
import {
  IconArrowBackUp,
  IconCalendarEvent,
  IconCircleCheck,
  IconMessageCircle,
  IconMoodEmpty,
} from '@tabler/icons-react'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import styles from './EntryEmptyStateCard.module.scss'
import BaseButton from '../../baseComponents/BaseButton/BaseButton'

type EntryEmptyStateCardProps = {
  selectedDateLabel: string
  hasEntry?: boolean
  helperText?: string
  className?: string
  onViewConversation: () => void
  onGoToToday: () => void
  isTodaySelected: boolean
  canViewConversation?: boolean
}

export default function EntryEmptyStateCard({
  selectedDateLabel,
  hasEntry = false,
  helperText,
  className,
  onViewConversation,
  onGoToToday,
  isTodaySelected,
  canViewConversation = false,
}: EntryEmptyStateCardProps) {
  return (
    <SectionCard
      title="Selected Day"
      className={[styles.card, className].filter(Boolean).join(' ')}
    >
      <Box className={styles.content}>
        <Box className={styles.top}>
          <Group gap="sm" className={styles.metaRow}>
            <Box className={styles.iconWrap}>
              <IconCalendarEvent size={18} />
            </Box>
            <Text className={styles.date}>{selectedDateLabel}</Text>
          </Group>

          <Group gap="xs" className={styles.statusRow}>
            <Box
              className={`${styles.statusIcon} ${
                hasEntry ? styles.success : styles.empty
              }`}
            >
              {hasEntry ? (
                <IconCircleCheck size={16} />
              ) : (
                <IconMoodEmpty size={16} />
              )}
            </Box>

            <Text className={styles.statusText}>
              {hasEntry
                ? 'Conversation available for this day'
                : 'No saved conversation for this day'}
            </Text>
          </Group>

          <Text className={styles.helper}>
            {helperText ??
              (hasEntry
                ? 'Open the saved conversation for this date or jump back to today.'
                : 'You can open today’s conversation or jump back to today.')}
          </Text>
        </Box>

        <Group className={styles.actions}>
          <BaseButton
            radius="xl"
            variant="light"
            leftSection={<IconMessageCircle size={16} />}
            onClick={onViewConversation}
            disabled={!canViewConversation}
          >
            View Conversation
          </BaseButton>

          <BaseButton
            radius="xl"
            variant="subtle"
            leftSection={<IconArrowBackUp size={16} />}
            onClick={onGoToToday}
            disabled={isTodaySelected}
          >
            Go to Today
          </BaseButton>
        </Group>
      </Box>
    </SectionCard>
  )
}