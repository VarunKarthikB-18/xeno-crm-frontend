import { apiClient } from '@/lib/api-client';
import type {
  Conversation,
  ConversationDetail,
  SendAssistantMessageResponse,
  StartConversationResponse
} from '@/types/assistant';

export async function fetchConversations() {
  const { data } = await apiClient.get<Conversation[]>('/agent/conversations');
  return data;
}

export async function fetchConversation(id: string) {
  const { data } = await apiClient.get<ConversationDetail>(`/agent/conversations/${id}`);
  return data;
}

export async function startConversation(message: string) {
  const { data } = await apiClient.post<StartConversationResponse>('/agent/conversations', { message });
  return data;
}

export async function sendConversationMessage(conversationId: string, message: string) {
  const { data } = await apiClient.post<SendAssistantMessageResponse>(
    `/agent/conversations/${conversationId}/message`,
    { message }
  );
  return data;
}