import { api } from '@/lib/api';
import type { Campaign, CampaignLog, CreateCampaignInput } from '@/types/campaigns';

export async function fetchCampaigns() {
  const { data } = await api.get<Campaign[]>('/campaigns');
  return data;
}

export async function createCampaign(payload: CreateCampaignInput) {
  const { data } = await api.post<Campaign>('/campaigns', payload);
  return data;
}

export async function launchCampaign(id: string) {
  const { data } = await api.post(`/campaigns/${id}/launch`);
  return data;
}

export async function fetchCampaignLogs(id: string) {
  const { data } = await api.get<CampaignLog[]>(`/campaigns/${id}/logs`);
  return data;
}