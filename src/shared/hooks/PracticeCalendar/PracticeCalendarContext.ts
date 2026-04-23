import { createContext } from "react";
import type {
  ApiAppointment,
  CreateAppointmentFormValues,
  EditAppointmentFormValues,
  RescheduleAppointmentFormValues,
} from "../../types/appointment";

export type PracticeCalendarContextType = {
  appointments: ApiAppointment[];
  loading: boolean;
  error: string;
  refresh: () => Promise<void>;
  createNewAppointment: (values: CreateAppointmentFormValues) => Promise<void>;
  editExistingAppointment: (
    appointmentId: string,
    values: EditAppointmentFormValues
  ) => Promise<void>;
  rescheduleExistingAppointment: (
    appointmentId: string,
    currentType: string,
    currentNotes: string,
    values: RescheduleAppointmentFormValues
  ) => Promise<void>;
  cancelExistingAppointment: (appointmentId: string) => Promise<void>;
};

export const PracticeCalendarContext =
  createContext<PracticeCalendarContextType | null>(null);
