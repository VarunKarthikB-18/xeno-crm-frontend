import { api } from '@/lib/api';
import type { AssistantChatMessage, Conversation, CreateConversationInput } from '@/types/assistant';

export async function fetchConversations() {
  const { data } = await api.get<Conversation[]>('/agent/conversations');
  return data;
}

export async function fetchConversation(id: string) {
  const { data } = await api.get<Conversation>(`/agent/conversations/${id}`);
  return data;
}

export async function createConversation(payload: CreateConversationInput) {
  const { data } = await api.post<Conversation>('/agent/conversations', payload);
  return data;
}

export async function sendConversationMessage(conversationId: string, message: string) {
  const { data } = await api.post<AssistantChatMessage>(`/agent/conversations/${conversationId}/message`, { message });
  return data;
}