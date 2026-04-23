import { Box, Text } from '@mantine/core'
import { formatRelativeTime } from './helpers/functions'
import type { ApiNotification } from '../../../shared/types/notifications'
import styles from './NotificationItem.module.scss'

type Props = {
  notification: ApiNotification
  onClick: (notification: ApiNotification) => void
}

export default function NotificationItem({ notification, onClick }: Props) {
  return (
    <Box
      className={`${styles.item} ${
        !notification.isRead ? styles.unread : ''
      }`}
      onClick={() => onClick(notification)}
    >
      <Text className={styles.title}>{notification.title}</Text>
      <Text className={styles.message}>{notification.message}</Text>
      <Text className={styles.time}>
        {formatRelativeTime(notification.createdAt)}
      </Text>
    </Box>
  )
}