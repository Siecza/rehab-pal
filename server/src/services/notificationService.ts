import dayjs from "dayjs";
import { NOTIFICATION_LINKS } from "../constants/notificationConstants";
import {
  countUnreadNotificationsByUserId,
  createNotification,
  deleteAllNotificationsForUser,
  findNotificationsByUserId,
  markAllTheNotificationsAsReadForUser,
  markNotificationAsReadByIdForUser,
} from "../dataAccess/notificationsRepository";
import { emitNotificationToUser } from "../socket";
import type {
  ApiNotification,
  CreateNotificationInput,
} from "../types/notifications";
import { generateWellbeingReminderMessage } from "./aiService";
import { getPatientAiContext } from './patientContextService'
import { findUserWellbeingReminderPreferencesById } from "../dataAccess/userRepository";
import { NotificationModel } from "../models/Notifications";

const mapNotificationToApi = (notification: {
  _id: unknown;
  userId: unknown;
  type: ApiNotification["type"];
  title: string;
  message: string;
  link: string;
  isRead: boolean;
  createdAt: Date | string;
  updatedAt: Date | string;
}): ApiNotification => {
  return {
    id: String(notification._id),
    userId: String(notification.userId),
    type: notification.type,
    title: notification.title,
    message: notification.message,
    link: notification.link,
    isRead: notification.isRead,
    createdAt: new Date(notification.createdAt).toISOString(),
    updatedAt: new Date(notification.updatedAt).toISOString(),
  };
};

const DUPLICATE_WINDOW_MS = 5 * 60 * 1000 // -  5 minutes

const isDuplicateNotification = async ({
  userId,
  type,
  message,
}: {
  userId: string
  type: string
  message: string
}) => {
  return NotificationModel.findOne({
    userId,
    type,
    message,
    createdAt: {
      $gte: new Date(Date.now() - DUPLICATE_WINDOW_MS),
    },
  }).lean()
}

export const createNotificationForUser = async (
  input: CreateNotificationInput
) => {
  const existing = await isDuplicateNotification({
    userId: input.userId,
    type: input.type,
    message: input.message,
  });

  if (existing) {
    return null;
  }

  const createdNotification = await createNotification(input);

  if (!createdNotification) {
    throw new Error("Failed to create notification");
  }

  const mappedNotification = mapNotificationToApi(
    createdNotification.toObject()
  );

  emitNotificationToUser(input.userId, mappedNotification);

  return mappedNotification;
};

export const getNotificationsForUser = async (userId: string) => {
  const notifications = await findNotificationsByUserId(userId);

  return notifications.map((notification) =>
    mapNotificationToApi(notification)
  );
};

export const getUnreadNotificationCountForUser = async (userId: string) => {
  return countUnreadNotificationsByUserId(userId);
};

export const markNotificationAsReadForUser = async (
  notificationId: string,
  userId: string
) => {
  const updated = await markNotificationAsReadByIdForUser(
    notificationId,
    userId
  );

  if (!updated) {
    return null;
  }

  return mapNotificationToApi(updated);
};

export const markAllNotificationsAsReadForUser = async (userId: string) => {
  await markAllTheNotificationsAsReadForUser(userId);
  return getNotificationsForUser(userId);
};

export const clearAllNotificationsForUser = async (userId: string) => {
  await deleteAllNotificationsForUser(userId);
  return [];
};

const isCurrentTimeWithinReminderWindow = (
  reminderWindowFrom?: string | null,
  reminderWindowTo?: string | null
) => {
  if (!reminderWindowFrom || !reminderWindowTo) {
    return true;
  }

  const now = dayjs();
  const currentMinutes = now.hour() * 60 + now.minute();

  const [fromHour, fromMinute] = reminderWindowFrom.split(":").map(Number);
  const [toHour, toMinute] = reminderWindowTo.split(":").map(Number);

  if (
    Number.isNaN(fromHour) ||
    Number.isNaN(fromMinute) ||
    Number.isNaN(toHour) ||
    Number.isNaN(toMinute)
  ) {
    return true;
  }

  const fromMinutes = fromHour! * 60 + fromMinute!;
  const toMinutes = toHour! * 60 + toMinute!;

  if (fromMinutes <= toMinutes) {
    return currentMinutes >= fromMinutes && currentMinutes <= toMinutes;
  }

  return currentMinutes >= fromMinutes || currentMinutes <= toMinutes;
};

export const createWellbeingReminderForUser = async (userId: string) => {
  const preferences = await findUserWellbeingReminderPreferencesById(userId);

  if (!preferences) {
    throw new Error("User not found");
  }

  if (!preferences.roles?.includes("patient")) {
    throw new Error("Wellbeing reminders are only available for patients");
  }

  if (!preferences.wellbeingRemindersEnabled) {
    throw new Error("Wellbeing reminders are disabled for this user");
  }

  const isInsideReminderWindow = isCurrentTimeWithinReminderWindow(
    preferences.reminderWindowFrom,
    preferences.reminderWindowTo
  );

  if (!isInsideReminderWindow) {
    throw new Error("Current time is outside the reminder window");
  }

  const patientContext = await getPatientAiContext(userId);
  const message = await generateWellbeingReminderMessage(patientContext);

  return createNotificationForUser({
    userId,
    type: "ai_reminder",
    title: "Wellbeing reminder",
    message,
    link: NOTIFICATION_LINKS.entries,
  });
};

type ReminderTime = string;

const getMinutesFromTime = (time: string) => {
  const parts = time.split(":");

  if (parts.length !== 2) {
    throw new Error(`Invalid time format: ${time}`);
  }

  const hour = Number(parts[0]);
  const minute = Number(parts[1]);

  if (Number.isNaN(hour) || Number.isNaN(minute)) {
    throw new Error(`Invalid time value: ${time}`);
  }

  return hour * 60 + minute;
};

const getTimeFromMinutes = (minutes: number): ReminderTime => {
  const hour = Math.floor(minutes / 60);
  const minute = minutes % 60;

  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
};

const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

export const generateReminderTimes = (
  fromTime: string,
  toTime: string
): ReminderTime[] => {
  const from = getMinutesFromTime(fromTime);
  const to = getMinutesFromTime(toTime);

  const totalMinutes = to - from;

  let count = 1;

  if (totalMinutes >= 180 && totalMinutes < 360) {
    count = 2;
  }

  if (totalMinutes >= 360) {
    count = 3;
  }

  const chunkSize = Math.floor(totalMinutes / count);
  const results: ReminderTime[] = [];

  for (let index = 0; index < count; index++) {
    const chunkStart = from + index * chunkSize;
    const chunkEnd = index === count - 1 ? to : chunkStart + chunkSize;

    const buffer = 10;
    const safeStart = chunkStart + buffer;
    const safeEnd = chunkEnd - buffer;

    const randomMinute = getRandomInt(
      safeStart,
      safeEnd > safeStart ? safeEnd : safeStart
    );

    results.push(getTimeFromMinutes(randomMinute));
  }

  return results;
};
