import type { NotificationType } from "../constants/notificationConstants";

export type CreateNotificationInput = {
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link: string;
};

export type ApiNotification = {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
};

export type NotificationsResponse = {
  data?: ApiNotification[];
  message?: string;
};

export type NotificationResponse = {
  data?: ApiNotification;
  message?: string;
};

export type NotificationUnreadCountResponse = {
  data?: {
    unreadCount: number;
  };
  message?: string;
};
