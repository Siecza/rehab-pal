import { ReminderScheduleModel } from "../models/ReminderScheduler";

export const upsertReminderSchedule = async (
  userId: string,
  date: string,
  times: string[]
) => {
  return ReminderScheduleModel.findOneAndUpdate(
    { userId, date },
    { times, sentTimes: [] },
    { upsert: true, returnDocument: 'after' }
  );
};

export const getSchedulesForToday = async (date: string) => {
  return ReminderScheduleModel.find({ date }).lean();
};

export const markReminderAsSent = async (
  userId: string,
  date: string,
  time: string
) => {
  return ReminderScheduleModel.updateOne(
    { userId, date },
    { $addToSet: { sentTimes: time } }
  );
};
