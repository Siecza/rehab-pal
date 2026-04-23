import { Box, Card, Group, Text } from '@mantine/core'
import type { ReactNode } from 'react'
import styles from './SectionCard.module.scss'

type SectionCardProps = {
  title?: string
  children: ReactNode
  rightSection?: ReactNode
  headerContent?: ReactNode
  showHeader?: boolean
  className?: string
  contentClassName?: string
  wrapperClassName?: string
}

export default function SectionCard({
  title,
  children,
  rightSection,
  headerContent,
  showHeader = true,
  className,
  contentClassName,
  wrapperClassName,
}: SectionCardProps) {
  const shouldRenderHeader = showHeader && (title || rightSection || headerContent)

  return (
    <Card
      withBorder
      radius="md"
      p="lg"
      shadow="sm"
      h="100%"
      className={['surface-card', styles.card, className].filter(Boolean).join(' ')}
    >
      <Box className={styles.glow} />

      <Box className={[styles.wrapper, wrapperClassName].filter(Boolean).join(' ')}>
        {shouldRenderHeader && (
          <Group className={styles.header} justify="space-between" align="flex-start">
            <Box className={styles.headerMain}>
              {headerContent ?? (
                title ? (
                  <Text className={`${styles.title} text-section-title`}>{title}</Text>
                ) : null
              )}
            </Box>

            {rightSection && <Box className={styles.rightSection}>{rightSection}</Box>}
          </Group>
        )}

        <Box className={[styles.content, contentClassName].filter(Boolean).join(' ')}>
          {children}
        </Box>
      </Box>
    </Card>
  )
}