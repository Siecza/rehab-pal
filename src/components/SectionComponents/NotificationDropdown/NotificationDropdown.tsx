import { Box, Group, Stack, Text } from "@mantine/core";
import type { ApiNotification } from "../../../shared/types/notifications";
import NotificationItem from "../NotificationItem/NotificationItem";
import styles from "./NotificationDropdown.module.scss";

type Props = {
  notifications: ApiNotification[];
  onNotificationClick: (notification: ApiNotification) => void;
  onClearAll: () => void;
};

export default function NotificationsDropdown({
  notifications,
  onNotificationClick,
  onClearAll,
}: Props) {
  return (
    <Box className={styles.dropdown}>
      <Group justify="space-between" className={styles.header}>
        <Text fw={600} c="var(--color-text-primary)">
          Notifications
        </Text>
        <Text className={styles.clear} onClick={onClearAll}>
          Clear all
        </Text>
      </Group>

      {notifications.length === 0 ? (
        <Text className={styles.empty}>No notifications</Text>
      ) : (
        <Stack gap="xs">
          {notifications.map((notification) => (
            <NotificationItem
              key={notification.id}
              notification={notification}
              onClick={onNotificationClick}
            />
          ))}
        </Stack>
      )}
    </Box>
  );
}
