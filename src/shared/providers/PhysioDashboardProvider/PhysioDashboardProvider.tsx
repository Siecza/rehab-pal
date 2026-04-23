import { useEffect, useState } from 'react'
import { useAuth } from '../../hooks/Auth/useAuth'
import { completeAppointment, getCurrentAppointments } from '../../api/appointments'
import { getEntries } from '../../api/entries'
import {
  getCurrentPhysioClients,
  updateUserRehabInfoById,
} from '../../api/users'
import type { ApiAppointment } from '../../types/appointment'
import type { ApiEntry } from '../../types/entry'
import type { RehabFormValues } from '../../types/rehab'
import type { PhysioClient } from '../../types'
import { PhysioDashboardContext } from '../../hooks/PhysioDashboard/PhysioDashboardContext'

export const PhysioDashboardProvider = ({
  children,
}: {
  children: React.ReactNode
}) => {
  const { user } = useAuth()
  const [clients, setClients] = useState<PhysioClient[]>([])
  const [appointments, setAppointments] = useState<ApiAppointment[]>([])
  const [selectedClientEntries, setSelectedClientEntries] = useState<ApiEntry[]>([])
  const [selectedClientId, setSelectedClientId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadData = async () => {
    try {
      setLoading(true)
      setError('')

      const [clientData, appointmentData] = await Promise.all([
        getCurrentPhysioClients(),
        getCurrentAppointments(),
      ])

      setClients(clientData as PhysioClient[])
      setAppointments(appointmentData)
    } catch {
      setClients([])
      setAppointments([])
      setError('Failed to load physio dashboard')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void loadData()
  }, [])

  useEffect(() => {
    const loadEntries = async () => {
      if (!selectedClientId) {
        setSelectedClientEntries([])
        return
      }

      try {
        const entries = await getEntries(selectedClientId)
        setSelectedClientEntries(entries)
      } catch {
        setSelectedClientEntries([])
      }
    }

    void loadEntries()
  }, [selectedClientId])

  const saveRehabInfo = async (patientId: string, values: RehabFormValues) => {
    const updatedUser = (await updateUserRehabInfoById(
      patientId,
      values
    )) as PhysioClient
    setClients((current) =>
      current.map((c) =>
        c._id === updatedUser._id ? { ...c, ...updatedUser } : c
      )
    )
  }

  const completePhysioAppointment = async (appointmentId: string) => {
    await completeAppointment(appointmentId)
    const updatedAppointments = await getCurrentAppointments()
    setAppointments(updatedAppointments)
  }

  return (
    <PhysioDashboardContext.Provider
      value={{
        user,
        clients,
        appointments,
        selectedClientEntries,
        selectedClientId,
        setSelectedClientId,
        loading,
        error,
        saveRehabInfo,
        completePhysioAppointment,
        refresh: loadData,
      }}
    >
      {children}
    </PhysioDashboardContext.Provider>
  )
}