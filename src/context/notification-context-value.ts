import { createContext } from "react";
import type { AppNotification } from "@/types/notification";

export interface NotificationContextValue {
  notifications: AppNotification[];
  unreadCount: number;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  dismiss: (id: string) => void;
}

export const NotificationContext = createContext<NotificationContextValue | undefined>(undefined);
