"use client";

import { create } from "zustand";
import { dashboardChildren } from "@/shared/data/data";
import type { DashboardChild } from "@/shared/types/type";
import type { ChildProfileInput } from "@/features/profile/types/type";
import {
  genderLabels,
  getAgeLabel,
} from "@/features/profile/utils/profile.utils";

interface DashboardStore {
  childrenList: DashboardChild[];
  selectedChildId: string;
  setSelectedChildId: (id: string) => void;
  addChild: (data: ChildProfileInput) => void;
  updateChild: (id: string, data: ChildProfileInput) => void;
  removeChild: (id: string) => void;
}

export const useDashboardStore = create<DashboardStore>()((set) => ({
  childrenList: dashboardChildren,

  selectedChildId: dashboardChildren[0]?.id ?? "",

  setSelectedChildId: (id) =>
    set((state) => {
      const exists = state.childrenList.some((child) => child.id === id);

      return exists ? { selectedChildId: id } : state;
    }),

  addChild: (data) => {
    const id = crypto.randomUUID();

    const newChild: DashboardChild = {
      id,
      name: data.name,
      birthDate: data.birthDate,
      gender: data.gender,
      genderLabel: genderLabels[data.gender],
      feedingType: data.feedingType,
      allergies: data.allergies,
      ageLabel: getAgeLabel(data.birthDate),
      weightKg: null,
      lengthCm: null,
      lastMeasuredAt: "Belum ada data",
      growthHistory: [],
      nutrients: [],
      menus: [],
      activities: [],
    };

    set((state) => ({
      childrenList: [...state.childrenList, newChild],
      selectedChildId: id,
    }));
  },

  updateChild: (id, data) =>
    set((state) => ({
      childrenList: state.childrenList.map((child) =>
        child.id === id
          ? {
              ...child,
              name: data.name,
              birthDate: data.birthDate,
              gender: data.gender,
              genderLabel: genderLabels[data.gender],
              feedingType: data.feedingType,
              allergies: data.allergies,
              ageLabel: getAgeLabel(data.birthDate),
            }
          : child,
      ),
    })),

  removeChild: (id) =>
    set((state) => {
      const remaining = state.childrenList.filter((child) => child.id !== id);

      const selectedChildId =
        state.selectedChildId === id
          ? (remaining[0]?.id ?? "")
          : state.selectedChildId;

      return {
        childrenList: remaining,
        selectedChildId,
      };
    }),
}));

export const useDashboardData = () => {
  const childrenList = useDashboardStore((state) => state.childrenList);

  const selectedChildId = useDashboardStore((state) => state.selectedChildId);

  const setSelectedChildId = useDashboardStore(
    (state) => state.setSelectedChildId,
  );

  const selectedChild =
    childrenList.find((child) => child.id === selectedChildId) ?? null;

  return {
    childrenList,
    selectedChild,
    selectedChildId,
    setSelectedChildId,
  };
};
