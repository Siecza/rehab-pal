import { Schema, model, Types } from "mongoose";

const reminderScheduleSchema = new Schema(
  {
    userId: {
      type: Types.ObjectId,
      required: true,
      index: true,
    },
    date: {
      type: String,
      required: true,
    },
    times: {
      type: [String],
      required: true,
    },
    sentTimes: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

export const ReminderScheduleModel = model(
  "ReminderSchedule",
  reminderScheduleSchema
);