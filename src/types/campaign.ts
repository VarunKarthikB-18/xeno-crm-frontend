export type CampaignStatus = 'draft' | 'scheduled' | 'running' | 'completed' | 'failed' | string;

export interface CampaignCounters {
  sent: number;
  delivered: number;
  opened: number;
  read: number;
  clicked: number;
  failed: number;
}

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  segment_id?: string;
  created_at?: string;
  launched_at?: string;
  subject?: string;
  counters?: CampaignCounters;
}

export interface CampaignLog {
  id?: string;
  timestamp?: string;
  level?: string;
  message: string;
  metadata?: Record<string, unknown>;
}

export interface CampaignPayload {
  name: string;
  subject: string;
  segment_id: string;
  body?: string;
}