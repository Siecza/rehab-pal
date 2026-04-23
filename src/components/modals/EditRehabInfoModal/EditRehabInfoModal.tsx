import { lazy, useEffect, useState } from "react";
import { Box, Group, Stack } from "@mantine/core";
import { useForm } from "@mantine/form";
import { showAppNotification } from "../../../shared/functions/AppNotifications/functions";
import type { RehabFormValues } from "../../../shared/types/rehab";
import BaseInputField from "../../baseComponents/BaseInputField/BaseInputField";
import BaseSelect from "../../baseComponents/BaseSelect/BaseSelect";
import BaseDateInput from "../../baseComponents/BaseDateInput/BaseDateInput";
import BaseCheckbox from "../../baseComponents/BaseCheckbox/BaseCheckbox";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./EditRehabInfoModal.module.scss";

const ConfirmActionModal = lazy(
  () => import("../ConfirmationActionModal/ConfirmActionModal")
);

type PhysiotherapistSelectOption = {
  value: string;
  label: string;
};

type EditRehabInfoModalProps = {
  opened: boolean;
  onClose: () => void;
  initialValues: RehabFormValues;
  physiotherapistOptions: PhysiotherapistSelectOption[];
  onSave?: (values: RehabFormValues) => void | Promise<void>;
};

const sideOptions = [
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
];

const getRecoveryWeekLabel = (
  injuryDate: Date | null,
  operationDate: Date | null,
  noOperation: boolean
) => {
  const baseDate = !noOperation && operationDate ? operationDate : injuryDate;

  if (!baseDate) {
    return "Not enough information";
  }

  const start = baseDate instanceof Date ? baseDate : new Date(baseDate);
  const today = new Date();

  if (Number.isNaN(start.getTime())) {
    return "Not enough information";
  }

  const diffMs = today.getTime() - start.getTime();
  const diffDays = Math.max(0, Math.floor(diffMs / (1000 * 60 * 60 * 24)));
  const week = Math.floor(diffDays / 7) + 1;

  if (!noOperation && operationDate) {
    return `Week ${week} - after operation`;
  }

  return `Week ${week} - from injury`;
};

const toDateKey = (value: Date | null) => {
  if (!value) return "";
  return value.toISOString().split("T")[0];
};

