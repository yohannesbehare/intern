export type NotificationVariant = "info" | "success" | "warning" | "danger";

export interface AppNotification {
  id: string;
  title: string;
  description?: string;
  variant: NotificationVariant;
  createdAt: string;
  read: boolean;
  /** Optional in-app path to navigate to when the notification is clicked. */
  href?: string;
}
