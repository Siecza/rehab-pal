import { Box, Group, Loader, Text } from '@mantine/core'
import type { ReactNode } from 'react'
import styles from './GenerateSummaryBar.module.scss'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import BaseButton from '../../baseComponents/BaseButton/BaseButton'
import BaseInputField from '../../baseComponents/BaseInputField/BaseInputField'
import { IconCheck } from '@tabler/icons-react'

export type SummaryPreset = '7d' | '14d' | '28d' | 'month' | 'custom'

type GenerateSummaryBarProps = {
  activePreset: SummaryPreset
  fromDate: string
  toDate: string
  entryCount: number
  onPresetSelect: (preset: SummaryPreset) => void
  onFromDateChange: (value: string) => void
  onToDateChange: (value: string) => void
  onGenerate: () => void
  topContent?: ReactNode
  isGenerating?: boolean
}

export default function GenerateSummaryBar({
  activePreset,
  fromDate,
  toDate,
  entryCount,
  onPresetSelect,
  onFromDateChange,
  onToDateChange,
  onGenerate,
  topContent,
  isGenerating = false,
}: GenerateSummaryBarProps) {
  const showCustomDates = activePreset === 'custom'

  return (
    <SectionCard title="Generate Summary" className={styles.card}>
      <Box className={styles.wrapper}>
        {topContent && <Box className={styles.topContent}>{topContent}</Box>}

        <Box className={styles.layout}>
          <Box className={styles.leftSide}>
            <Text className={styles.subtitle}>
              Select a period of time and generate a summary from saved entries.
            </Text>

            <Group gap="sm" className={styles.presetGroup}>
              <BaseButton
                leftSection={activePreset === '7d' ? <IconCheck size={14} /> : undefined}
                radius="xl"
                variant={activePreset === '7d' ? 'filled' : 'light'}
                className={activePreset === '7d' ? styles.presetButtonActive : styles.presetButton}
                aria-pressed={activePreset === '7d'}
                onClick={() => onPresetSelect('7d')}
              >
                7 Days
              </BaseButton>

              <BaseButton
                leftSection={activePreset === '14d' ? <IconCheck size={14} /> : undefined}
                radius="xl"
                variant={activePreset === '14d' ? 'filled' : 'light'}
                className={activePreset === '14d' ? styles.presetButtonActive : styles.presetButton}
                aria-pressed={activePreset === '14d'}
                onClick={() => onPresetSelect('14d')}
              >
                14 Days
              </BaseButton>

              <BaseButton
                leftSection={activePreset === '28d' ? <IconCheck size={14} /> : undefined}
                radius="xl"
                variant={activePreset === '28d' ? 'filled' : 'light'}
                className={activePreset === '28d' ? styles.presetButtonActive : styles.presetButton}
                aria-pressed={activePreset === '28d'}
                onClick={() => onPresetSelect('28d')}
              >
                28 Days
              </BaseButton>

              <BaseButton
                leftSection={activePreset === 'month' ? <IconCheck size={14} /> : undefined}
                radius="xl"
                variant={activePreset === 'month' ? 'filled' : 'light'}
                className={activePreset === 'month' ? styles.presetButtonActive : styles.presetButton}
                aria-pressed={activePreset === 'month'}
                onClick={() => onPresetSelect('month')}
              >
                This Month
              </BaseButton>

              <BaseButton
                leftSection={activePreset === 'custom' ? <IconCheck size={14} /> : undefined}
                radius="xl"
                variant={showCustomDates ? 'filled' : 'light'}
                className={showCustomDates ? styles.presetButtonActive : styles.presetButton}
                onClick={() => onPresetSelect('custom')}
              >
                Custom Dates
              </BaseButton>

              {showCustomDates && (
                <>
                  <BaseInputField
                    type="date"
                    value={fromDate}
                    onChange={(event) => onFromDateChange(event.currentTarget.value)}
                    className={styles.dateInput}
                  />

                  <BaseInputField
                    type="date"
                    value={toDate}
                    onChange={(event) => onToDateChange(event.currentTarget.value)}
                    className={styles.dateInput}
                  />
                </>
              )}
            </Group>
          </Box>

          <Box className={styles.rightSide}>
            <Box className={styles.rangePreview}>
              <Text className={styles.rangeLabel}>Selected Range</Text>
              <Text className={styles.rangeValue}>
                {fromDate} → {toDate}
              </Text>
              <Text className={styles.rangeMeta}>
                {entryCount} {entryCount === 1 ? 'entry' : 'entries'} found
              </Text>
            </Box>

            <BaseButton
              radius="xl"
              onClick={onGenerate}
              className={styles.generateButton}
              disabled={isGenerating}
              leftSection={isGenerating ? <Loader size={14} color="white" /> : undefined}
            >
              {isGenerating ? 'Generating...' : 'Generate Summary'}
            </BaseButton>
          </Box>
        </Box>
      </Box>
    </SectionCard>
  )
}