export default function EditRehabInfoModal({
  opened,
  onClose,
  initialValues,
  physiotherapistOptions,
  onSave,
}: EditRehabInfoModalProps) {
  const form = useForm<RehabFormValues>({
    initialValues,
    validate: {
      injury: (value) => (!value.trim() ? "Injury is required" : null),
      injuryDate: (value) => (!value ? "Injury date is required" : null),
      operationDate: (value, values) => {
        if (!values.noOperation && !value) {
          return "Operation date is required or mark N/A";
        }
        return null;
      },
      physiotherapist: (value) => (!value ? "Select a physiotherapist" : null),
      phase: (value) => (!value.trim() ? "Phase is required" : null),
      affectedSide: (value, values) => {
        if (!values.noAffectedSide && !value) {
          return "Select affected side or mark N/A";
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

  const recoveryWeekLabel = getRecoveryWeekLabel(
    form.values.injuryDate,
    form.values.operationDate,
    form.values.noOperation
  );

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
        message: "Some rehab fields are missing or incorrect.",
        color: "red",
      });
      return;
    }

    const normalizedValues: RehabFormValues = {
      injury: form.values.injury.trim(),
      injuryDate: form.values.injuryDate,
      operationDate: form.values.noOperation ? null : form.values.operationDate,
      noOperation: form.values.noOperation,
      physiotherapist: form.values.physiotherapist,
      phase: form.values.phase.trim(),
      affectedSide: form.values.noAffectedSide
        ? null
        : form.values.affectedSide,
      noAffectedSide: form.values.noAffectedSide,
    };

    const hasChanges =
      normalizedValues.injury !== initialValues.injury ||
      toDateKey(normalizedValues.injuryDate) !==
        toDateKey(initialValues.injuryDate) ||
      toDateKey(normalizedValues.operationDate) !==
        toDateKey(initialValues.operationDate) ||
      normalizedValues.noOperation !== initialValues.noOperation ||
      normalizedValues.physiotherapist !== initialValues.physiotherapist ||
      normalizedValues.phase !== initialValues.phase ||
      normalizedValues.affectedSide !== initialValues.affectedSide ||
      normalizedValues.noAffectedSide !== initialValues.noAffectedSide;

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
      await onSave?.(normalizedValues);

      showAppNotification({
        title: "Rehab information updated",
        message: "Your rehab details were saved successfully.",
        color: "green",
      });

      form.reset();
      onClose();
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Failed to update rehab information.";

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
        message="You have unsaved rehab information changes. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />
      <BaseModal
        opened={opened}
        onClose={handleRequestClose}
        title="Edit Rehab Information"
        size="lg"
        primaryActionLabel="Save Changes"
        onPrimaryAction={handleSave}
        onSecondaryAction={handleRequestClose}
      >
        <Box className={styles.formCard}>
          <Stack gap="md">
            <BaseInputField
              label="Injury"
              placeholder="e.g. ACL tear"
              {...form.getInputProps("injury")}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
              }}
              error={form.errors.injury}
            />

            <BaseDateInput
              label="Injury Date"
              placeholder="Select date"
              value={form.values.injuryDate}
              onChange={(value) =>
                form.setFieldValue("injuryDate", value ? new Date(value) : null)
              }
              onBlur={() => form.validateField("injuryDate")}
              valueFormat="DD/MM/YYYY"
              clearable
              error={form.errors.injuryDate}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
                error: styles.inputError,
              }}
            />

            <Group grow align="flex-end">
              <BaseDateInput
                label="Operation Date"
                placeholder="Select date"
                disabled={form.values.noOperation}
                value={form.values.operationDate}
                onChange={(value) =>
                  form.setFieldValue(
                    "operationDate",
                    value ? new Date(value) : null
                  )
                }
                onBlur={() => form.validateField("operationDate")}
                valueFormat="DD/MM/YYYY"
                clearable
                error={form.errors.operationDate}
                classNames={{
                  input: styles.input,
                  label: styles.inputLabel,
                  error: styles.inputError,
                }}
              />

              <BaseCheckbox
                label="N/A"
                checked={form.values.noOperation}
                onChange={(event) => {
                  const checked = event.currentTarget.checked;
                  form.setFieldValue("noOperation", checked);

                  if (checked) {
                    form.setFieldValue("operationDate", null);
                  }
                }}
                className={styles.naCheckbox}
                classNames={{
                  label: styles.checkboxLabel,
                  input: styles.checkboxInput,
                  icon: styles.checkboxIcon,
                }}
              />
            </Group>

            <BaseInputField
              label="Recovery Week"
              value={recoveryWeekLabel}
              readOnly
              classNames={{
                input: styles.readonlyInput,
                label: styles.inputLabel,
              }}
            />

            <BaseSelect
              label="Physiotherapist"
              placeholder="Select physiotherapist"
              data={physiotherapistOptions}
              value={form.values.physiotherapist}
              onChange={(value) =>
                form.setFieldValue("physiotherapist", value ?? "")
              }
              error={form.errors.physiotherapist}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
                error: styles.inputError,
                dropdown: styles.dropdown,
                option: styles.option,
              }}
            />

            <BaseInputField
              label="Phase"
              placeholder="e.g. Strength and stability"
              {...form.getInputProps("phase")}
              classNames={{
                input: styles.input,
                label: styles.inputLabel,
              }}
              error={form.errors.phase}
            />

            <Group grow align="flex-end">
              <BaseSelect
                label="Affected Side"
                placeholder="Select side"
                data={sideOptions}
                disabled={form.values.noAffectedSide}
                value={form.values.affectedSide}
                onChange={(value) =>
                  form.setFieldValue(
                    "affectedSide",
                    value as "left" | "right" | null
                  )
                }
                error={form.errors.affectedSide}
                classNames={{
                  input: styles.input,
                  label: styles.inputLabel,
                  error: styles.inputError,
                  dropdown: styles.dropdown,
                  option: styles.option,
                }}
              />

              <BaseCheckbox
                label="N/A"
                checked={form.values.noAffectedSide}
                onChange={(event) => {
                  const checked = event.currentTarget.checked;
                  form.setFieldValue("noAffectedSide", checked);

                  if (checked) {
                    form.setFieldValue("affectedSide", null);
                  }
                }}
                className={styles.naCheckbox}
                classNames={{
                  label: styles.checkboxLabel,
                  input: styles.checkboxInput,
                  icon: styles.checkboxIcon,
                }}
              />
            </Group>
          </Stack>
        </Box>
      </BaseModal>
    </>
  );
}
