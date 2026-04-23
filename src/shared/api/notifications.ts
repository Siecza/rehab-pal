import { API_BASE_URL } from "../constants/apiConstants";
import type {
  ApiNotification,
  NotificationResponse,
  NotificationsResponse,
  NotificationUnreadCountResponse,
} from "../types/notifications";

export const getCurrentUserNotifications = async (): Promise<
  ApiNotification[]
> => {
  const res = await fetch(`${API_BASE_URL}/api/notifications`, {
    credentials: "include",
  });

  const data: NotificationsResponse = await res.json();

  if (!res.ok || !data.data) {
    throw new Error(data.message || "Failed to fetch notifications");
  }

  return data.data;
};

export const getCurrentUserUnreadNotificationCount =
  async (): Promise<number> => {
    const res = await fetch(`${API_BASE_URL}/api/notifications/unread-count`, {
      credentials: "include",
    });

    const data: NotificationUnreadCountResponse = await res.json();

    if (!res.ok || !data.data) {
      throw new Error(
        data.message || "Failed to fetch unread notification count"
      );
    }

    return data.data.unreadCount;
  };

export const markNotificationAsRead = async (
  notificationId: string
): Promise<ApiNotification> => {
  const res = await fetch(
    `${API_BASE_URL}/api/notifications/${notificationId}/read`,
    {
      method: "PATCH",
      credentials: "include",
    }
  );

  const data: NotificationResponse = await res.json();

  if (!res.ok || !data.data) {
    throw new Error(data.message || "Failed to mark notification as read");
  }

  return data.data;
};

export const clearCurrentUserNotifications = async (): Promise<
  ApiNotification[]
> => {
  const res = await fetch(`${API_BASE_URL}/api/notifications/clear`, {
    method: "DELETE",
    credentials: "include",
  });

  const data: NotificationsResponse = await res.json();

  if (!res.ok || !data.data) {
    throw new Error(data.message || "Failed to clear notifications");
  }

  return data.data;
};

export const createCurrentUserWellbeingReminder = async (): Promise<ApiNotification> => {
  const res = await fetch(`${API_BASE_URL}/api/notifications/wellbeing-reminder`, {
    method: 'POST',
    credentials: 'include',
  })

  const data: NotificationResponse = await res.json()

  if (!res.ok || !data.data) {
    throw new Error(data.message || 'Failed to create wellbeing reminder')
  }

  return data.data
}