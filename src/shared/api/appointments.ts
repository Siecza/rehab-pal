import { API_BASE_URL } from '../constants/apiConstants'
import type { ApiAppointment, AppointmentResponse, AppointmentsResponse } from '../types/appointment'

export const getCurrentAppointments = async (): Promise<ApiAppointment[]> => {
  const res = await fetch(`${API_BASE_URL}/api/appointments/current`, {
    credentials: 'include',
  })

  const data: AppointmentsResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to fetch appointments')
  }

  return data.data
}

export const createAppointment = async (values: {
  patientId: string
  physiotherapistId: string
  date: string
  time: string
  durationMinutes: number
  type: string
  notes?: string | null
}) => {
  const res = await fetch(`${API_BASE_URL}/api/appointments`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  })

  const data: AppointmentResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to create appointment')
  }

  return data.data
}

export const updateAppointment = async (
  appointmentId: string,
  values: {
    date: string
    time: string
    durationMinutes: number
    type: string
    notes?: string | null
  }
) => {
  const res = await fetch(`${API_BASE_URL}/api/appointments/${appointmentId}`, {
    method: 'PUT',
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(values),
  })

  const data: AppointmentResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to update appointment')
  }

  return data.data
}

export const cancelAppointment = async (
  appointmentId: string,
  notes?: string | null
) => {
  const res = await fetch(
    `${API_BASE_URL}/api/appointments/${appointmentId}/cancel`,
    {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        notes: notes ?? null,
      }),
    }
  )

  const data: AppointmentResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to cancel appointment')
  }

  return data.data
}

export const updateAppointmentDetails = async (
    id: string,
    values: {
      type: string
      notes: string | null
    }
  ) => {
    const res = await fetch(`${API_BASE_URL}/api/appointments/${id}/details`, {
      method: 'PUT',
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(values),
    })
  
    const data = await res.json()
  
    if (!res.ok || !data.data) {
      throw new Error(data.message || 'Failed to update appointment')
    }
  
    return data.data
  }

  export const rescheduleAppointment = async (
    appointmentId: string,
    values: {
      date: string
      time: string
      durationMinutes: number
      type: string
      notes?: string | null
    }
  ) => {
    const res = await fetch(
      `${API_BASE_URL}/api/appointments/${appointmentId}/reschedule`,
      {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values),
      }
    )
  
    const data: AppointmentResponse = await res.json()
  
    if (!res.ok || !data.data) {
      throw new Error(data.message || 'Failed to reschedule appointment')
    }
  
    return data.data
  }

  export const getPracticeAppointments = async (): Promise<ApiAppointment[]> => {
    const res = await fetch(`${API_BASE_URL}/api/appointments/practice`, {
      credentials: 'include',
    })
  
    const data: AppointmentsResponse = await res.json()
  
    if (!res.ok || !data.data) {
      throw new Error(data.message || 'Failed to fetch practice appointments')
    }
  
    return data.data
  }

  export const completeAppointment = async (appointmentId: string) => {
    const res = await fetch(
      `${API_BASE_URL}/api/appointments/${appointmentId}/complete`,
      {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
  
    const data: AppointmentResponse = await res.json()
  
    if (!res.ok || !data.data) {
      throw new Error(data.message || 'Failed to complete appointment')
    }
  
    return data.data
  }