import { Types } from "mongoose";
import { CreateNotificationInput } from "../types/notifications";
import { NotificationModel } from "../models/Notifications";

export const createNotification = async (data: CreateNotificationInput) => {
  if (!Types.ObjectId.isValid(data.userId)) {
    return null;
  }

  return NotificationModel.create({
    userId: new Types.ObjectId(data.userId),
    type: data.type,
    title: data.title.trim(),
    message: data.message.trim(),
    link: data.link.trim(),
  });
};

export const findNotificationsByUserId = async (userId: string) => {
  if (!Types.ObjectId.isValid(userId)) {
    return [];
  }

  return NotificationModel.find({
    userId: new Types.ObjectId(userId),
  })
    .sort({ createdAt: -1 })
    .lean();
};

export const countUnreadNotificationsByUserId = async (userId: string) => {
  if (!Types.ObjectId.isValid(userId)) {
    return 0;
  }

  return NotificationModel.countDocuments({
    userId: new Types.ObjectId(userId),
    isRead: false,
  });
};

export const findNotificationByIdForUser = async (
  notificationId: string,
  userId: string
) => {
  if (
    !Types.ObjectId.isValid(notificationId) ||
    !Types.ObjectId.isValid(userId)
  ) {
    return null;
  }

  return NotificationModel.findOne({
    _id: new Types.ObjectId(notificationId),
    userId: new Types.ObjectId(userId),
  }).lean();
};

export const markNotificationAsReadByIdForUser = async (
  notificationId: string,
  userId: string
) => {
  if (
    !Types.ObjectId.isValid(notificationId) ||
    !Types.ObjectId.isValid(userId)
  ) {
    return null;
  }

  return NotificationModel.findOneAndUpdate(
    {
      _id: new Types.ObjectId(notificationId),
      userId: new Types.ObjectId(userId),
    },
    {
      isRead: true,
    },
    {
      returnDocument: "after",
      runValidators: true,
    }
  ).lean();
};

export const markAllTheNotificationsAsReadForUser = async (userId: string) => {
  if (!Types.ObjectId.isValid(userId)) {
    return { modifiedCount: 0 };
  }

  return NotificationModel.updateMany(
    {
      userId: new Types.ObjectId(userId),
      isRead: false,
    },
    {
      isRead: true,
    }
  );
};

export const deleteAllNotificationsForUser = async (userId: string) => {
  if (!Types.ObjectId.isValid(userId)) {
    return { deletedCount: 0 };
  }

  return NotificationModel.deleteMany({
    userId: new Types.ObjectId(userId),
  });
};
