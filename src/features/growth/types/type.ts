export interface GrowthMeasurement {
  id: string;
  childId: string;
  measuredAt: string;
  weightKg: number;
  lengthCm: number;
  notes: string;
}

export type CreateGrowthMeasurement = Omit<GrowthMeasurement, "id">;

export type GrowthMetric = "weightKg" | "lengthCm";
