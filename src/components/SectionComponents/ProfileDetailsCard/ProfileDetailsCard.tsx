import { Box, Text } from '@mantine/core'
import type { ReactNode } from 'react'
import SectionCard from '../../baseComponents/SectionCard/SectionCard'
import styles from './ProfileDetailsCard.module.scss'

type DetailItem = {
  label: string
  value: string
}

type ProfileDetailsCardProps = {
  title: string
  items: DetailItem[]
  rightSection?: ReactNode
}

export default function ProfileDetailsCard({
  title,
  items,
  rightSection,
}: ProfileDetailsCardProps) {
  return (
    <SectionCard title={title} rightSection={rightSection}>
      <Box className={styles.list}>
        {items.map((item) => (
          <Box key={item.label} className={styles.item}>
            <Text className={styles.label}>{item.label}</Text>
            <Text className={styles.value}>{item.value}</Text>
          </Box>
        ))}
      </Box>
    </SectionCard>
  )
}