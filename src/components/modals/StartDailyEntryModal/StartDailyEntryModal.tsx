import { lazy, useEffect, useMemo, useState } from "react";
import { Box, Group, SegmentedControl, Slider, Text } from "@mantine/core";
import type { QuickEntryValues } from "../../../shared/types/quickEntry";
import type { ApiEntry } from "../../../shared/types/entry";
import BaseModal from "../../baseComponents/baseModal/baseModal";
import styles from "./StartDailyEntryModal.module.scss";

const ConfirmActionModal = lazy(() => import("../ConfirmationActionModal/ConfirmActionModal"));

type StartDailyEntryModalProps = {
  opened: boolean;
  onClose: () => void;
  onSave: (values: QuickEntryValues) => void;
  latestEntry?: ApiEntry | null;
};

const getInitialValues = (latestEntry?: ApiEntry | null): QuickEntryValues => ({
  painLevel: latestEntry?.painLevel ?? 5,
  fatigue: latestEntry?.fatigue ?? 5,
  mobility: latestEntry?.mobility ?? 5,
  confidence: latestEntry?.confidence ?? 5,
  exerciseCompletion: "some",
  responseToActivity: "same",
});

type StartDailyEntryModalContentProps = {
  latestEntry?: ApiEntry | null;
  onSave: (values: QuickEntryValues) => void;
  onClose: () => void;
};

function StartDailyEntryModalContent({
  latestEntry,
  onSave,
  onClose,
}: StartDailyEntryModalContentProps) {
  const initialValues = useMemo(
    () => getInitialValues(latestEntry),
    [latestEntry]
  );
  const [values, setValues] = useState<QuickEntryValues>(initialValues);
  const [confirmCloseOpened, setConfirmCloseOpened] = useState(false);

  const getMobilityLabel = () => {
    if (values.mobility <= 3) return "Low";
    if (values.mobility <= 7) return "Moderate";
    return "Good";
  };

  const getConfidenceLabel = () => {
    if (values.confidence <= 3) return "Low";
    if (values.confidence <= 7) return "Moderate";
    return "High";
  };

  useEffect(() => {
    setValues(initialValues);
  }, [initialValues]);

  const isDirty = JSON.stringify(values) !== JSON.stringify(initialValues);

  const handleRequestClose = () => {
    if (isDirty) {
      setConfirmCloseOpened(true);
      return;
    }

    onClose();
  };

  const handleConfirmClose = () => {
    setConfirmCloseOpened(false);
    onClose();
  };

  const handleSave = () => {
    onSave(values);
    onClose();
  };

  return (
    <>
      <ConfirmActionModal
        opened={confirmCloseOpened}
        onClose={() => setConfirmCloseOpened(false)}
        onConfirm={handleConfirmClose}
        title="Discard entry?"
        message="You have unsaved daily entry changes. Are you sure you want to leave without saving?"
        confirmLabel="Leave"
        cancelLabel="Stay"
      />

      <BaseModal
        opened
        onClose={handleRequestClose}
        title="Start Daily Entry"
        size="56rem"
        primaryActionLabel="Save Entry"
        onPrimaryAction={handleSave}
        secondaryActionLabel="Cancel"
        onSecondaryAction={handleRequestClose}
      >
        <Box className={styles.wrapper}>
          <Text className={styles.subtitle}>
            Save a quick rehab update for today.
          </Text>

          <Box className={styles.formSurface}>
            <Box className={styles.metricsGrid}>
              <Box className={styles.metricCard}>
                <Group justify="space-between" mb="xs">
                  <Text className={styles.metricLabel}>Pain</Text>
                  <Text className={styles.metricValue}>
                    {values.painLevel}/10
                  </Text>
                </Group>
                <Slider
                  value={values.painLevel}
                  onChange={(value) =>
                    setValues((current) => ({ ...current, painLevel: value }))
                  }
                  min={0}
                  max={10}
                  step={1}
                  size="md"
                  radius="xl"
                />
              </Box>

              <Box className={styles.metricCard}>
                <Group justify="space-between" mb="xs">
                  <Text className={styles.metricLabel}>Fatigue</Text>
                  <Text className={styles.metricValue}>
                    {values.fatigue}/10
                  </Text>
                </Group>
                <Slider
                  value={values.fatigue}
                  onChange={(value) =>
                    setValues((current) => ({ ...current, fatigue: value }))
                  }
                  min={0}
                  max={10}
                  step={1}
                  size="md"
                  radius="xl"
                />
              </Box>

              <Box className={styles.metricCard}>
                <Group justify="space-between" mb="xs">
                  <Text className={styles.metricLabel}>Mobility</Text>
                  <Text className={styles.metricValue}>
                    {values.mobility}/10 · {getMobilityLabel()}
                  </Text>
                </Group>
                <Slider
                  value={values.mobility}
                  onChange={(value) =>
                    setValues((current) => ({ ...current, mobility: value }))
                  }
                  min={0}
                  max={10}
                  step={1}
                  size="md"
                  radius="xl"
                />
              </Box>

              <Box className={styles.metricCard}>
                <Group justify="space-between" mb="xs">
                  <Text className={styles.metricLabel}>Confidence</Text>
                  <Text className={styles.metricValue}>
                    {values.confidence}/10 · {getConfidenceLabel()}
                  </Text>
                </Group>
                <Slider
                  value={values.confidence}
                  onChange={(value) =>
                    setValues((current) => ({ ...current, confidence: value }))
                  }
                  min={0}
                  max={10}
                  step={1}
                  size="md"
                  radius="xl"
                />
              </Box>
            </Box>

            <Box className={styles.segmentedGrid}>
              <Box className={styles.segmentedCard}>
                <Text className={styles.metricLabel}>Exercise Completion</Text>
                <SegmentedControl
                  fullWidth
                  radius="xl"
                  value={values.exerciseCompletion}
                  onChange={(value) =>
                    setValues((current) => ({
                      ...current,
                      exerciseCompletion:
                        value as QuickEntryValues["exerciseCompletion"],
                    }))
                  }
                  data={[
                    { label: "None", value: "none" },
                    { label: "Some", value: "some" },
                    { label: "All", value: "all" },
                  ]}
                />
              </Box>

              <Box className={styles.segmentedCard}>
                <Text className={styles.metricLabel}>Response to Activity</Text>
                <SegmentedControl
                  fullWidth
                  radius="xl"
                  value={values.responseToActivity}
                  onChange={(value) =>
                    setValues((current) => ({
                      ...current,
                      responseToActivity:
                        value as QuickEntryValues["responseToActivity"],
                    }))
                  }
                  data={[
                    { label: "Better", value: "better" },
                    { label: "Same", value: "same" },
                    { label: "Worse", value: "worse" },
                  ]}
                />
              </Box>
            </Box>
          </Box>
        </Box>
      </BaseModal>
    </>
  );
}

export default function StartDailyEntryModal({
  opened,
  onClose,
  onSave,
  latestEntry,
}: StartDailyEntryModalProps) {
  if (!opened) {
    return null;
  }

  return (
    <StartDailyEntryModalContent
      key={`${latestEntry?._id ?? "new"}-${latestEntry?.updatedAt ?? "none"}`}
      latestEntry={latestEntry}
      onSave={onSave}
      onClose={onClose}
    />
  );
}
