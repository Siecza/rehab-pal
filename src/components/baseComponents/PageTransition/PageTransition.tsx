import { motion } from 'framer-motion'
import { useAppReducedMotion } from '../../../shared/hooks/useAppReducedMotion/useAppReducedMotion'
import { Box } from '@mantine/core'
import type { ReactNode } from 'react'

type PageTransitionProps = {
  children: ReactNode
  routeKey: string
}

export default function PageTransition({
  children,
  routeKey,
}: PageTransitionProps) {
  const shouldReduceMotion = useAppReducedMotion()

  if (shouldReduceMotion) {
    return <Box key={routeKey}>{children}</Box>
  }

  return (
    <motion.div
      key={routeKey}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}