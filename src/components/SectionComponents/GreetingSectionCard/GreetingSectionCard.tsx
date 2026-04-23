import { Box, Text } from '@mantine/core'
import styles from './GreetingSectionCard.module.scss'

type GreetingSectionCardProps = {
  title: string
  subtitle: string
}

export default function GreetingSectionCard({
  title,
  subtitle,
}: GreetingSectionCardProps) {
  return (
    <Box className={styles.wrapper}>
      <Text className={styles.title}>{title}</Text>
      <Text className={styles.subtitle}>{subtitle}</Text>
    </Box>
  )
}