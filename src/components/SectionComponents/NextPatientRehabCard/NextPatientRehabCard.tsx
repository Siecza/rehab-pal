import { Box, Group, Text } from '@mantine/core'
import { IconEdit, IconNotes } from '@tabler/icons-react'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import BaseButton from '../../baseComponents/BaseButton/BaseButton'
import styles from './NextPatientRehabCard.module.scss'

type NextPatientRehabCardProps = {
  patientName: string
  injury: string
  injuryDate: string
  operationDate: string
  recoveryWeek: string
  physiotherapist: string
  phase: string
  affectedSide: string
  onViewInjuryHistory?: () => void
  onEditRehab?: () => void
}

type RehabRowProps = {
  label: string
  value: string
}

function RehabRow({ label, value }: RehabRowProps) {
  return (
    <Box className={styles.row}>
      <Text className={styles.label}>{label}</Text>
      <Text className={styles.value}>{value}</Text>
    </Box>
  )
}

export default function NextPatientRehabCard({
  patientName,
  injury,
  injuryDate,
  operationDate,
  recoveryWeek,
  physiotherapist,
  phase,
  affectedSide,
  onViewInjuryHistory,
  onEditRehab,
}: NextPatientRehabCardProps) {
  return (
    <SectionCard
      title={`Next Patient Rehab Information — ${patientName}`}
      className={styles.card}
      rightSection={
        <Group gap="sm">
          {onViewInjuryHistory && (
            <BaseButton
              size="sm"
              radius="xl"
              variant="subtle"
              leftSection={<IconNotes size={16} />}
              onClick={onViewInjuryHistory}
            >
              Notes
            </BaseButton>
          )}

          {onEditRehab && (
            <BaseButton
              size="sm"
              radius="xl"
              variant="light"
              leftSection={<IconEdit size={16} />}
              onClick={onEditRehab}
            >
              Edit Rehab
            </BaseButton>
          )}
        </Group>
      }
    >
      <Box className={styles.grid}>
        <RehabRow label="Injury" value={injury} />
        <RehabRow label="Injury Date" value={injuryDate} />
        <RehabRow label="Operation Date" value={operationDate} />
        <RehabRow label="Recovery Week" value={recoveryWeek} />
        <RehabRow label="Physiotherapist" value={physiotherapist} />
        <RehabRow label="Phase" value={phase} />
        <RehabRow label="Affected Side" value={affectedSide} />
      </Box>
    </SectionCard>
  )
}