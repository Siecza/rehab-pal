import dayjs from "dayjs";
import {
  findPatientsForWellbeingReminders,
  findUserWellbeingReminderPreferencesById,
} from "../dataAccess/userRepository";
import { upsertReminderSchedule } from "../dataAccess/reminderSchedulerRepository";
import { generateReminderTimes } from "./notificationService";

export const planTodayReminders = async () => {
  const today = dayjs().format("YYYY-MM-DD");

  const users = await findPatientsForWellbeingReminders();

  for (const user of users) {
    if (!user.roles.includes("patient")) continue;
    if (!user.wellbeingRemindersEnabled) continue;
    if (!user.reminderWindowFrom || !user.reminderWindowTo) continue;

    const times = generateReminderTimes(
      user.reminderWindowFrom,
      user.reminderWindowTo
    );

    await upsertReminderSchedule(String(user._id), today, times);
  }

  console.log("Reminder schedule created for today");
};

export const planTodayRemindersForUser = async (userId: string) => {
  const today = dayjs().format("YYYY-MM-DD");

  const user = await findUserWellbeingReminderPreferencesById(userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (!user.roles?.includes("patient")) {
    return null;
  }

  if (!user.wellbeingRemindersEnabled) {
    await upsertReminderSchedule(String(user._id), today, []);
    return [];
  }

  if (!user.reminderWindowFrom || !user.reminderWindowTo) {
    await upsertReminderSchedule(String(user._id), today, []);
    return [];
  }

  const times = generateReminderTimes(
    user.reminderWindowFrom,
    user.reminderWindowTo
  );

  await upsertReminderSchedule(String(user._id), today, times);

  return times;
};
