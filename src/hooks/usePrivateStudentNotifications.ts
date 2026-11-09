/**
 * usePrivateStudentNotifications.ts
 * Real-time hook for student 1:1 private notifications (< 70 LOC)
 */
import { useState, useEffect, useMemo, useCallback } from "react";
import { auth } from "../lib/firebase";
import { StudentPrivateNotification } from "../types";
import {
  subscribeToStudentPrivateNotifications,
  markNotificationAsRead,
  deleteDirectNotification,
} from "../services/studentNotificationService";

export function usePrivateStudentNotifications(customStudentId?: string) {
  const [notifications, setNotifications] = useState<StudentPrivateNotification[]>([]);
  const [loading, setLoading] = useState(true);

  const activeStudentId = customStudentId || auth.currentUser?.uid;

  useEffect(() => {
    if (
      !activeStudentId ||
      !auth.currentUser ||
      activeStudentId.startsWith("local_") ||
      activeStudentId.startsWith("test_")
    ) {
      setNotifications([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsub = subscribeToStudentPrivateNotifications(activeStudentId, (data) => {
      setNotifications(data);
      setLoading(false);
    });

    return () => unsub();
  }, [activeStudentId]);

  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !n.isRead).length;
  }, [notifications]);

  const handleMarkAsRead = useCallback(async (notifId: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notifId ? { ...n, isRead: true } : n))
    );
    await markNotificationAsRead(notifId);
  }, []);

  const handleDelete = useCallback(async (notifId: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== notifId));
    await deleteDirectNotification(notifId);
  }, []);

  return {
    notifications,
    unreadCount,
    hasUnread: unreadCount > 0,
    loading,
    markAsRead: handleMarkAsRead,
    deleteNotification: handleDelete,
  };
}
