export interface CampaignMetrics {
  sent?: number;
  delivered?: number;
  opened?: number;
  read?: number;
  clicked?: number;
  failed?: number;
  [key: string]: unknown;
}

export interface Campaign {
  id: string;
  name: string;
  subject?: string;
  status?: string;
  segment_id?: string;
  segment?: { id?: string; name?: string } | null;
  metrics?: CampaignMetrics;
  sent?: number;
  delivered?: number;
  opened?: number;
  read?: number;
  clicked?: number;
  failed?: number;
  created_at?: string;
  updated_at?: string;
  launched_at?: string;
  [key: string]: unknown;
}

export interface CreateCampaignInput {
  name: string;
  subject: string;
  body: string;
  segment_id: string;
}

export interface CampaignLog {
  id?: string;
  recipient?: string;
  event?: string;
  status?: string;
  metadata?: Record<string, unknown>;
  timestamp?: string;
  created_at?: string;
  [key: string]: unknown;
}