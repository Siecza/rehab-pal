import { notifications } from "@mantine/notifications";
import type { ShowAppNotificationInput } from "../../types/notifications";

const shouldSuppressAppNotification = () => {
  const root = document.documentElement;
  return root.hasAttribute("data-do-not-disturb");
};

export const showAppNotification = ({
  title,
  message,
  color = "blue",
  autoClose = 4000,
  withBorder = true,
}: ShowAppNotificationInput) => {
  if (shouldSuppressAppNotification()) {
    return;
  }

  notifications.show({
    title,
    message,
    color,
    autoClose,
    withBorder,
  });
};
