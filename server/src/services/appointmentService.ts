import {
  cancelAppointmentById,
  createAppointment,
  findAllPracticeAppointments,
  findAppointmentById,
  findAppointmentsByPatientId,
  findAppointmentsByPhysiotherapistId,
  rescheduleAppointmentById,
} from "../dataAccess/appointmentRepository";
import { canPhysiotherapistAccessClient } from "./userService";
import type { ApiAppointment } from "../types/appointment";
import { AppointmentModel } from "../models/Appointment";
import dayjs from "dayjs";
import { createNotificationForUser } from "./notificationService";
import { NOTIFICATION_LINKS } from "../constants/notificationConstants";
import { getUserAppointmentNotificationPreference } from "../dataAccess/userRepository";

type PopulatedUserLike =
  | {
      _id?: unknown;
      firstName?: unknown;
      lastName?: unknown;
    }
  | string
  | null
  | undefined;

type PopulatedAppointmentLike = {
  _id: unknown;
  patientId: PopulatedUserLike;
  physiotherapistId: PopulatedUserLike;
  date: string;
  time: string;
  durationMinutes: number;
  type: string;
  status: ApiAppointment["status"];
  notes?: string | null;
  createdByUserId: unknown;
  createdAt: Date | string;
  updatedAt: Date | string;
};

const doAppointmentsOverlap = (
  startA: string,
  endA: string,
  startB: string,
  endB: string
) => {
  return startA < endB && startB < endA;
};

export const hasOverlappingAppointment = async ({
  physiotherapistId,
  date,
  time,
  durationMinutes,
  excludeAppointmentId,
}: {
  physiotherapistId: string;
  date: string;
  time: string;
  durationMinutes: number;
  excludeAppointmentId?: string;
}) => {
  const existingAppointments = await AppointmentModel.find({
    physiotherapistId,
    date,
    status: { $in: ["upcoming", "rescheduled"] },
    ...(excludeAppointmentId ? { _id: { $ne: excludeAppointmentId } } : {}),
  }).lean();

  const newStart = dayjs(`${date} ${time}`, "YYYY-MM-DD HH:mm");
  const newEnd = newStart.add(durationMinutes, "minute");

  return existingAppointments.some((appointment) => {
    const existingStart = dayjs(
      `${appointment.date} ${appointment.time}`,
      "YYYY-MM-DD HH:mm"
    );
    const existingEnd = existingStart.add(
      appointment.durationMinutes,
      "minute"
    );

    return doAppointmentsOverlap(
      newStart.toISOString(),
      newEnd.toISOString(),
      existingStart.toISOString(),
      existingEnd.toISOString()
    );
  });
};

const getUserId = (value: PopulatedUserLike) => {
  if (!value) return "";

  if (typeof value === "string") {
    return value;
  }

  if ("_id" in value && value._id) {
    return String(value._id);
  }

  return "";
};

const getUserFullName = (value: PopulatedUserLike) => {
  if (!value || typeof value === "string") {
    return "";
  }

  const firstName = typeof value.firstName === "string" ? value.firstName : "";
  const lastName = typeof value.lastName === "string" ? value.lastName : "";

  return `${firstName} ${lastName}`.trim();
};

const mapAppointmentToApi = (
  appointment: PopulatedAppointmentLike
): ApiAppointment => {
  return {
    _id: String(appointment._id),
    patientId: getUserId(appointment.patientId),
    patientName: getUserFullName(appointment.patientId),
    physiotherapistId: getUserId(appointment.physiotherapistId),
    physiotherapistName: getUserFullName(appointment.physiotherapistId),
    date: appointment.date,
    time: appointment.time,
    durationMinutes: appointment.durationMinutes,
    type: appointment.type,
    status: appointment.status,
    notes: appointment.notes ?? null,
    createdByUserId: String(appointment.createdByUserId),
    createdAt: new Date(appointment.createdAt).toISOString(),
    updatedAt: new Date(appointment.updatedAt).toISOString(),
  };
};

