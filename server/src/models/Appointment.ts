import mongoose, { Schema, type InferSchemaType } from "mongoose";
import { APPOINTMENT_STATUSES } from "../constants/appointmentConstants";

const appointmentSchema = new Schema(
  {
    patientId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    physiotherapistId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: String,
      required: true,
      trim: true,
    },
    time: {
      type: String,
      required: true,
      trim: true,
    },
    durationMinutes: {
      type: Number,
      required: true,
      default: 60,
      min: 15,
    },
    type: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: APPOINTMENT_STATUSES,
      required: true,
      default: "upcoming",
    },
    notes: {
      type: String,
      default: null,
      trim: true,
    },
    createdByUserId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export type AppointmentDocument = InferSchemaType<typeof appointmentSchema>;

export const AppointmentModel = mongoose.model(
  "Appointment",
  appointmentSchema
);