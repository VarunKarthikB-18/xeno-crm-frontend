import { api } from '@/lib/api';
import type { CreateSegmentInput, PreviewAudienceResponse, Segment } from '@/types/segments';

export async function fetchSegments() {
  const { data } = await api.get<Segment[]>('/segments');
  return data;
}

export async function createSegment(payload: CreateSegmentInput) {
  const { data } = await api.post<Segment>('/segments', payload);
  return data;
}

export async function updateSegment(id: string, payload: Partial<CreateSegmentInput>) {
  const { data } = await api.patch<Segment>(`/segments/${id}`, payload);
  return data;
}

export async function deleteSegment(id: string) {
  const { data } = await api.delete(`/segments/${id}`);
  return data;
}

export async function previewSegment(payload: CreateSegmentInput) {
  const { data } = await api.post<PreviewAudienceResponse>('/segments/preview', payload);
  return data;
}