const createAppointmentNotificationIfEnabled = async ({
  userId,
  type,
  title,
  message,
  link,
}: {
  userId: string;
  type: "appointment_created" | "appointment_updated" | "appointment_cancelled";
  title: string;
  message: string;
  link: string;
}) => {
  const preference = await getUserAppointmentNotificationPreference(userId);

  if (!preference?.appointmentNotifications) {
    return;
  }

  await createNotificationForUser({
    userId,
    type,
    title,
    message,
    link,
  });
};

export const getCurrentUserAppointments = async (
  userId: string,
  roles: string[]
) => {
  if (roles.includes("patient")) {
    const appointments = await findAppointmentsByPatientId(userId);
    return appointments.map((appointment) =>
      mapAppointmentToApi(appointment as PopulatedAppointmentLike)
    );
  }

  if (roles.includes("physio")) {
    const appointments = await findAppointmentsByPhysiotherapistId(userId);
    return appointments.map((appointment) =>
      mapAppointmentToApi(appointment as PopulatedAppointmentLike)
    );
  }

  return [];
};

export const createNewAppointment = async (
  sessionUserId: string,
  sessionRoles: string[],
  input: {
    patientId: string;
    physiotherapistId: string;
    date: string;
    time: string;
    durationMinutes: number;
    type: string;
    notes?: string | null;
  }
) => {
  const isAdmin = sessionRoles.includes("admin");
  const isPhysio = sessionRoles.includes("physio");

  if (!isAdmin && !isPhysio) {
    throw new Error("Unauthorised");
  }

  if (isPhysio && !isAdmin) {
    if (input.physiotherapistId !== sessionUserId) {
      throw new Error(
        "Physiotherapists can only create appointments for themselves."
      );
    }

    const canAccessClient = await canPhysiotherapistAccessClient(
      input.patientId,
      sessionUserId
    );

    if (!canAccessClient) {
      throw new Error("You can only create appointments for your own clients.");
    }
  }

  const hasOverlap = await hasOverlappingAppointment({
    physiotherapistId: input.physiotherapistId,
    date: input.date,
    time: input.time,
    durationMinutes: input.durationMinutes,
  });

  if (hasOverlap) {
    throw new Error(
      "This physiotherapist already has an overlapping appointment."
    );
  }

  const createdAppointment = await createAppointment({
    ...input,
    createdByUserId: sessionUserId,
  });

  const populatedAppointment = await createdAppointment.populate([
    { path: "patientId", select: "firstName lastName" },
    { path: "physiotherapistId", select: "firstName lastName" },
  ]);

  const mappedAppointment = mapAppointmentToApi(
    populatedAppointment.toObject() as PopulatedAppointmentLike
  );

  await createAppointmentNotificationIfEnabled({
    userId: mappedAppointment.patientId,
    type: "appointment_created",
    title: "New appointment booked",
    message: `You have a ${mappedAppointment.type} appointment on ${mappedAppointment.date} at ${mappedAppointment.time}.`,
    link: NOTIFICATION_LINKS.appointments,
  });

  return mappedAppointment;
};

export const canManageAppointment = async (
  appointmentId: string,
  sessionUserId: string,
  sessionRoles: string[]
) => {
  const isAdmin = sessionRoles.includes("admin");
  const isPhysio = sessionRoles.includes("physio");

  if (!isAdmin && !isPhysio) {
    return false;
  }

  const appointment = await findAppointmentById(appointmentId);

  if (!appointment) {
    return false;
  }

  if (isAdmin) {
    return true;
  }

  return (
    String((appointment.physiotherapistId as { _id?: unknown })?._id) ===
    sessionUserId
  );
};

