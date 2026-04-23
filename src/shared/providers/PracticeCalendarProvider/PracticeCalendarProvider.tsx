import { useEffect, useState } from 'react'
import {
  cancelAppointment,
  createAppointment,
  getPracticeAppointments,
  rescheduleAppointment,
  updateAppointmentDetails,
} from '../../api/appointments'
import { PracticeCalendarContext } from '../../hooks/PracticeCalendar/PracticeCalendarContext'
import type { ApiAppointment } from '../../types/appointment'
import type { CreateAppointmentFormValues } from '../../../components/modals/CreateAppointmentModal/CreateAppointmentModal'
import type { EditAppointmentFormValues } from '../../../components/modals/EditAppointmentModal/EditAppointmentModal'
import type { RescheduleAppointmentFormValues } from '../../../components/modals/RescheduleAppointmentModal/RescheduleAppointmentModal'

type Props = {
  children: React.ReactNode
}

export const PracticeCalendarProvider = ({ children }: Props) => {
  const [appointments, setAppointments] = useState<ApiAppointment[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadAppointments = async () => {
    const data = await getPracticeAppointments()
    setAppointments(data)
  }

  const refresh = async () => {
    try {
      setLoading(true)
      setError('')
      await loadAppointments()
    } catch (err) {
      console.error('Failed to load practice appointments:', err)
      setAppointments([])
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load practice appointments'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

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

  return (
    <PracticeCalendarContext.Provider
      value={{
        appointments,
        loading,
        error,
        refresh,
        createNewAppointment,
        editExistingAppointment,
        rescheduleExistingAppointment,
        cancelExistingAppointment,
      }}
    >
      {children}
    </PracticeCalendarContext.Provider>
  )
}