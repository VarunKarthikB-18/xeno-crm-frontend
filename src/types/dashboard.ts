import type { Campaign } from './campaign';

export interface DashboardSummary {
  total_segments: number;
  total_campaigns: number;
  campaign_status_counts: Record<string, number>;
  recent_campaigns: Campaign[];
}