export const rescheduleExistingAppointment = async (
  appointmentId: string,
  sessionUserId: string,
  sessionRoles: string[],
  input: {
    date: string;
    time: string;
    durationMinutes: number;
    type: string;
    notes?: string | null;
  }
) => {
  const canManage = await canManageAppointment(
    appointmentId,
    sessionUserId,
    sessionRoles
  );

  if (!canManage) {
    throw new Error("Unauthorised");
  }

  const existingAppointment = await findAppointmentById(appointmentId);

  if (!existingAppointment) {
    throw new Error("Appointment not found");
  }

  const physiotherapistId =
    typeof existingAppointment.physiotherapistId === "string"
      ? existingAppointment.physiotherapistId
      : String(existingAppointment.physiotherapistId?._id ?? "");

  const hasOverlap = await hasOverlappingAppointment({
    physiotherapistId,
    date: input.date,
    time: input.time,
    durationMinutes: input.durationMinutes,
    excludeAppointmentId: appointmentId,
  });

  if (hasOverlap) {
    throw new Error(
      "This physiotherapist already has an overlapping appointment."
    );
  }

  const updatedAppointment = await rescheduleAppointmentById(appointmentId, {
    date: input.date,
    time: input.time,
    durationMinutes: input.durationMinutes,
    type: input.type,
    notes: input.notes ?? null,
  });

  if (!updatedAppointment) {
    throw new Error("Appointment not found");
  }
  const mappedAppointment = mapAppointmentToApi(
    updatedAppointment.toObject() as PopulatedAppointmentLike
  );

  await createAppointmentNotificationIfEnabled({
    userId: mappedAppointment.patientId,
    type: "appointment_updated",
    title: "Appointment rescheduled",
    message: `Your ${mappedAppointment.type} appointment has been moved to ${mappedAppointment.date} at ${mappedAppointment.time}.`,
    link: NOTIFICATION_LINKS.appointments,
  });

  return mappedAppointment;
};

export const cancelExistingAppointment = async (
  appointmentId: string,
  sessionUserId: string,
  sessionRoles: string[],
  notes?: string | null
) => {
  const canManage = await canManageAppointment(
    appointmentId,
    sessionUserId,
    sessionRoles
  );

  if (!canManage) {
    throw new Error("Unauthorised");
  }

  const updatedAppointment = await cancelAppointmentById(appointmentId, notes);

  if (!updatedAppointment) {
    throw new Error("Appointment not found");
  }

  const mappedAppointment = mapAppointmentToApi(
    updatedAppointment.toObject() as PopulatedAppointmentLike
  );

  await createAppointmentNotificationIfEnabled({
    userId: mappedAppointment.patientId,
    type: "appointment_cancelled",
    title: "Appointment cancelled",
    message: `Your ${mappedAppointment.type} appointment on ${mappedAppointment.date} at ${mappedAppointment.time} has been cancelled.`,
    link: NOTIFICATION_LINKS.appointments,
  });

  return mappedAppointment;
};

export const updateAppointmentDetails = async (
  appointmentId: string,
  data: {
    type: string;
    notes: string | null;
  }
) => {
  return AppointmentModel.findByIdAndUpdate(
    appointmentId,
    {
      type: data.type,
      notes: data.notes,
    },
    { returnDocument: "after" }
  );
};

export const getPracticeAppointments = async (roles: string[]) => {
  const isAdmin = roles.includes("admin");
  const isPhysio = roles.includes("physio");

  if (!isAdmin && !isPhysio) {
    throw new Error("Unauthorised");
  }

  const appointments = await findAllPracticeAppointments();

  return appointments.map((appointment) =>
    mapAppointmentToApi(appointment as PopulatedAppointmentLike)
  );
};

export const completeAppointmentById = async (appointmentId: string) => {
  const updatedAppointment = await AppointmentModel.findByIdAndUpdate(
    appointmentId,
    {
      status: "completed",
    },
    {
      returnDocument: "after",
    }
  );

  if (!updatedAppointment) {
    return null;
  }

  const mappedAppointment = mapAppointmentToApi(
    updatedAppointment.toObject() as PopulatedAppointmentLike
  );

  await createAppointmentNotificationIfEnabled({
    userId: mappedAppointment.patientId,
    type: "appointment_updated",
    title: "Appointment completed",
    message: `Your ${mappedAppointment.type} appointment on ${mappedAppointment.date} at ${mappedAppointment.time} has been marked as completed.`,
    link: NOTIFICATION_LINKS.appointments,
  });

  return updatedAppointment;
};
