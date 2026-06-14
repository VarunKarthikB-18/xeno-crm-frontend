import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createCampaign, fetchCampaignLogs, fetchCampaigns, launchCampaign } from '@/services/campaigns';
import type { CreateCampaignInput } from '@/types/campaigns';

export function useCampaigns() {
  return useQuery({ queryKey: ['campaigns'], queryFn: fetchCampaigns });
}

export function useCampaign(id: string) {
  return useQuery({
    queryKey: ['campaigns', id],
    queryFn: async () => {
      const campaigns = await fetchCampaigns();
      return campaigns.find((campaign: { id: string }) => campaign.id === id) ?? null;
    },
    enabled: Boolean(id)
  });
}

export function useCampaignLogs(id: string) {
  return useQuery({ queryKey: ['campaigns', id, 'logs'], queryFn: () => fetchCampaignLogs(id), enabled: Boolean(id) });
}

export function useCreateCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCampaignInput) => createCampaign(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ['campaigns'] });
    }
  });
}

export function useLaunchCampaign() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => launchCampaign(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: ['campaigns'] });
      await queryClient.invalidateQueries({ queryKey: ['campaigns', id] });
      await queryClient.invalidateQueries({ queryKey: ['campaigns', id, 'logs'] });
    }
  });
}