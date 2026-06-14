import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createConversation, fetchConversation, fetchConversations, sendConversationMessage } from '@/services/assistant';

export function useConversations() {
  return useQuery({ queryKey: ['assistant', 'conversations'], queryFn: fetchConversations });
}

export function useConversation(id: string) {
  return useQuery({ queryKey: ['assistant', 'conversation', id], queryFn: () => fetchConversation(id), enabled: Boolean(id) });
}

export function useCreateConversation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (message: string) => createConversation({ message }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['assistant', 'conversations'] })
  });
}

export function useSendConversationMessage(conversationId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (message: string) => sendConversationMessage(conversationId, message),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assistant', 'conversation', conversationId] });
      queryClient.invalidateQueries({ queryKey: ['assistant', 'conversations'] });
    }
  });
}