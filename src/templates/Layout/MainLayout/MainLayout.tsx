import { Box } from "@mantine/core";
import { Outlet, useLocation } from "react-router-dom";
import { PAGE_TITLES, PATHS } from "../../../shared/constants/routes";
import { Navbar } from "../../../components/baseComponents/NavBar/Navbar";
import TopBar from "../../../components/baseComponents/TopBar/TopBar";
import BottomNav from "../../../components/baseComponents/BottomNav/BottomNav";
import styles from "./MainLayout.module.scss";

export default function MainLayout() {
  const location = useLocation();

  const pageTitle =
    PAGE_TITLES[location.pathname] ?? PAGE_TITLES[PATHS.DASHBOARD];

  return (
    <Box className={styles.layout}>
      <aside className={styles.sidebar}>
        <Navbar />
      </aside>

      <main className={styles.main}>
        <TopBar title={pageTitle} notificationCount={2} />

        <Box className={styles.content}>
          <Outlet />
        </Box>
      </main>

      <BottomNav />
    </Box>
  );
}
