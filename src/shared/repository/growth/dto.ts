export interface SaveGrowthRecordDTO {
  measured_at: string;
  weight_kg: number;
  height_cm: number;
}

export interface GrowthRecordDTO extends SaveGrowthRecordDTO {
  id: string;
  child_id: string;
  created_at: string;
  summary_sentence?: string;
  disclaimer?: string;
}
