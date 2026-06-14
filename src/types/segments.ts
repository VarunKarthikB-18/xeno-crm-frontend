export interface SegmentCondition {
  field?: string;
  operator?: string;
  value?: string | number | boolean | null;
  logicalOperator?: string;
  [key: string]: unknown;
}

export interface Segment {
  id: string;
  name: string;
  description?: string;
  conditions?: SegmentCondition[];
  audience_count?: number;
  audienceCount?: number;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
}

export interface CreateSegmentInput {
  name: string;
  description?: string;
  conditions: SegmentCondition[];
}

export interface PreviewAudienceResponse {
  count?: number;
  audience_count?: number;
  estimated_count?: number;
  [key: string]: unknown;
}