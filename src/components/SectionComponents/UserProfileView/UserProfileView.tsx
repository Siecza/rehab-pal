import { Box, Grid, Stack } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { lazy } from "react";
import {
  IconEdit,
  IconKey,
  IconNotes,
  IconSettings,
} from "@tabler/icons-react";
import type {
  AccountFormValues,
  ChangePasswordFormValues,
  PersonalInfoFormValues,
  PhysiotherapistOption,
} from "../../../shared/types/user";
import type {
  UserProfilePermissions,
  UserProfileViewData,
  UserPreferencesViewValues,
} from "../../../shared/types/profile";
import {
  getAccountItems,
  getPreferencesItems,
  getRehabItems,
  getSelectedPhysioLabel,
} from "./helpers/functions";
import type { RehabFormValues } from "../../../shared/types/rehab";
import PageTransition from "../../baseComponents/PageTransition/PageTransition";
import BaseButton from "../../baseComponents/BaseButton/BaseButton";
import ProfileDetailsCard from "../ProfileDetailsCard/ProfileDetailsCard";
import ProfileHeaderCard from "../ProfileHeaderCard/ProfileHeaderCard";
import styles from "./UserProfileView.module.scss";

export const ChangePasswordModal = lazy(
  () => import("../../modals/ChangePasswordModal/ChangePasswordModal")
);
export const EditProfileModal = lazy(
  () => import("../../modals/EditProfileModal/EditProfileModal")
);
export const EditRehabInfoModal = lazy(
  () => import("../../modals/EditRehabInfoModal/EditRehabInfoModal")
);
export const InjuryHistoryModal = lazy(
  () => import("../../modals/InjuryHistoryModal/InjuryHistoryModal")
);
export const PreferencesModal = lazy(
  () => import("../../modals/PreferencesModal/PreferencesModal")
);
export const EditAccountModal = lazy(
  () => import("../../modals/EditAccountModal/EditAccountModal")
);

type UserProfileViewProps = {
  profile: UserProfileViewData;
  permissions: UserProfilePermissions;
  physiotherapistOptions?: PhysiotherapistOption[];
  onOpenRehabModal?: () => Promise<unknown> | void;
  onSavePersonalInfo?: (values: PersonalInfoFormValues) => Promise<void> | void;
  onSavePreferences?: (
    values: UserPreferencesViewValues
  ) => Promise<void> | void;
  onSaveRehabInfo?: (values: RehabFormValues) => Promise<void> | void;
  onSaveAccountInfo?: (values: AccountFormValues) => Promise<void> | void;
  onChangePassword?: (values: ChangePasswordFormValues) => Promise<void> | void;
};

