import { Box, Group, SegmentedControl, Slider, Text } from '@mantine/core'
import { IconDeviceFloppy } from '@tabler/icons-react'
import { useMemo, useState } from 'react'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import styles from './QuickEntryCard.module.scss'
import BaseButton from '../../baseComponents/BaseButton/BaseButton'

export type QuickEntryValues = {
  painLevel: number
  fatigue: number
  mobility: number
  confidence: number
  exerciseCompletion: 'none' | 'some' | 'all'
  responseToActivity: 'better' | 'same' | 'worse'
}

type QuickEntryCardProps = {
  onSave: (values: QuickEntryValues) => void
  disabled?: boolean
}

export default function QuickEntryCard({
  onSave,
  disabled = false,
}: QuickEntryCardProps) {
  const [painLevel, setPainLevel] = useState(5)
  const [fatigue, setFatigue] = useState(5)
  const [mobility, setMobility] = useState(5)
  const [confidence, setConfidence] = useState(5)
  const [exerciseCompletion, setExerciseCompletion] =
    useState<QuickEntryValues['exerciseCompletion']>('some')
  const [responseToActivity, setResponseToActivity] =
    useState<QuickEntryValues['responseToActivity']>('same')

  const mobilityLabel = useMemo(() => {
    if (mobility <= 3) return 'Low'
    if (mobility <= 7) return 'Moderate'
    return 'Good'
  }, [mobility])

  const confidenceLabel = useMemo(() => {
    if (confidence <= 3) return 'Low'
    if (confidence <= 7) return 'Moderate'
    return 'High'
  }, [confidence])

  return (
    <SectionCard title="Quick Entry" className={styles.card}>
      <Box className={styles.wrapper}>
        <Text className={styles.subtitle}>
          Save a fast update without using the chat
        </Text>

        <Box className={styles.metrics}>
          <Box className={styles.metric}>
            <Group justify="space-between" mb="xs">
              <Text className={styles.metricLabel}>Pain</Text>
              <Text className={styles.metricValue}>{painLevel}/10</Text>
            </Group>
            <Slider
              value={painLevel}
              onChange={setPainLevel}
              min={0}
              max={10}
              step={1}
              size="md"
              radius="xl"
              disabled={disabled}
            />
          </Box>

          <Box className={styles.metric}>
            <Group justify="space-between" mb="xs">
              <Text className={styles.metricLabel}>Fatigue</Text>
              <Text className={styles.metricValue}>{fatigue}/10</Text>
            </Group>
            <Slider
              value={fatigue}
              onChange={setFatigue}
              min={0}
              max={10}
              step={1}
              size="md"
              radius="xl"
              disabled={disabled}
            />
          </Box>

          <Box className={styles.metric}>
            <Group justify="space-between" mb="xs">
              <Text className={styles.metricLabel}>Mobility</Text>
              <Text className={styles.metricValue}>
                {mobility}/10 · {mobilityLabel}
              </Text>
            </Group>
            <Slider
              value={mobility}
              onChange={setMobility}
              min={0}
              max={10}
              step={1}
              size="md"
              radius="xl"
              disabled={disabled}
            />
          </Box>

          <Box className={styles.metric}>
            <Group justify="space-between" mb="xs">
              <Text className={styles.metricLabel}>Confidence</Text>
              <Text className={styles.metricValue}>
                {confidence}/10 · {confidenceLabel}
              </Text>
            </Group>
            <Slider
              value={confidence}
              onChange={setConfidence}
              min={0}
              max={10}
              step={1}
              size="md"
              radius="xl"
              disabled={disabled}
            />
          </Box>
        </Box>

        <Box className={styles.secondaryRow}>
          <Box className={styles.secondaryMetric}>
            <Text className={styles.metricLabel}>Exercise Completion</Text>
            <SegmentedControl
              fullWidth
              radius="xl"
              value={exerciseCompletion}
              onChange={(value) =>
                setExerciseCompletion(value as QuickEntryValues['exerciseCompletion'])
              }
              data={[
                { label: 'None', value: 'none' },
                { label: 'Some', value: 'some' },
                { label: 'All', value: 'all' },
              ]}
              disabled={disabled}
            />
          </Box>

          <Box className={styles.secondaryMetric}>
            <Text className={styles.metricLabel}>Response to Activity</Text>
            <SegmentedControl
              fullWidth
              radius="xl"
              value={responseToActivity}
              onChange={(value) =>
                setResponseToActivity(value as QuickEntryValues['responseToActivity'])
              }
              data={[
                { label: 'Better', value: 'better' },
                { label: 'Same', value: 'same' },
                { label: 'Worse', value: 'worse' },
              ]}
              disabled={disabled}
            />
          </Box>
        </Box>

        <Group justify="flex-end" className={styles.actions}>
          <BaseButton
            radius="xl"
            leftSection={<IconDeviceFloppy size={16} />}
            onClick={() =>
              onSave({
                painLevel,
                fatigue,
                mobility,
                confidence,
                exerciseCompletion,
                responseToActivity,
              })
            }
            className={styles.saveButton}
            disabled={disabled}
          >
            Save Entry
          </BaseButton>
        </Group>
      </Box>
    </SectionCard>
  )
}