import { Box, Group, Stack } from "@mantine/core";
import { lazy, useEffect, useState } from "react";
import { useForm } from "@mantine/form";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import type { AccountFormValues } from "../../../shared/types";
import BaseInputField from "../../baseComponents/BaseInputField/BaseInputField";
import BaseSwitch from "../../baseComponents/BaseSwitch/BaseSwitch";
import BaseSelect from "../../baseComponents/BaseSelect/BaseSelect";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./EditAccountModal.module.scss";

const ConfirmActionModal = lazy(
  () => import("../ConfirmationActionModal/ConfirmActionModal")
);

type EditAccountModalProps = {
  opened: boolean;
  initialValues: AccountFormValues;
  onClose: () => void;
  onSave?: (values: AccountFormValues) => void | Promise<void>;
};

type EditAccountFormValues = {
  isPatient: boolean;
  isPhysiotherapist: boolean;
  isAdminAccess: boolean;
  accountStatus: "Active" | "Inactive" | "Suspended";
  emergencyContactName: string;
  emergencyContactPhone: string;
};

const statusOptions = ["Active", "Inactive", "Suspended"];

const buildFormValues = (
  initialValues: AccountFormValues
): EditAccountFormValues => ({
  isPatient: initialValues.role === "Patient",
  isPhysiotherapist: initialValues.role === "Physiotherapist",
  isAdminAccess: initialValues.role === "Admin" || initialValues.isAdmin,
  accountStatus: initialValues.accountStatus as
    | "Active"
    | "Inactive"
    | "Suspended",
  emergencyContactName: initialValues.emergencyContactName,
  emergencyContactPhone: initialValues.emergencyContactPhone,
});

const buildAccountValues = (
  values: EditAccountFormValues
): AccountFormValues => {
  const base = {
    accountStatus: values.accountStatus,
    emergencyContactName: values.emergencyContactName?.trim() ?? "",
    emergencyContactPhone: values.emergencyContactPhone?.trim() ?? "",
  };

  if (values.isPatient) {
    return {
      ...base,
      role: "Patient",
      isAdmin: false,
      memberSince: null,
    };
  }

  if (values.isPhysiotherapist) {
    return {
      ...base,
      role: "Physiotherapist",
      isAdmin: values.isAdminAccess,
      memberSince: null,
    };
  }

  return {
    ...base,
    role: "Admin",
    isAdmin: true,
    memberSince: null,
  };
};

