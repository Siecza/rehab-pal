import { useEffect, useMemo, useState } from "react";
import { Box, Loader, Text } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import { Navigate, useNavigate } from "react-router-dom";
import { PATHS } from "../../shared/constants/routes";
import { DataTable } from "../../components/SectionComponents/DataTable/DataTable";
import { useUserManagement } from "../../shared/hooks/UserManagement/useUserManagement";
import { useAuth } from "../../shared/hooks/Auth/useAuth";
import {
  mapUsersToRows,
  userTableHeaders,
} from "../../shared/constants/userTable";
import {
  getClientResultsLabel,
  getFilteredUserRows,
} from "../../shared/functions/UserManagementFunctions/functions";
import BaseInputField from "../../components/baseComponents/BaseInputField/BaseInputField";
import BaseSwitch from "../../components/baseComponents/BaseSwitch/BaseSwitch";
import PageTransition from "../../components/baseComponents/PageTransition/PageTransition";
import styles from "./ClientManagementPage.module.scss";

export default function ClientManagementPage() {
  const [search, setSearch] = useState("");
  const [hideInactive, setHideInactive] = useState(false);

  const navigate = useNavigate();
  const { user } = useAuth();
  const { clients, isLoadingClients, clientsError, refreshClients } =
    useUserManagement();

  useEffect(() => {
    void refreshClients();
  }, [refreshClients]);

  const rowsData = useMemo(() => mapUsersToRows(clients), [clients]);

  const filteredRows = useMemo(
    () => getFilteredUserRows(rowsData, search, hideInactive),
    [rowsData, search, hideInactive]
  );

  if (!user?.roles.includes("physio")) {
    return <Navigate to={PATHS.ACCESS_DENIED} replace />;
  }

  return (
    <PageTransition routeKey="client-management">
      <Box className={styles.wrapper}>
        <Box className={styles.toolbar}>
          <Box className={styles.toolbarLeft}>
            <BaseInputField
              placeholder="Search by name or email"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              leftSection={<IconSearch size={16} />}
              className={styles.search}
            />

            <BaseSwitch
              checked={hideInactive}
              onChange={(event) => setHideInactive(event.currentTarget.checked)}
              label="Hide inactive accounts"
            />
          </Box>
        </Box>

        <Text className={styles.resultsCount}>
          {getClientResultsLabel(filteredRows.length)}
        </Text>

        <Box className={`${styles.tableWrapper} surface-card`}>
          {isLoadingClients ? (
            <Box py="lg">
              <Loader size="sm" />
            </Box>
          ) : clientsError ? (
            <Text c="red">{clientsError}</Text>
          ) : (
            <DataTable
              headers={userTableHeaders}
              rows={filteredRows}
              emptyMessage="No clients found."
              rowClassName={styles.row}
              onRowClick={(row) => navigate(`/client-management/${row.id}`)}
            />
          )}
        </Box>
      </Box>
    </PageTransition>
  );
}
