import { apiClient } from "./api";
import { Conversation, Message } from "../types";

// Calls GET /api/v1/conversations/task/:taskId
export const getConversationByTaskId = async (
  taskId: string
): Promise<Conversation> => {
  const { data } = await apiClient.get<{
    success: boolean;
    data: Conversation;
  }>(`/conversations/task/${taskId}`);
  return data.data;
};

// Calls GET /api/v1/conversations/:conversationId/messages
export const getMessages = async (
  conversationId: string
): Promise<Message[]> => {
  const { data } = await apiClient.get<{ success: boolean; data: Message[] }>(
    `/conversations/${conversationId}/messages`
  );
  return data.data;
};
