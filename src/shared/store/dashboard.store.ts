"use client";

import { create } from "zustand";
import { dashboardChildren } from "@/features/dashboard/data/data";

interface DashboardStore {
  selectedChildId: string;
  setSelectedChildId: (id: string) => void;
}

export const useDashboardStore = create<DashboardStore>()((set) => ({
  selectedChildId: dashboardChildren[0]?.id ?? "",

  setSelectedChildId: (id) => {
    set({ selectedChildId: id });
  },
}));

export const useDashboardData = () => {
  const selectedChildId = useDashboardStore((state) => state.selectedChildId);

  const setSelectedChildId = useDashboardStore(
    (state) => state.setSelectedChildId,
  );

  const selectedChild =
    dashboardChildren.find((child) => child.id === selectedChildId) ?? null;

  return {
    childrenList: dashboardChildren,
    selectedChild,
    selectedChildId,
    setSelectedChildId,
  };
};
