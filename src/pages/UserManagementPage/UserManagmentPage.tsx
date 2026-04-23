import { Box, Loader, Text } from "@mantine/core";
import { IconPlus, IconSearch } from "@tabler/icons-react";
import { lazy, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { PATHS } from "../../shared/constants/routes";
import {
  mapUsersToRows,
  userTableHeaders,
} from "../../shared/constants/userTable";
import {
  getFilteredUserRows,
  getResultsLabel,
} from "../../shared/functions/UserManagementFunctions/functions";
import { useUserManagement } from "../../shared/hooks/UserManagement/useUserManagement";
import { useAuth } from "../../shared/hooks/Auth/useAuth";
import { DataTable } from "../../components/SectionComponents/DataTable/DataTable";
import type { AddNewUserFormValues } from "../../shared/types";
import PageTransition from "../../components/baseComponents/PageTransition/PageTransition";
import BaseInputField from "../../components/baseComponents/BaseInputField/BaseInputField";
import BaseButton from "../../components/baseComponents/BaseButton/BaseButton";
import BaseSwitch from "../../components/baseComponents/BaseSwitch/BaseSwitch";
import styles from "./UserManagementPage.module.scss";

const AddNewUserModal = lazy(
  () => import("../../components/modals/AddNewUserModal/AddNewUserModal")
);

export default function UserManagementPage() {
  const [search, setSearch] = useState("");
  const [addUserOpened, setAddUserOpened] = useState(false);
  const [hideInactive, setHideInactive] = useState(false);

  const navigate = useNavigate();
  const { user } = useAuth();
  const { users, isLoadingUsers, usersError, createUser } = useUserManagement();

  const rowsData = useMemo(() => mapUsersToRows(users), [users]);

  const filteredRows = useMemo(
    () => getFilteredUserRows(rowsData, search, hideInactive),
    [rowsData, search, hideInactive]
  );

  if (!user?.roles.includes("admin")) {
    return <Navigate to={PATHS.ACCESS_DENIED} replace />;
  }

  return (
    <PageTransition routeKey="user-management">
      <AddNewUserModal
        opened={addUserOpened}
        onClose={() => setAddUserOpened(false)}
        onSave={async (values: AddNewUserFormValues) => {
          await createUser(values);
          setAddUserOpened(false);
        }}
      />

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

          <BaseButton
            onClick={() => setAddUserOpened(true)}
            leftSection={<IconPlus size={16} />}
          >
            Add New User
          </BaseButton>
        </Box>

        <Text className={styles.resultsCount}>
          {getResultsLabel(filteredRows.length, "user")}
        </Text>

        <Box className={`${styles.tableWrapper} surface-card`}>
          {isLoadingUsers ? (
            <Box py="lg">
              <Loader size="sm" />
            </Box>
          ) : usersError ? (
            <Text c="red">{usersError}</Text>
          ) : (
            <DataTable
              headers={userTableHeaders}
              rows={filteredRows}
              emptyMessage="No users found."
              rowClassName={styles.row}
              onRowClick={(row) =>
                navigate(`${PATHS.USER_MANAGEMENT}/${row.id}`)
              }
            />
          )}
        </Box>
      </Box>
    </PageTransition>
  );
}
