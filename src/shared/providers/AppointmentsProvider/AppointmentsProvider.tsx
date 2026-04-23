import { useEffect, useState } from 'react'
import { useAuth } from '../../hooks/Auth/useAuth'
import {
  cancelAppointment,
  completeAppointment,
  createAppointment,
  getCurrentAppointments,
  rescheduleAppointment,
  updateAppointmentDetails,
} from '../../api/appointments'
import { getCurrentPhysioClients } from '../../api/users'
import { AppointmentsContext } from '../../hooks/Appointments/AppointmentsContext'
import type { ApiAppointment } from '../../types/appointment'
import type { ApiUser } from '../../types/user'
import type { CreateAppointmentFormValues } from '../../../components/modals/CreateAppointmentModal/CreateAppointmentModal'
import type { EditAppointmentFormValues } from '../../../components/modals/EditAppointmentModal/EditAppointmentModal'
import type { RescheduleAppointmentFormValues } from '../../../components/modals/RescheduleAppointmentModal/RescheduleAppointmentModal'

type Props = {
  children: React.ReactNode
}

export const AppointmentsProvider = ({ children }: Props) => {
  const { user } = useAuth()
  const isPhysio = user?.roles.includes('physio') ?? false

  const [appointments, setAppointments] = useState<ApiAppointment[]>([])
  const [clients, setClients] = useState<ApiUser[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadAppointments = async () => {
    const data = await getCurrentAppointments()
    setAppointments(data)
  }

  const loadClients = async () => {
    if (!isPhysio) {
      setClients([])
      return
    }

    const data = await getCurrentPhysioClients()
    setClients(data)
  }

  const refresh = async () => {
    try {
      setLoading(true)
      setError('')

      await Promise.all([loadAppointments(), loadClients()])
    } catch (err) {
      console.error('Failed to load appointments page data:', err)
      setAppointments([])
      setClients([])
      setError(
        err instanceof Error ? err.message : 'Failed to load appointments'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPhysio])

  const createNewAppointment = async (
    values: CreateAppointmentFormValues
  ): Promise<void> => {
    if (!values.date) {
      throw new Error('Date is required')
    }

    await createAppointment({
      patientId: values.patientId,
      physiotherapistId: values.physiotherapistId,
      date: values.date.toISOString().split('T')[0],
      time: values.time,
      durationMinutes: values.durationMinutes,
      type: values.type,
      notes: values.notes || null,
    })

    await loadAppointments()
  }

  const editExistingAppointment = async (
    appointmentId: string,
    values: EditAppointmentFormValues
  ): Promise<void> => {
    await updateAppointmentDetails(appointmentId, {
      type: values.type,
      notes: values.notes || null,
    })

    await loadAppointments()
  }

  const rescheduleExistingAppointment = async (
    appointmentId: string,
    currentType: string,
    currentNotes: string,
    values: RescheduleAppointmentFormValues
  ): Promise<void> => {
    if (!values.date) {
      throw new Error('Date is required')
    }

    await rescheduleAppointment(appointmentId, {
      date: values.date.toISOString().split('T')[0],
      time: values.time,
      durationMinutes: values.durationMinutes,
      type: currentType,
      notes: currentNotes || null,
    })

    await loadAppointments()
  }

  const cancelExistingAppointment = async (
    appointmentId: string
  ): Promise<void> => {
    await cancelAppointment(appointmentId)
    await loadAppointments()
  }

  const completeExistingAppointment = async (
    appointmentId: string
  ): Promise<void> => {
    await completeAppointment(appointmentId)
    await loadAppointments()
  }

  return (
    <AppointmentsContext.Provider
      value={{
        appointments,
        clients,
        loading,
        error,
        refresh,
        createNewAppointment,
        editExistingAppointment,
        rescheduleExistingAppointment,
        cancelExistingAppointment,
        completeExistingAppointment,
      }}
    >
      {children}
    </AppointmentsContext.Provider>
  )
}