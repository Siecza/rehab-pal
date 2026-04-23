import { useEffect, useState } from "react";
import { Box, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import BaseDateInput from "../../baseComponents/BaseDateInput/BaseDateInput";
import BaseTimeInput from "../../baseComponents/BaseTimeInput/BaseTimeInput";
import BaseNumberInput from "../../baseComponents/BaseNumberInput/BaseNumberInput";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./RescheduleAppointmentModal.module.scss";
import ConfirmActionModal from "../ConfirmationActionModal/ConfirmActionModal";

export type RescheduleAppointmentFormValues = {
  date: Date | null;
  time: string;
  durationMinutes: number;
};

type RescheduleAppointmentModalProps = {
  opened: boolean;
  onClose: () => void;
  initialValues: RescheduleAppointmentFormValues;
  onSave?: (values: RescheduleAppointmentFormValues) => Promise<void> | void;
};

export default function RescheduleAppointmentModal({
  opened,
  onClose,
  initialValues,
  onSave,
}: RescheduleAppointmentModalProps) {
  const form = useForm<RescheduleAppointmentFormValues>({
    initialValues,
    validate: {
      date: (value) => (!value ? "Date is required" : null),
      time: (value) => (!value.trim() ? "Time is required" : null),
      durationMinutes: (value) =>
        value < 15 ? "Minimum duration is 15 minutes" : null,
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
        message: "Some reschedule fields are missing or incorrect.",
        color: "red",
      });
      return;
    }

    try {
      await onSave?.(form.values);

      showAppNotification({
        title: "Appointment rescheduled",
        message: "The appointment was rescheduled successfully.",
        color: "green",
      });

      form.reset();
      onClose();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to reschedule appointment.";

      showAppNotification({
        title: "Reschedule failed",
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
        message="You have unsaved reschedule changes. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <BaseModal
        opened={opened}
        onClose={handleRequestClose}
        title="Reschedule Appointment"
        size="lg"
        primaryActionLabel="Save Changes"
        onPrimaryAction={handleSave}
        onSecondaryAction={handleRequestClose}
      >
        <Box className={styles.formCard}>
          <Stack gap="md">
            <BaseDateInput
              label="Date"
              placeholder="Select date"
              value={form.values.date}
              onChange={(value) =>
                form.setFieldValue("date", value ? new Date(value) : null)
              }
              valueFormat="DD/MM/YYYY"
              clearable
              error={form.errors.date}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
                error: styles.inputError,
              }}
            />

            <BaseTimeInput
              label="Time"
              value={form.values.time}
              onChange={(event) =>
                form.setFieldValue("time", event.currentTarget.value)
              }
              error={form.errors.time}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
                error: styles.inputError,
              }}
            />

            <BaseNumberInput
              label="Duration (minutes)"
              value={form.values.durationMinutes}
              onChange={(value) =>
                form.setFieldValue(
                  "durationMinutes",
                  typeof value === "number" ? value : 60
                )
              }
              min={15}
              step={15}
              hideControls
              error={form.errors.durationMinutes}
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
