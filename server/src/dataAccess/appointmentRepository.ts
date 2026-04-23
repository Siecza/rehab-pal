import { Types } from "mongoose";
import { AppointmentModel } from "../models/Appointment";

export const findAppointmentsByPatientId = async (patientId: string) => {
  if (!Types.ObjectId.isValid(patientId)) {
    return [];
  }

  return AppointmentModel.find({
    patientId: new Types.ObjectId(patientId),
  })
    .populate("patientId", "firstName lastName")
    .populate("physiotherapistId", "firstName lastName")
    .sort({ date: 1, time: 1 })
    .lean();
};

export const findAppointmentsByPhysiotherapistId = async (
  physiotherapistId: string
) => {
  if (!Types.ObjectId.isValid(physiotherapistId)) {
    return [];
  }

  return AppointmentModel.find({
    physiotherapistId: new Types.ObjectId(physiotherapistId),
  })
    .populate("patientId", "firstName lastName")
    .populate("physiotherapistId", "firstName lastName")
    .sort({ date: 1, time: 1 })
    .lean();
};

export const createAppointment = async ({
  patientId,
  physiotherapistId,
  date,
  time,
  durationMinutes,
  type,
  notes,
  createdByUserId,
}: {
  patientId: string;
  physiotherapistId: string;
  date: string;
  time: string;
  durationMinutes: number;
  type: string;
  notes?: string | null;
  createdByUserId: string;
}) => {
  return AppointmentModel.create({
    patientId: new Types.ObjectId(patientId),
    physiotherapistId: new Types.ObjectId(physiotherapistId),
    date,
    time,
    durationMinutes,
    type,
    status: "upcoming",
    notes: notes ?? null,
    createdByUserId: new Types.ObjectId(createdByUserId),
  });
};

export const findAppointmentById = async (appointmentId: string) => {
    if (!Types.ObjectId.isValid(appointmentId)) {
      return null;
    }
  
    return AppointmentModel.findById(new Types.ObjectId(appointmentId))
      .populate("patientId", "firstName lastName")
      .populate("physiotherapistId", "firstName lastName");
  };
  
  export const updateAppointmentById = async (
    appointmentId: string,
    values: {
      date: string;
      time: string;
      durationMinutes: number;
      type: string;
      notes?: string | null;
      status?: "upcoming" | "completed" | "cancelled" | "rescheduled";
    }
  ) => {
    if (!Types.ObjectId.isValid(appointmentId)) {
      return null;
    }
  
    return AppointmentModel.findByIdAndUpdate(
      new Types.ObjectId(appointmentId),
      {
        $set: {
          date: values.date,
          time: values.time,
          durationMinutes: values.durationMinutes,
          type: values.type,
          notes: values.notes ?? null,
          ...(values.status ? { status: values.status } : {}),
        },
      },
      { returnDocument: 'after' }
    )
      .populate("patientId", "firstName lastName")
      .populate("physiotherapistId", "firstName lastName");
  };
  
  export const cancelAppointmentById = async (
    appointmentId: string,
    notes?: string | null
  ) => {
    if (!Types.ObjectId.isValid(appointmentId)) {
      return null;
    }
  
    return AppointmentModel.findByIdAndUpdate(
      new Types.ObjectId(appointmentId),
      {
        $set: {
          status: "cancelled",
          ...(notes !== undefined ? { notes } : {}),
        },
      },
      { returnDocument: 'after' }
    )
      .populate("patientId", "firstName lastName")
      .populate("physiotherapistId", "firstName lastName");
  };

  export const rescheduleAppointmentById = async (
    appointmentId: string,
    values: {
      date: string;
      time: string;
      durationMinutes: number;
      type: string;
      notes?: string | null;
    }
  ) => {
    if (!Types.ObjectId.isValid(appointmentId)) {
      return null;
    }
  
    return AppointmentModel.findByIdAndUpdate(
      new Types.ObjectId(appointmentId),
      {
        $set: {
          date: values.date,
          time: values.time,
          durationMinutes: values.durationMinutes,
          type: values.type,
          notes: values.notes ?? null,
          status: "rescheduled",
        },
      },
      { returnDocument: 'after' }
    )
      .populate("patientId", "firstName lastName")
      .populate("physiotherapistId", "firstName lastName");
  };

  export const findAllPracticeAppointments = async () => {
    return AppointmentModel.find({})
      .populate('patientId', 'firstName lastName')
      .populate('physiotherapistId', 'firstName lastName')
      .sort({ date: 1, time: 1 })
      .lean()
  }