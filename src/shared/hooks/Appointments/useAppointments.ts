import { useContext } from 'react'
import { AppointmentsContext } from './AppointmentsContext'

export const useAppointments = () => {
  const ctx = useContext(AppointmentsContext)
  if (!ctx) {
    throw new Error('useAppointments must be used within AppointmentsProvider')
  }

  return ctx
}