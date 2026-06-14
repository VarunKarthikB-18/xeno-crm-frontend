import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createSegment, deleteSegment, fetchSegments, previewSegment, updateSegment } from '@/services/segments';
import type { CreateSegmentInput } from '@/types/segments';

export function useSegments() {
  return useQuery({ queryKey: ['segments'], queryFn: fetchSegments });
}

export function useCreateSegment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateSegmentInput) => createSegment(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['segments'] });
    }
  });
}

export function useUpdateSegment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: Partial<CreateSegmentInput> }) => updateSegment(id, payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['segments'] });
    }
  });
}

export function useDeleteSegment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteSegment(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['segments'] });
    }
  });
}

export function usePreviewSegment() {
  return useMutation({ mutationFn: (payload: CreateSegmentInput) => previewSegment(payload) });
}
