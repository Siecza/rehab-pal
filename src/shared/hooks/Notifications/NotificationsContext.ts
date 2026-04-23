import { createContext } from "react";
import type { ApiNotification } from "../../types/notifications";

export type NotificationsContextType = {
  notifications: ApiNotification[];
  unreadCount: number;
  isLoading: boolean;
  error: string;
  refreshNotifications: () => Promise<void>;
  markNotificationAsRead: (notificationId: string) => Promise<void>;
  clearNotifications: () => Promise<void>;
};

export const NotificationsContext =
  createContext<NotificationsContextType | null>(null);
