// frontend/src/services/notificationsAPI.ts
import { apiClient } from './api';
import { Notification } from '../types';

/**
 * Fetches the initial list of notifications for the logged-in user.
 * This is typically called once upon application load or login.
 * @returns A promise that resolves to an array of Notification objects.
 */
export const getNotifications = async (): Promise<Notification[]> => {
  // This endpoint should return a list of notifications for the authenticated user,
  // ordered by most recent first.
  const { data } = await apiClient.get<{ success: boolean, data: Notification[] }>('/notifications');
  return data.data;
};

/**
 * Marks a single notification as read.
 * @param notificationId The ID of the notification to mark as read.
 * @returns A promise that resolves to the updated Notification object.
 */
export const markAsRead = async (notificationId: string): Promise<Notification> => {
  // This endpoint should update the 'isRead' status of a specific notification.
  const { data } = await apiClient.patch<{ success: boolean, data: Notification }>(`/notifications/${notificationId}/read`);
  return data.data;
};

/**
 * Marks all unread notifications for the user as read.
 * @returns A promise that resolves to an array of the updated Notification objects.
 */
export const markAllAsRead = async (): Promise<Notification[]> => {
  // This endpoint should update the 'isRead' status for all of the user's notifications.
  const { data } = await apiClient.post<{ success: boolean, data: Notification[] }>('/notifications/mark-all-read');
  return data.data;
};

/**
 * Deletes a single notification. (Optional but good to have)
 * @param notificationId The ID of the notification to delete.
 * @returns A promise that resolves when the deletion is successful.
 */
export const deleteNotification = async (notificationId: string): Promise<void> => {
  await apiClient.delete(`/notifications/${notificationId}`);
};