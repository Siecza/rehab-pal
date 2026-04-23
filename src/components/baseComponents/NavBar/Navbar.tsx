import { Box, Text } from "@mantine/core";
import { NavLink } from "react-router-dom";
import { useMemo } from "react";
import { useAuth } from "../../../shared/hooks/Auth/useAuth";
import { getNavigationForUser } from "../../../shared/functions/NavigationFunctions/functions";
import logo from "../../../Assets/RehabSmall.png";
import styles from "./Navbar.module.scss";

export function Navbar() {
  const { user } = useAuth();

  const { mainMenuItems, secondaryMenuItems, secondaryTitle } = useMemo(
    () => getNavigationForUser(user),
    [user]
  )

  const renderLinks = (
    items: Array<{
      label: string;
      path: string;
      icon: React.ComponentType<{ className?: string; stroke?: number }>;
    }>
  ) =>
    items.map((item) => {
      const Icon = item.icon;

      return (
        <NavLink
          key={item.label}
          to={item.path}
          className={({ isActive }) =>
            `${styles.link} ${isActive ? styles.linkActive : ""}`
          }
        >
          <Box className={styles.linkInner}>
            <Box className={styles.activeIndicator} />

            <Box className={styles.linkLeft}>
              <Icon className={styles.linkIcon} stroke={1.8} />
              <Text className={styles.linkLabel}>{item.label}</Text>
            </Box>
          </Box>
        </NavLink>
      );
    });

  return (
    <nav className={styles.navbar}>
      <Box className={styles.navbarGlow} />

      <Box className={styles.navbarMain}>
        <Box className={styles.logoBlock}>
          <Box className={styles.logoSection}>
            <Box className={styles.logoCircle}>
              <img src={logo} alt="Rehab Pal" className={styles.logo} />
            </Box>

            <Text className={styles.logoText}>Rehab Pal</Text>
          </Box>

          <Box className={styles.logoDivider} />
        </Box>

        <Box className={styles.links}>{renderLinks(mainMenuItems)}</Box>

        {secondaryMenuItems.length > 0 && (
          <Box className={styles.adminSection}>
            <Box className={styles.sectionDivider} />
            <Text className={styles.sectionTitle}>{secondaryTitle}</Text>
            <Box className={styles.links}>
              {renderLinks(secondaryMenuItems)}
            </Box>
          </Box>
        )}
      </Box>
    </nav>
  );
}
