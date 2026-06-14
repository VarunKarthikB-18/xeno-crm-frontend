import { apiClient } from '@/lib/api-client';
import type { PreviewAudienceResponse, Segment, SegmentPayload } from '@/types/segment';

export async function fetchSegments() {
  const { data } = await apiClient.get<Segment[]>('/segments');
  return data;
}

export async function createSegment(payload: SegmentPayload) {
  const { data } = await apiClient.post<Segment>('/segments', payload);
  return data;
}

export async function updateSegment(id: string, payload: Partial<SegmentPayload>) {
  const { data } = await apiClient.patch<Segment>(`/segments/${id}`, payload);
  return data;
}

export async function removeSegment(id: string) {
  const { data } = await apiClient.delete(`/segments/${id}`);
  return data;
}

export async function previewSegment(payload: SegmentPayload) {
  const { data } = await apiClient.post<PreviewAudienceResponse>('/segments/preview', payload);
  return data;
}