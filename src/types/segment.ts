export interface SegmentCondition {
  field: string;
  operator: string;
  value: string | number | boolean | null;
}

export interface Segment {
  id: string;
  name: string;
  conditions: SegmentCondition[];
  created_at?: string;
  updated_at?: string;
  audience_count?: number;
}

export interface SegmentPayload {
  name: string;
  conditions: SegmentCondition[];
}

export interface PreviewAudienceResponse {
  audience_count: number;
}