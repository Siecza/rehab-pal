import dayjs from 'dayjs'
import { Box, Group, Text } from '@mantine/core'
import type { ApiEntry } from '../../../shared/types/entry'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import styles from './LastEntryCard.module.scss'

type LastEntryCardProps = {
  entry: ApiEntry | null
}

type MetricItemProps = {
  label: string
  value: string
}

function MetricItem({ label, value }: MetricItemProps) {
  return (
    <Box className={styles.metricItem}>
      <Text className={styles.metricLabel}>{label}</Text>
      <Text className={styles.metricValue}>{value}</Text>
    </Box>
  )
}

function formatValue(value: number | null) {
  return value !== null ? `${value}/10` : '—'
}

export default function LastEntryCard({ entry }: LastEntryCardProps) {
  return (
    <SectionCard title="Last Entry" className={styles.card}>
      {entry ? (
        <Box className={styles.wrapper}>
          <Group justify="space-between" align="center" className={styles.headerRow}>
            <Text className={styles.dateLabel}>
              {dayjs(entry.entryDate).format('D MMM YYYY')}
            </Text>
          </Group>

          {/* Metrics */}
          <Box className={styles.metricsGrid}>
            <MetricItem label="Pain" value={formatValue(entry.painLevel)} />
            <MetricItem label="Fatigue" value={formatValue(entry.fatigue)} />
            <MetricItem label="Mobility" value={formatValue(entry.mobility)} />
            <MetricItem label="Confidence" value={formatValue(entry.confidence)} />
          </Box>

          {/* Notes */}
          {entry.notes && (
            <Box className={styles.notesCard}>
              <Text className={styles.notesLabel}>Latest Note</Text>
              <Text className={styles.notesValue}>{entry.notes}</Text>
            </Box>
          )}
        </Box>
      ) : (
        <Box className={styles.emptyState}>
          <Text className={styles.emptyTitle}>No entries yet</Text>
          <Text className={styles.emptyText}>
            Start your first daily entry to see your latest update here.
          </Text>
        </Box>
      )}
    </SectionCard>
  )
}