export default function EditAccountModal({
  opened,
  onClose,
  initialValues,
  onSave,
}: EditAccountModalProps) {
  const form = useForm<EditAccountFormValues>({
    initialValues: buildFormValues(initialValues),
    validate: {
      accountStatus: (value) => (!value ? "Account status is required" : null),
      isPatient: (_, values) => {
        const hasAtLeastOneRole =
          values.isPatient || values.isPhysiotherapist || values.isAdminAccess;

        if (!hasAtLeastOneRole) {
          return "Select at least one account role";
        }

        return null;
      },
    },
  });
  const [confirmCloseOpened, setConfirmCloseOpened] = useState(false);

  useEffect(() => {
    if (!opened) return;
    form.setValues(buildFormValues(initialValues));
    form.resetDirty();
    form.clearErrors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, initialValues]);

  const handlePatientChange = (checked: boolean) => {
    if (checked) {
      form.setValues({
        ...form.values,
        isPatient: true,
        isPhysiotherapist: false,
        isAdminAccess: false,
      });
      return;
    }

    form.setFieldValue("isPatient", false);
  };

  const handleRequestClose = () => {
    if (form.isDirty()) {
      setConfirmCloseOpened(true);
      return;
    }

    form.reset();
    form.clearErrors();
    onClose();
  };

  const handleConfirmClose = () => {
    setConfirmCloseOpened(false);
    form.reset();
    form.clearErrors();
    onClose();
  };

  const handlePhysioChange = (checked: boolean) => {
    if (checked) {
      form.setValues({
        ...form.values,
        isPatient: false,
        isPhysiotherapist: true,
      });
      return;
    }

    form.setValues({
      ...form.values,
      isPhysiotherapist: false,
      isAdminAccess:
        !form.values.isPatient && form.values.isAdminAccess ? true : false,
    });
  };

  const handleAdminChange = (checked: boolean) => {
    if (checked) {
      form.setValues({
        ...form.values,
        isPatient: false,
        isAdminAccess: true,
      });
      return;
    }

    form.setFieldValue("isAdminAccess", false);
  };

  const handleSave = async () => {
    const result = form.validate();

    const hasAtLeastOneRole =
      form.values.isPatient ||
      form.values.isPhysiotherapist ||
      form.values.isAdminAccess;

    if (!hasAtLeastOneRole) {
      showAppNotification({
        title: "Please check the form",
        message: "Select at least one account role.",
        color: "red",
      });
      return;
    }

    if (result.hasErrors) {
      showAppNotification({
        title: "Please check the form",
        message: "Some account fields are missing or incorrect.",
        color: "red",
      });
      return;
    }

    const valuesToSave = buildAccountValues(form.values);

    const isSameAsInitial =
      JSON.stringify(valuesToSave) === JSON.stringify(initialValues);

    if (isSameAsInitial) {
      showAppNotification({
        title: "No changes detected",
        message: "There is nothing new to save.",
        color: "yellow",
      });
      form.reset();
      onClose();
      return;
    }

    try {
      await onSave?.(valuesToSave);

      showAppNotification({
        title: "Account updated",
        message: "Account details were saved successfully.",
        color: "green",
      });

      form.reset();
      onClose();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to update account details.";

      showAppNotification({
        title: "Update failed",
        message,
        color: "red",
      });
    }
  };

  return (
    <>
      <ConfirmActionModal
        opened={confirmCloseOpened}
        onClose={() => setConfirmCloseOpened(false)}
        onConfirm={handleConfirmClose}
        title="Discard changes?"
        message="You have unsaved account changes. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <BaseModal
        opened={opened}
        onClose={handleRequestClose}
        title="Edit Account"
        size="lg"
        primaryActionLabel="Save Changes"
        onPrimaryAction={handleSave}
        onSecondaryAction={handleRequestClose}
      >
        <Box className={styles.formCard}>
          <Stack gap="md">
            <Group grow align="flex-end">
              <BaseSelect
                label="Account Status"
                placeholder="Select status"
                data={statusOptions}
                {...form.getInputProps("accountStatus")}
                error={form.errors.accountStatus}
                classNames={{
                  input: styles.input,
                  label: styles.inputLabel,
                  error: styles.inputError,
                  dropdown: styles.dropdown,
                  option: styles.option,
                }}
              />
            </Group>

            <BaseSwitch
              label="Patient"
              checked={form.values.isPatient}
              onChange={(event) =>
                handlePatientChange(event.currentTarget.checked)
              }
              description="Standard patient account."
            />

            <BaseSwitch
              label="Physiotherapist"
              checked={form.values.isPhysiotherapist}
              onChange={(event) =>
                handlePhysioChange(event.currentTarget.checked)
              }
              description="Can manage rehabilitation and appointments."
            />

            <BaseSwitch
              label="Give admin access"
              checked={form.values.isAdminAccess}
              disabled={form.values.isPatient}
              onChange={(event) =>
                handleAdminChange(event.currentTarget.checked)
              }
              description={
                form.values.isPatient
                  ? "Patients cannot be given admin access."
                  : "Allows access to admin-only features."
              }
            />

            <Group grow>
              <BaseInputField
                label="Emergency Contact Name"
                placeholder="Enter contact name"
                {...form.getInputProps("emergencyContactName")}
                classNames={{
                  input: styles.input,
                  label: styles.inputLabel,
                }}
              />

              <BaseInputField
                label="Emergency Contact Phone"
                placeholder="Enter contact number"
                {...form.getInputProps("emergencyContactPhone")}
                classNames={{
                  input: styles.input,
                  label: styles.inputLabel,
                }}
              />
            </Group>
          </Stack>
        </Box>
      </BaseModal>
    </>
  );
}
