import type { Request, Response } from "express";
import { API_ERRORS, API_MESSAGES } from "../constants/apiConstants";
import {
  clearAllNotificationsForUser,
  createWellbeingReminderForUser,
  getNotificationsForUser,
  getUnreadNotificationCountForUser,
  markNotificationAsReadForUser,
} from "../services/notificationService";
import { notificationIdParamsSchema } from "../schemas/notificationSchema";

export const getCurrentUserNotifications = async (
  _req: Request,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const notifications = await getNotificationsForUser(sessionUserId);

    return res.status(200).json({
      data: notifications,
    });
  } catch (error) {
    console.error("getCurrentUserNotifications error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_NOTIFICATIONS_FAILED,
    });
  }
};

export const getCurrentUserUnreadNotificationCount = async (
  _req: Request,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const unreadCount = await getUnreadNotificationCountForUser(sessionUserId);

    return res.status(200).json({
      data: {
        unreadCount,
      },
    });
  } catch (error) {
    console.error("getCurrentUserUnreadNotificationCount error:", error);

    return res.status(500).json({
      message: API_ERRORS.FETCH_UNREAD_NOTIFICATION_COUNT_FAILED,
    });
  }
};

export const markCurrentUserNotificationAsRead = async (
  req: Request<{ id: string }>,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const parsed = notificationIdParamsSchema.safeParse(req.params);

    if (!parsed.success) {
      return res.status(400).json({
        message: API_MESSAGES.VALIDATION_FAILED,
        errors: parsed.error.flatten(),
      });
    }

    const { id } = parsed.data;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const updatedNotification = await markNotificationAsReadForUser(
      id,
      sessionUserId
    );

    if (!updatedNotification) {
      return res.status(404).json({
        message: API_MESSAGES.NOTIFICATION_NOT_FOUND,
      });
    }

    return res.status(200).json({
      data: updatedNotification,
    });
  } catch (error) {
    console.error("markCurrentUserNotificationAsRead error:", error);

    return res.status(500).json({
      message: API_ERRORS.MARK_NOTIFICATION_AS_READ_FAILED,
    });
  }
};

export const clearCurrentUserNotifications = async (
  _req: Request,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    await clearAllNotificationsForUser(sessionUserId);

    return res.status(200).json({
      data: [],
    });
  } catch (error) {
    console.error("clearCurrentUserNotifications error:", error);

    return res.status(500).json({
      message: API_ERRORS.CLEAR_NOTIFICATIONS_FAILED,
    });
  }
};

export const createCurrentUserWellbeingReminder = async (
  _req: Request,
  res: Response
) => {
  try {
    const sessionUserId = res.locals.session?.user?.id;
    const sessionRoles = res.locals.session?.user?.roles ?? [];

    if (!sessionUserId) {
      return res.status(401).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    if (!sessionRoles.includes("patient")) {
      return res.status(403).json({
        message: API_MESSAGES.UNAUTHORISED,
      });
    }

    const notification = await createWellbeingReminderForUser(sessionUserId);

    return res.status(201).json({
      data: notification,
    });
  } catch (error) {
    console.error("createCurrentUserWellbeingReminder error:", error);

    const message =
      error instanceof Error
        ? error.message
        : API_ERRORS.CREATE_WELLBEING_REMINDER_FAILED;

    const statusCode =
      message === API_MESSAGES.USER_NOT_FOUND
        ? 404
        : message === "Wellbeing reminders are only available for patients"
        ? 403
        : message === "Wellbeing reminders are disabled for this user" ||
          message === "Current time is outside the reminder window"
        ? 400
        : 500;

    return res.status(statusCode).json({
      message,
    });
  }
};
