import { apiClient } from '@/lib/api-client';
import type { Campaign, CampaignLog, CampaignPayload } from '@/types/campaign';

export async function fetchCampaigns() {
  const { data } = await apiClient.get<Campaign[]>('/campaigns');
  return data;
}

export async function fetchCampaign(id: string) {
  const campaigns = await fetchCampaigns();
  return campaigns.find((campaign) => campaign.id === id) ?? null;
}

export async function createCampaign(payload: CampaignPayload) {
  const { data } = await apiClient.post<Campaign>('/campaigns', payload);
  return data;
}

export async function launchCampaign(id: string) {
  const { data } = await apiClient.post<Campaign>(`/campaigns/${id}/launch`);
  return data;
}

export async function fetchCampaignLogs(id: string) {
  const { data } = await apiClient.get<CampaignLog[]>(`/campaigns/${id}/logs`);
  return data;
}