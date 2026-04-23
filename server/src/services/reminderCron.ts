import dayjs from "dayjs";
import { createWellbeingReminderForUser } from "./notificationService";
import { getSchedulesForToday, markReminderAsSent } from "../dataAccess/reminderSchedulerRepository";

export const runReminderCron = async () => {
  const now = dayjs();
  const today = now.format("YYYY-MM-DD");
  const currentTime = now.format("HH:mm");

  const schedules = await getSchedulesForToday(today);

  for (const schedule of schedules) {
    const { userId, times, sentTimes } = schedule;

    if (!times.includes(currentTime)) continue;
    if (sentTimes.includes(currentTime)) continue;

    try {
      await createWellbeingReminderForUser(String(userId));

      await markReminderAsSent(String(userId), today, currentTime);

      console.log(`Reminder sent to ${userId} at ${currentTime}`);
    } catch (error) {
      console.error("Reminder failed:", error);
    }
  }
};