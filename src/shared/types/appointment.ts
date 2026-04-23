export type AppointmentStatus =
  | 'completed'
  | 'upcoming'
  | 'cancelled'
  | 'rescheduled'

export type ApiAppointment = {
  _id: string
  patientId: string
  patientName: string
  physiotherapistId: string
  physiotherapistName: string
  date: string
  time: string
  durationMinutes: number
  type: string
  status: AppointmentStatus
  notes?: string | null
  createdByUserId: string
  createdAt: string
  updatedAt: string
}

export type AppointmentViewItem = {
  id: string
  userId: string
  physioUserId: string
  patientName: string
  physiotherapistName: string
  with?: string
  date: string
  time: string
  durationMinutes: number
  status: AppointmentStatus
  type: string
  notes: string
}

export type AppointmentsResponse = {
  data?: ApiAppointment[]
  message?: string
}

export type AppointmentResponse = {
  data?: ApiAppointment
  message?: string
}