export interface GrowthMeasurement {
  id: string;
  measuredAt: string;
  weightKg: number;
  lengthCm: number;
  summary?: string;
}

export type GrowthMetric = "weightKg" | "lengthCm";
