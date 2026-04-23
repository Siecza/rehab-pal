import { lazy, useEffect, useState } from "react";
import { Box, PasswordInput, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import type { ChangePasswordFormValues } from "../../../shared/types";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./ChangePasswordModal.module.scss";

const ConfirmActionModal = lazy(
  () => import("../ConfirmationActionModal/ConfirmActionModal")
);

type ChangePasswordModalProps = {
  opened: boolean;
  onClose: () => void;
  requireCurrentPassword?: boolean;
  onSave?: (values: ChangePasswordFormValues) => void | Promise<void>;
};

export default function ChangePasswordModal({
  opened,
  onClose,
  requireCurrentPassword = true,
  onSave,
}: ChangePasswordModalProps) {
  const form = useForm<ChangePasswordFormValues>({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validate: {
      currentPassword: (value) => {
        if (!requireCurrentPassword) return null;
        return value.trim().length === 0
          ? "Current password is required"
          : null;
      },
      newPassword: (value) => {
        if (value.trim().length < 8) {
          return "New password must be at least 8 characters";
        }
        return null;
      },
      confirmPassword: (value, values) => {
        if (value !== values.newPassword) {
          return "Passwords do not match";
        }
        return null;
      },
    },
  });
  const [confirmCloseOpened, setConfirmCloseOpened] = useState(false);

  useEffect(() => {
    if (!opened) return;
    form.reset();
    form.clearErrors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened]);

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
    const validation = form.validate();

    if (validation.hasErrors) {
      showAppNotification({
        title: "Please check the form",
        message: "Password fields are missing or incorrect.",
        color: "red",
      });
      return;
    }

    try {
      await onSave?.(form.values);

      showAppNotification({
        title: "Password updated",
        message: "The password was changed successfully.",
        color: "green",
      });

      form.reset();
      onClose();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Failed to change password.";

      showAppNotification({
        title: "Password change failed",
        message,
        color: "red",
      });
    }
  };

  return (
    <BaseModal
      opened={opened}
      onClose={handleRequestClose}
      title="Change Password"
      size="md"
      primaryActionLabel="Save Changes"
      onPrimaryAction={handleSave}
      onSecondaryAction={handleRequestClose}
    >
      <ConfirmActionModal
        opened={confirmCloseOpened}
        onClose={() => setConfirmCloseOpened(false)}
        onConfirm={handleConfirmClose}
        title="Discard changes?"
        message="You have unsaved changes. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <Box className={styles.formCard}>
        <Stack gap="md">
          {requireCurrentPassword && (
            <PasswordInput
              label="Current Password"
              {...form.getInputProps("currentPassword")}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
              }}
              error={form.errors.currentPassword}
            />
          )}

          <PasswordInput
            label="New Password"
            {...form.getInputProps("newPassword")}
            classNames={{
              input: styles.input,
              label: styles.inputLabel,
            }}
            error={form.errors.newPassword}
          />

          <PasswordInput
            label="Confirm New Password"
            {...form.getInputProps("confirmPassword")}
            classNames={{
              input: styles.input,
              label: styles.inputLabel,
            }}
            error={form.errors.confirmPassword}
          />
        </Stack>
      </Box>
    </BaseModal>
  );
}
