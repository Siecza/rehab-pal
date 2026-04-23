import { lazy, useEffect, useState } from "react";
import { Box, PasswordInput, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import {
  buildAddUserModalValues,
  buildAddUserSubmitValues,
} from "./helpers/functions";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import type { AddNewUserFormValues } from "../../../shared/types";
import BaseInputField from "../../baseComponents/BaseInputField/BaseInputField";
import BaseSwitch from "../../baseComponents/BaseSwitch/BaseSwitch";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./AddNewUserModal.module.scss";

const ConfirmActionModal = lazy(() => import("../ConfirmationActionModal/ConfirmActionModal"));

type AddNewUserModalProps = {
  opened: boolean;
  onClose: () => void;
  onSave?: (values: AddNewUserFormValues) => Promise<void> | void;
};

type AddNewUserModalFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  temporaryPassword: string;
  isPatient: boolean;
  isPhysiotherapist: boolean;
  isAdminAccess: boolean;
};

export default function AddNewUserModal({
  opened,
  onClose,
  onSave,
}: AddNewUserModalProps) {
  const form = useForm<AddNewUserModalFormValues>({
    initialValues: buildAddUserModalValues(),
    validate: {
      firstName: (value) =>
        value.trim().length === 0 ? "First name is required" : null,
      lastName: (value) =>
        value.trim().length === 0 ? "Last name is required" : null,
      email: (value) => {
        if (!value.trim()) return "Email is required";
        return /^\S+@\S+\.\S+$/.test(value.trim())
          ? null
          : "Enter a valid email address";
      },
      temporaryPassword: (value) => {
        if (value.trim().length < 8) {
          return "Temporary password must be at least 8 characters";
        }
        return null;
      },
      isPatient: (_, values) => {
        const hasAtLeastOneRole =
          values.isPatient || values.isPhysiotherapist || values.isAdminAccess;

        return hasAtLeastOneRole ? null : "Select at least one account role";
      },
    },
  });

  const [confirmCloseOpened, setConfirmCloseOpened] = useState(false);

  useEffect(() => {
    if (!opened) return;

    form.setValues(buildAddUserModalValues());
    form.resetDirty();
    form.clearErrors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened]);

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

  const handlePhysioChange = (checked: boolean) => {
    if (checked) {
      form.setValues({
        ...form.values,
        isPatient: false,
        isPhysiotherapist: true,
      });
      return;
    }

    form.setFieldValue("isPhysiotherapist", false);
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
        message: "Some user fields are missing or incorrect.",
        color: "red",
      });
      return;
    }

    try {
      await onSave?.(buildAddUserSubmitValues(form.values));

      showAppNotification({
        title: "User created",
        message: "The new user was created successfully.",
        color: "green",
      });

      form.reset();
      onClose();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to create user.";

      showAppNotification({
        title: "Creation failed",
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
        message="You have unsaved changes. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <BaseModal
        opened={opened}
        onClose={handleRequestClose}
        title="Add New User"
        size="lg"
        primaryActionLabel="Create User"
        onPrimaryAction={handleSave}
        onSecondaryAction={handleRequestClose}
      >
        <Box className={styles.formCard}>
          <Stack gap="md">
            <BaseInputField
              label="First Name"
              placeholder="Enter first name"
              {...form.getInputProps("firstName")}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
              }}
              error={form.errors.firstName}
            />

            <BaseInputField
              label="Last Name"
              placeholder="Enter last name"
              {...form.getInputProps("lastName")}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
              }}
              error={form.errors.lastName}
            />

            <BaseInputField
              label="Email"
              placeholder="Enter email"
              {...form.getInputProps("email")}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
              }}
              error={form.errors.email}
            />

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

            <PasswordInput
              label="Temporary Password"
              placeholder="Enter temporary password"
              {...form.getInputProps("temporaryPassword")}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
                error: styles.inputError,
              }}
              error={form.errors.temporaryPassword}
            />
          </Stack>
        </Box>
      </BaseModal>
    </>
  );
}
