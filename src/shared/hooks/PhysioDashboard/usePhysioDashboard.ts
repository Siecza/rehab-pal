import { useContext } from 'react'
import { PhysioDashboardContext } from './PhysioDashboardContext'

export const usePhysioDashboard = () => {
  const ctx = useContext(PhysioDashboardContext)
  if (!ctx) {
    throw new Error('usePhysioDashboard must be used within PhysioDashboardProvider')
  }

  return ctx
}