export default function UserProfileView({
  profile,
  permissions,
  physiotherapistOptions = [],
  onOpenRehabModal,
  onSavePersonalInfo,
  onSavePreferences,
  onSaveRehabInfo,
  onSaveAccountInfo,
  onChangePassword,
}: UserProfileViewProps) {
  const [editOpened, { open: openEdit, close: closeEdit }] =
    useDisclosure(false);
  const [
    preferencesOpened,
    { open: openPreferences, close: closePreferences },
  ] = useDisclosure(false);
  const [rehabOpened, { open: openRehab, close: closeRehab }] =
    useDisclosure(false);
  const [
    injuryHistoryOpened,
    { open: openInjuryHistory, close: closeInjuryHistory },
  ] = useDisclosure(false);
  const [accountOpened, { open: openAccount, close: closeAccount }] =
    useDisclosure(false);
  const [passwordOpened, { open: openPassword, close: closePassword }] =
    useDisclosure(false);

  const preferencesValues = profile.preferences.values;
  const rehabInfo = profile.rehabInfo.values;
  const accountInfo = profile.account.values;

  const preferencesItems = getPreferencesItems(permissions, preferencesValues);

  const selectedPhysioLabel = getSelectedPhysioLabel(
    physiotherapistOptions,
    rehabInfo.physiotherapist
  );

  const rehabItems = getRehabItems(rehabInfo, selectedPhysioLabel);

  const accountItems = getAccountItems(accountInfo);

  const personalInfoActions = permissions.canEditPersonalInfo ? (
    <BaseButton
      size="sm"
      radius="xl"
      variant="light"
      leftSection={<IconEdit size={16} />}
      onClick={openEdit}
    >
      Edit Details
    </BaseButton>
  ) : undefined;

  const rehabActions =
    permissions.canViewInjuryHistory || permissions.canEditRehabInfo ? (
      <Box className={styles.actionGroup}>
        {permissions.canViewInjuryHistory && (
          <BaseButton
            size="sm"
            radius="xl"
            variant="subtle"
            leftSection={<IconNotes size={16} />}
            onClick={openInjuryHistory}
          >
            Notes
          </BaseButton>
        )}

        {permissions.canEditRehabInfo && (
          <BaseButton
            size="sm"
            radius="xl"
            variant="light"
            leftSection={<IconEdit size={16} />}
            onClick={async () => {
              await onOpenRehabModal?.();
              openRehab();
            }}
          >
            Edit Rehab
          </BaseButton>
        )}
      </Box>
    ) : undefined;

  const preferencesActions = permissions.canEditPreferences ? (
    <BaseButton
      size="sm"
      radius="xl"
      variant="light"
      leftSection={<IconSettings size={16} />}
      onClick={openPreferences}
    >
      Manage
    </BaseButton>
  ) : undefined;

  const accountActions =
    permissions.canChangePassword || permissions.canEditAccount ? (
      <Box className={styles.actionGroup}>
        {permissions.canChangePassword && (
          <BaseButton
            size="sm"
            radius="xl"
            variant="subtle"
            leftSection={<IconKey size={16} />}
            onClick={openPassword}
          >
            Change Password
          </BaseButton>
        )}

        {permissions.canEditAccount && (
          <BaseButton
            size="sm"
            radius="xl"
            variant="light"
            leftSection={<IconEdit size={16} />}
            onClick={openAccount}
          >
            Edit Account
          </BaseButton>
        )}
      </Box>
    ) : undefined;

  return (
    <PageTransition routeKey="profile">
      <Stack gap="lg" className={styles.wrapper}>
        {permissions.canEditPersonalInfo && (
          <EditProfileModal
            opened={editOpened}
            onClose={closeEdit}
            firstName={profile.personalInfo.formValues.firstName}
            lastName={profile.personalInfo.formValues.lastName}
            email={profile.personalInfo.formValues.email}
            phone={profile.personalInfo.formValues.phone}
            dateOfBirth={
              profile.personalInfo.formValues.dateOfBirth
                ? profile.personalInfo.formValues.dateOfBirth.toISOString()
                : null
            }
            onSave={onSavePersonalInfo}
          />
        )}

        {permissions.canEditPreferences && (
          <PreferencesModal
            opened={preferencesOpened}
            onClose={closePreferences}
            initialValues={preferencesValues}
            appointmentOnly={permissions.canEditOnlyappointmentNotifications}
            onSave={async (values) => {
              await onSavePreferences?.(values);
            }}
          />
        )}

        {permissions.canEditRehabInfo && (
          <EditRehabInfoModal
            opened={rehabOpened}
            onClose={closeRehab}
            initialValues={rehabInfo}
            physiotherapistOptions={physiotherapistOptions}
            onSave={async (values) => {
              await onSaveRehabInfo?.(values);
            }}
          />
        )}

        {permissions.canViewInjuryHistory && (
          <InjuryHistoryModal
            opened={injuryHistoryOpened}
            onClose={closeInjuryHistory}
            userId={profile.userId}
          />
        )}

        {permissions.canEditAccount && (
          <EditAccountModal
            opened={accountOpened}
            onClose={closeAccount}
            initialValues={accountInfo}
            onSave={async (values) => {
              await onSaveAccountInfo?.(values);
            }}
          />
        )}

        {permissions.canChangePassword && (
          <ChangePasswordModal
            opened={passwordOpened}
            onClose={closePassword}
            requireCurrentPassword={
              permissions.requireCurrentPasswordForPasswordChange
            }
            onSave={async (values) => {
              await onChangePassword?.(values);
            }}
          />
        )}

        <ProfileHeaderCard
          fullName={profile.header.fullName}
          subtitle={profile.header.subtitle}
        />

        <Grid gutter="lg">
          {permissions.canViewPersonalInfo && (
            <Grid.Col span={{ base: 12, md: 6 }}>
              <ProfileDetailsCard
                title={profile.personalInfo.title}
                items={profile.personalInfo.items}
                rightSection={personalInfoActions}
              />
            </Grid.Col>
          )}

          {permissions.canViewRehabInfo && (
            <Grid.Col span={{ base: 12, md: 6 }}>
              <ProfileDetailsCard
                title={profile.rehabInfo.title}
                items={rehabItems}
                rightSection={rehabActions}
              />
            </Grid.Col>
          )}

          {permissions.canViewPreferences && (
            <Grid.Col span={{ base: 12, md: 6 }}>
              <ProfileDetailsCard
                title={profile.preferences.title}
                items={preferencesItems}
                rightSection={preferencesActions}
              />
            </Grid.Col>
          )}

          {permissions.canViewAccount && (
            <Grid.Col span={{ base: 12, md: 6 }}>
              <ProfileDetailsCard
                title={profile.account.title}
                items={accountItems}
                rightSection={accountActions}
              />
            </Grid.Col>
          )}
        </Grid>
      </Stack>
    </PageTransition>
  );
}
