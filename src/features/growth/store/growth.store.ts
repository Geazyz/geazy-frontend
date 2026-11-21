"use client";

import { create } from "zustand";
import { growthMeasurementsMock } from "@/features/growth/data/data";
import type {
  CreateGrowthMeasurement,
  GrowthMeasurement,
} from "@/features/growth/types/type";

interface GrowthStore {
  measurements: GrowthMeasurement[];
  addMeasurement: (data: CreateGrowthMeasurement) => void;
  removeMeasurement: (id: string) => void;
}

export const useGrowthStore = create<GrowthStore>()((set) => ({
  measurements: growthMeasurementsMock,

  addMeasurement: (data) =>
    set((state) => ({
      measurements: [
        ...state.measurements,
        {
          ...data,
          id: crypto.randomUUID(),
        },
      ],
    })),

  removeMeasurement: (id) =>
    set((state) => ({
      measurements: state.measurements.filter(
        (measurement) => measurement.id !== id,
      ),
    })),
}));
