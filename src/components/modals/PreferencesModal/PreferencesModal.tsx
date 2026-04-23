import { Divider, Group, Stack, Text } from "@mantine/core";
import { useEffect, useState } from "react";
import { useForm } from "@mantine/form";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import BaseSwitch from "../../baseComponents/BaseSwitch/BaseSwitch";
import BaseTimeInput from "../../baseComponents/BaseTimeInput/BaseTimeInput";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./PreferencesModal.module.scss";
import ConfirmActionModal from "../ConfirmationActionModal/ConfirmActionModal";

export type PreferencesFormValues = {
  wellbeingRemindersEnabled: boolean;
  reminderWindowFrom: string;
  reminderWindowTo: string;
  appointmentNotifications: boolean;
};

type PreferencesModalProps = {
  opened: boolean;
  onClose: () => void;
  initialValues: PreferencesFormValues;
  onSave: (values: PreferencesFormValues) => void | Promise<void>;
  appointmentOnly?: boolean;
};

const getMinutesFromTime = (time: string) => {
  const [hour, minute] = time.split(":").map(Number);
  return hour * 60 + minute;
};

export default function PreferencesModal({
  opened,
  onClose,
  initialValues,
  onSave,
  appointmentOnly = false,
}: PreferencesModalProps) {
  const form = useForm<PreferencesFormValues>({
    initialValues,
    validate: {
      reminderWindowTo: (value, values) => {
        if (appointmentOnly) return null;
        if (!values.wellbeingRemindersEnabled) return null;

        const fromMinutes = getMinutesFromTime(values.reminderWindowFrom);
        const toMinutes = getMinutesFromTime(value);

        if (toMinutes <= fromMinutes) {
          return "End time must be later than start time";
        }

        if (toMinutes - fromMinutes < 60) {
          return "Reminder window must be at least 1 hour";
        }

        return null;
      },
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
        message: "Some preference fields are missing or incorrect.",
        color: "red",
      });
      return;
    }

    if (!form.isDirty()) {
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
      await onSave(form.values);

      showAppNotification({
        title: "Preferences updated",
        message: "Your preferences were saved successfully.",
        color: "green",
      });

      form.reset();
      onClose();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to update preferences.";

      showAppNotification({
        title: "Update failed",
        message,
        color: "red",
      });
    }
  };

  if (appointmentOnly) {
    return (
      <>
        <ConfirmActionModal
          opened={confirmCloseOpened}
          onClose={() => setConfirmCloseOpened(false)}
          onConfirm={handleConfirmClose}
          title="Discard changes?"
          message="You have unsaved preference changes. Are you sure you want to leave without saving?"
          confirmLabel="Leave"
          cancelLabel="Stay"
        />
        <BaseModal
          opened={opened}
          onClose={handleRequestClose}
          title="Manage Preferences"
          size="md"
          primaryActionLabel="Save Preferences"
          onPrimaryAction={handleSave}
          onSecondaryAction={handleRequestClose}
        >
          <Stack gap="lg" className={styles.content}>
            <Stack gap="xs">
              <Text className={styles.sectionTitle}>
                Appointment Preferences
              </Text>
              <Text className={styles.helperText}>
                Control whether Appointment Notifications are enabled.
              </Text>
            </Stack>

            <BaseSwitch
              label="Appointment Notifications"
              {...form.getInputProps("appointmentNotifications", {
                type: "checkbox",
              })}
            />
          </Stack>
        </BaseModal>
      </>
    );
  }

  return (
    <>
      <ConfirmActionModal
        opened={confirmCloseOpened}
        onClose={() => setConfirmCloseOpened(false)}
        onConfirm={handleConfirmClose}
        title="Discard changes?"
        message="You have unsaved preference changes. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <BaseModal
        opened={opened}
        onClose={handleRequestClose}
        title="Manage Preferences"
        size="lg"
        primaryActionLabel="Save Preferences"
        onPrimaryAction={handleSave}
        onSecondaryAction={handleRequestClose}
      >
        <Stack gap="lg" className={styles.content}>
          <Stack gap="xs">
            <Text className={styles.sectionTitle}>Recovery Preferences</Text>
            <Text className={styles.helperText}>
              Control reminders and recovery-related communication.
            </Text>
          </Stack>

          <BaseSwitch
            label="Enable wellbeing reminders"
            {...form.getInputProps("wellbeingRemindersEnabled", {
              type: "checkbox",
            })}
          />

          <Divider />

          <Stack gap="sm">
            <Text className={styles.sectionTitle}>Reminder Time Window</Text>
            <Text className={styles.helperText}>
              Wellbeing reminders can be sent during this time window.
            </Text>

            <Group grow>
              <BaseTimeInput
                label="From"
                disabled={!form.values.wellbeingRemindersEnabled}
                {...form.getInputProps("reminderWindowFrom")}
                classNames={{
                  input: styles.input,
                  label: styles.inputLabel,
                  error: styles.inputError,
                }}
              />

              <BaseTimeInput
                label="To"
                disabled={!form.values.wellbeingRemindersEnabled}
                {...form.getInputProps("reminderWindowTo")}
                classNames={{
                  input: styles.input,
                  label: styles.inputLabel,
                  error: styles.inputError,
                }}
              />
            </Group>
          </Stack>

          <Divider />

          <Stack gap="sm">
            <Text className={styles.sectionTitle}>Other Preferences</Text>

            <BaseSwitch
              label="Appointment Notifications"
              {...form.getInputProps("appointmentNotifications", {
                type: "checkbox",
              })}
            />
          </Stack>
        </Stack>
      </BaseModal>
    </>
  );
}
