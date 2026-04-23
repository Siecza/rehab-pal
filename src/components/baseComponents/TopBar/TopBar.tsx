import { Avatar, Box, Group, Menu, Text, UnstyledButton } from "@mantine/core";
import {
  IconChevronDown,
  IconLogout,
  IconSettings,
  IconUser,
} from "@tabler/icons-react";
import { useNavigate } from "react-router-dom";
import { PATHS } from "../../../shared/constants/routes";
import { useAuth } from "../../../shared/hooks/Auth/useAuth";
import { createCurrentUserWellbeingReminder } from "../../../shared/api/notifications";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import NotificationBell from "../../SectionComponents/NotoficationBell/NotificationBell";
import BaseButton from "../BaseButton/BaseButton";
import styles from "./TopBar.module.scss";

type TopBarProps = {
  title: string;
  notificationCount?: number;
};

const getInitials = (fullName: string) => {
  const parts = fullName.trim().split(" ").filter(Boolean).slice(0, 2);

  if (parts.length === 0) return "U";

  return parts.map((part) => part[0]?.toUpperCase() ?? "").join("");
};

export default function TopBar({ title }: TopBarProps) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const userName = user?.fullName ?? "User";
  const userInitials = getInitials(userName);

  const handleLogout = async () => {
    try {
      await logout();
      navigate(PATHS.LOGIN);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const isPatient = user?.roles.includes("patient") ?? false;

  const handleTestWellbeingReminder = async () => {
    try {
      await createCurrentUserWellbeingReminder();

      showAppNotification({
        title: "Test reminder sent",
        message: "Wellbeing reminder was created successfully.",
        color: "green",
      });
    } catch (error) {
      showAppNotification({
        title: "Failed",
        message:
          error instanceof Error
            ? error.message
            : "Failed to create wellbeing reminder",
        color: "red",
      });
    }
  };

  return (
    <Box className={styles.wrapper}>
      <Box className={styles.glow} />

      <Group justify="space-between" align="center" className={styles.inner}>
        <Text className={styles.title}>{title}</Text>

        <Group gap="md" align="center" className={styles.rightGroup}>
          {import.meta.env.DEV && isPatient && (
            <BaseButton
              size="xs"
              variant="light"
              className={styles.testButton}
              onClick={handleTestWellbeingReminder}
            >
              T
            </BaseButton>
          )}

          <NotificationBell />

          <Menu shadow="md" width={220} radius="lg" position="bottom-end">
            <Menu.Target>
              <UnstyledButton className={styles.profileButton}>
                <Avatar radius="xl" size={40} className={styles.avatar}>
                  <Text className={styles.avatarText}>{userInitials}</Text>
                </Avatar>

                <Text className={styles.userName}>{userName}</Text>
                <IconChevronDown size={16} className={styles.chevron} />
              </UnstyledButton>
            </Menu.Target>

            <Menu.Dropdown className={styles.menuDropdown}>
              <Menu.Label>Account</Menu.Label>

              <Menu.Item
                leftSection={<IconUser size={16} />}
                onClick={() => navigate(PATHS.PROFILE)}
              >
                Profile
              </Menu.Item>

              <Menu.Item
                leftSection={<IconSettings size={16} />}
                onClick={() => navigate(PATHS.SETTINGS)}
              >
                Settings
              </Menu.Item>

              <Menu.Divider />

              <Menu.Item
                color="red"
                leftSection={<IconLogout size={16} />}
                onClick={handleLogout}
              >
                Log out
              </Menu.Item>
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Group>
    </Box>
  );
}
