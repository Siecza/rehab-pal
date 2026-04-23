import { Box, Popover, Text } from "@mantine/core";
import { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../../shared/hooks/Auth/useAuth";
import { getBottomNavigationForUser } from "../../../shared/functions/NavigationFunctions/functions";
import styles from "./BottomNav.module.scss";

export default function BottomNav() {
  const [moreOpened, setMoreOpened] = useState(false);
  const { user } = useAuth();

  const { mainMenuItems, moreMenuItems } = useMemo(
    () => getBottomNavigationForUser(user),
    [user]
  );

  return (
    <nav className={styles.bottomNav}>
      {mainMenuItems.map((item) => {
        const Icon = item.icon;
        const isMoreButton = item.path === "#more";
        const isMoreActive = isMoreButton && moreOpened;

        if (isMoreButton) {
          return (
            <Popover
              key={item.label}
              opened={moreOpened}
              onChange={setMoreOpened}
              position="top"
              withArrow
              shadow="md"
              width={220}
              offset={10}
            >
              <Popover.Target>
                <button
                  type="button"
                  className={`${styles.moreButton} ${
                    isMoreActive ? styles.linkActive : ""
                  }`}
                  onClick={() => setMoreOpened((opened) => !opened)}
                >
                  <Icon className={styles.icon} stroke={1.8} />
                  <Text className={styles.label}>{item.label}</Text>
                </button>
              </Popover.Target>

              <Popover.Dropdown className={styles.popoverDropdown}>
                <Box className={styles.moreLinks}>
                  {moreMenuItems.map((moreItem) => {
                    const MoreIcon = moreItem.icon;

                    return (
                      <NavLink
                        key={moreItem.label}
                        to={moreItem.path}
                        className={({ isActive }) =>
                          `${styles.drawerLink} ${
                            isActive ? styles.drawerLinkActive : ""
                          }`
                        }
                        onClick={() => setMoreOpened(false)}
                      >
                        <MoreIcon className={styles.drawerIcon} stroke={1.8} />
                        <Text className={styles.drawerLabel}>
                          {moreItem.label}
                        </Text>
                      </NavLink>
                    );
                  })}
                </Box>
              </Popover.Dropdown>
            </Popover>
          );
        }

        return (
          <NavLink
            key={item.label}
            to={item.path}
            className={({ isActive }) =>
              `${styles.link} ${isActive ? styles.linkActive : ""}`
            }
            onClick={() => setMoreOpened(false)}
          >
            <Icon className={styles.icon} stroke={1.8} />
            <Text className={styles.label}>{item.label}</Text>
          </NavLink>
        );
      })}
    </nav>
  );
}
