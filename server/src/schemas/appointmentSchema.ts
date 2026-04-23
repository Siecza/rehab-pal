import { z } from "zod";
import { APPOINTMENT_STATUSES } from "../constants/appointmentConstants";

export const createAppointmentSchema = z.object({
  patientId: z.string().min(1, "Patient is required"),
  physiotherapistId: z.string().min(1, "Physiotherapist is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  durationMinutes: z.number().int().min(15).max(240),
  type: z.string().trim().min(1, "Appointment type is required"),
  notes: z.string().trim().optional().nullable(),
});

export const updateAppointmentSchema = z.object({
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  durationMinutes: z.number().int().min(15).max(240),
  type: z.string().trim().min(1, "Appointment type is required"),
  notes: z.string().trim().optional().nullable(),
  status: z.enum(APPOINTMENT_STATUSES).optional(),
});

export const updateAppointmentDetailsSchema = z.object({
  type: z.string().trim().min(1, "Appointment type is required"),
  notes: z.string().trim().optional().nullable(),
});

export const cancelAppointmentSchema = z.object({
  notes: z.string().trim().optional().nullable(),
});

export const rescheduleAppointmentSchema = z.object({
  date: z.string().min(1, "Date is required"),
  time: z.string().min(1, "Time is required"),
  durationMinutes: z.number().int().min(15).max(240),
  type: z.string().trim().min(1, "Appointment type is required"),
  notes: z.string().trim().optional().nullable(),
});