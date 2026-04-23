export type NotificationType =
  | "ai_reminder"
  | "summary_generated"
  | "client_summary_generated"
  | "appointment_reminder"
  | "appointment_created"
  | "appointment_updated"
  | "appointment_cancelled"
  | "settings_updated"
  | "system";

export type DropdownPosition = {
  top: number;
  left: number;
  width: number;
} | null;

export type AppNotification = {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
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

export type ShowAppNotificationInput = {
  title: string
  message: string
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'grape' | 'cyan'
  autoClose?: number | false
  withBorder?: boolean
}