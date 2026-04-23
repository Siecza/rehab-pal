import { useEffect, useState } from "react";
import { Box, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import BaseInputField from "../../baseComponents/BaseInputField/BaseInputField";
import BaseSelect from "../../baseComponents/BaseSelect/BaseSelect";
import BaseTextarea from "../../baseComponents/BaseTextarea/BaseTextarea";
import BaseDateInput from "../../baseComponents/BaseDateInput/BaseDateInput";
import BaseTimeInput from "../../baseComponents/BaseTimeInput/BaseTimeInput";
import BaseNumberInput from "../../baseComponents/BaseNumberInput/BaseNumberInput";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./CreateAppointmentModal.module.scss";
import ConfirmActionModal from "../ConfirmationActionModal/ConfirmActionModal";

export type CreateAppointmentFormValues = {
  patientId: string;
  physiotherapistId: string;
  date: Date | null;
  time: string;
  durationMinutes: number;
  type: string;
  notes: string;
};

type SelectOption = {
  value: string;
  label: string;
};

type CreateAppointmentModalProps = {
  opened: boolean;
  onClose: () => void;
  patientOptions: SelectOption[];
  physiotherapistOptions: SelectOption[];
  lockedPhysiotherapistId?: string;
  onSave?: (values: CreateAppointmentFormValues) => Promise<void> | void;
};

const initialValues: CreateAppointmentFormValues = {
  patientId: "",
  physiotherapistId: "",
  date: null,
  time: "",
  durationMinutes: 60,
  type: "",
  notes: "",
};

const isPastAppointment = (date: Date | null, time: string) => {
  if (!date || !time.trim()) return false;

  const [hours, minutes] = time.split(":").map(Number);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return false;
  }

  const appointmentDateTime = new Date(date);
  appointmentDateTime.setHours(hours, minutes, 0, 0);

  return appointmentDateTime.getTime() < Date.now();
};

export default function CreateAppointmentModal({
  opened,
  onClose,
  patientOptions,
  physiotherapistOptions,
  lockedPhysiotherapistId,
  onSave,
}: CreateAppointmentModalProps) {
  const form = useForm<CreateAppointmentFormValues>({
    initialValues,
    validate: {
      patientId: (value) => (!value ? "Patient is required" : null),
      physiotherapistId: (value) =>
        !value ? "Physiotherapist is required" : null,
      date: (value) => (!value ? "Date is required" : null),
      time: (value, values) => {
        if (!value.trim()) {
          return "Time is required";
        }

        if (isPastAppointment(values.date, value)) {
          return "Appointment cannot be created in the past";
        }

        return null;
      },
      durationMinutes: (value) =>
        value < 15 ? "Minimum duration is 15 minutes" : null,
      type: (value) => (!value.trim() ? "Appointment type is required" : null),
    },
  });
  const [confirmCloseOpened, setConfirmCloseOpened] = useState(false);

  useEffect(() => {
    if (!opened) return;

    form.setValues({
      ...initialValues,
      physiotherapistId: lockedPhysiotherapistId ?? "",
    });
    form.resetDirty();
    form.clearErrors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opened, lockedPhysiotherapistId]);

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

    if (isPastAppointment(form.values.date, form.values.time)) {
      showAppNotification({
        title: "Invalid appointment",
        message: "You cannot create an appointment in the past.",
        color: "red",
      });
      return;
    }

    try {
      await onSave?.({
        ...form.values,
        type: form.values.type.trim(),
        notes: form.values.notes.trim(),
      });

      showAppNotification({
        title: "Appointment created",
        message: "The appointment was created successfully.",
        color: "green",
      });

      form.reset();
      onClose();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to create appointment.";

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
        title="Create Appointment"
        size="lg"
        primaryActionLabel="Create Appointment"
        onPrimaryAction={handleSave}
        onSecondaryAction={handleRequestClose}
      >
        <Box className={styles.formCard}>
          <Stack gap="md">
            <BaseSelect
              label="Patient"
              placeholder="Select patient"
              data={patientOptions}
              value={form.values.patientId}
              onChange={(value) => form.setFieldValue("patientId", value ?? "")}
              error={form.errors.patientId}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
                error: styles.inputError,
                dropdown: styles.dropdown,
                option: styles.option,
              }}
            />

            <BaseSelect
              label="Physiotherapist"
              placeholder="Select physiotherapist"
              data={physiotherapistOptions}
              value={form.values.physiotherapistId}
              onChange={(value) =>
                form.setFieldValue("physiotherapistId", value ?? "")
              }
              error={form.errors.physiotherapistId}
              disabled={Boolean(lockedPhysiotherapistId)}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
                error: styles.inputError,
                dropdown: styles.dropdown,
                option: styles.option,
              }}
            />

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
