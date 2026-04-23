import type { AppointmentStatus } from "../constants/appointmentConstants";

export type ApiAppointment = {
  _id: string;
  patientId: string;
  patientName: string;
  physiotherapistId: string;
  physiotherapistName: string;
  date: string;
  time: string;
  durationMinutes: number;
  type: string;
  status: AppointmentStatus;
  notes?: string | null;
  createdByUserId: string;
  createdAt: string;
  updatedAt: string;
};