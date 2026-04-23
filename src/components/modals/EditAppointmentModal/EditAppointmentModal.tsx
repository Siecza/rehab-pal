import { lazy, useEffect, useState } from "react";
import { Box, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import type { EditAppointmentFormValues } from "../../../shared/types/appointment";
import BaseInputField from "../../baseComponents/BaseInputField/BaseInputField";
import BaseTextarea from "../../baseComponents/BaseTextarea/BaseTextarea";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./EditAppointmentModal.module.scss";

const ConfirmActionModal = lazy(
  () => import("../ConfirmationActionModal/ConfirmActionModal")
);

type EditAppointmentModalProps = {
  opened: boolean;
  onClose: () => void;
  initialValues: EditAppointmentFormValues;
  onSave?: (values: EditAppointmentFormValues) => Promise<void> | void;
};

export default function EditAppointmentModal({
  opened,
  onClose,
  initialValues,
  onSave,
}: EditAppointmentModalProps) {
  const form = useForm<EditAppointmentFormValues>({
    initialValues,
    validate: {
      type: (value) => (!value.trim() ? "Appointment type is required" : null),
    },
  });
  const [confirmCloseOpened, setConfirmCloseOpened] = useState(false);

  useEffect(() => {
    if (!opened) return;

    form.setValues(initialValues);
    form.resetDirty();
    form.clearErrors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, initialValues]);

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

    if (result.hasErrors) {
      showAppNotification({
        title: "Please check the form",
        message: "Some appointment fields are missing or incorrect.",
        color: "red",
      });
      return;
    }

    try {
      await onSave?.({
        type: form.values.type.trim(),
        notes: form.values.notes.trim(),
      });

      showAppNotification({
        title: "Appointment updated",
        message: "The appointment was updated successfully.",
        color: "green",
      });

      form.reset();
      onClose();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to update appointment.";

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
        message="You have unsaved appointment changes. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <BaseModal
        opened={opened}
        onClose={handleRequestClose}
        title="Edit Appointment"
        size="lg"
        primaryActionLabel="Save Changes"
        onPrimaryAction={handleSave}
        onSecondaryAction={handleRequestClose}
      >
        <Box className={styles.formCard}>
          <Stack gap="md">
            <BaseInputField
              label="Appointment Type"
              placeholder="e.g. Follow-up"
              value={form.values.type}
              onChange={(event) =>
                form.setFieldValue("type", event.currentTarget.value)
              }
              error={form.errors.type}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
              }}
            />

            <BaseTextarea
              label="Notes"
              placeholder="Add optional notes"
              value={form.values.notes}
              onChange={(event) =>
                form.setFieldValue("notes", event.currentTarget.value)
              }
              minRows={4}
              autosize
              classNames={{
                input: styles.textarea,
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
