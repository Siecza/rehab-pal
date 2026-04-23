import { Box, Stack } from "@mantine/core";
import { lazy, useEffect, useState } from "react";
import { useForm } from "@mantine/form";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import type { PersonalInfoFormValues } from "../../../shared/types/user";
import BaseInputField from "../../baseComponents/BaseInputField/BaseInputField";
import BaseDateInput from "../../baseComponents/BaseDateInput/BaseDateInput";
import BaseNumberInput from "../../baseComponents/BaseNumberInput/BaseNumberInput";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./EditProfileModal.module.scss";

const ConfirmActionModal = lazy(
  () => import("../ConfirmationActionModal/ConfirmActionModal")
);

type EditProfileModalProps = {
  opened: boolean;
  onClose: () => void;
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
  dateOfBirth: string | null;
  onSave?: (values: PersonalInfoFormValues) => void | Promise<void>;
};

const parseDate = (value: string | null): Date | null => {
  if (!value) return null;

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

const toDateKey = (value: Date | null) => {
  if (!value) return "";
  return value.toISOString().split("T")[0];
};

export default function EditProfileModal({
  opened,
  onClose,
  firstName,
  lastName,
  email,
  phone,
  dateOfBirth,
  onSave,
}: EditProfileModalProps) {
  const originalDate = parseDate(dateOfBirth);
  const form = useForm<PersonalInfoFormValues>({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: 0,
      dateOfBirth: null,
    },
    validate: {
      firstName: (value) =>
        value.trim().length === 0 ? "First name is required" : null,
      lastName: (value) =>
        value.trim().length === 0 ? "Last name is required" : null,
      email: (value) => {
        if (value.trim().length === 0) return "Email is required";
        return /^\S+@\S+\.\S+$/.test(value.trim())
          ? null
          : "Enter a valid email address";
      },
      phone: (value) => {
        if (value === null || value === undefined || Number.isNaN(value)) {
          return "Phone number is required";
        }
        if (value <= 0) {
          return "Enter a valid phone number";
        }
        return null;
      },
      dateOfBirth: (value) => {
        if (value === null) return null;

        return Number.isNaN(value.getTime())
          ? "Enter a valid date of birth"
          : null;
      },
    },
  });
  const [confirmCloseOpened, setConfirmCloseOpened] = useState(false);

  useEffect(() => {
    if (!opened) return;

    form.setValues({
      firstName,
      lastName,
      email,
      phone,
      dateOfBirth: originalDate,
    });

    form.resetDirty();
    form.clearErrors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, firstName, lastName, email, phone, dateOfBirth]);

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
        message: "Some fields are missing or incorrect.",
        color: "red",
      });
      return;
    }

    const trimmedValues: PersonalInfoFormValues = {
      firstName: form.values.firstName.trim(),
      lastName: form.values.lastName.trim(),
      email: form.values.email.trim(),
      phone: form.values.phone,
      dateOfBirth: form.values.dateOfBirth,
    };

    const hasChanges =
      trimmedValues.firstName !== firstName ||
      trimmedValues.lastName !== lastName ||
      trimmedValues.email !== email ||
      trimmedValues.phone !== phone ||
      toDateKey(trimmedValues.dateOfBirth) !== toDateKey(originalDate);

    if (!hasChanges) {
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
      await onSave?.(trimmedValues);

      showAppNotification({
        title: "Profile updated",
        message: "Your personal details were saved successfully.",
        color: "green",
      });

      form.reset();
      onClose();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to update your personal details.";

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
        message="You have unsaved profile changes. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <BaseModal
        opened={opened}
        onClose={handleRequestClose}
        title="Edit Profile Details"
        size="md"
        primaryActionLabel="Save Changes"
        onPrimaryAction={handleSave}
        onSecondaryAction={handleRequestClose}
      >
        <Box className={styles.formCard}>
          <Stack gap="md">
            <BaseInputField
              label="First Name"
              {...form.getInputProps("firstName")}
              error={form.errors.firstName}
            />

            <BaseInputField
              label="Last Name"
              {...form.getInputProps("lastName")}
              error={form.errors.lastName}
            />

            <BaseInputField
              label="Email"
              {...form.getInputProps("email")}
              error={form.errors.email}
            />

            <BaseNumberInput
              label="Phone"
              hideControls
              value={form.values.phone}
              onChange={(value) =>
                form.setFieldValue(
                  "phone",
                  typeof value === "number" ? value : 0
                )
              }
              onBlur={() => form.validateField("phone")}
              error={form.errors.phone}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
                error: styles.inputError,
              }}
            />

            <BaseDateInput
              label="Date of Birth"
              placeholder="Pick date"
              value={form.values.dateOfBirth}
              onChange={(value) =>
                form.setFieldValue(
                  "dateOfBirth",
                  value ? new Date(value) : null
                )
              }
              onBlur={() => form.validateField("dateOfBirth")}
              valueFormat="DD/MM/YYYY"
              clearable
              error={form.errors.dateOfBirth}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
                error: styles.inputError,
              }}
            />
          </Stack>
        </Box>
      </BaseModal>
    </>
  );
}
