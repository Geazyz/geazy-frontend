"use client";

import { create } from "zustand";
import { nutrilogMock } from "@/features/nutrilog/data/data";
import type {
  CreateNutrilogEntry,
  NutrilogEntry,
} from "@/features/nutrilog/types/type";

interface NutrilogStore {
  entries: NutrilogEntry[];
  addEntry: (data: CreateNutrilogEntry) => void;
  removeEntry: (id: string) => void;
}

export const useNutrilogStore = create<NutrilogStore>()((set) => ({
  entries: nutrilogMock,

  addEntry: (data) =>
    set((state) => ({
      entries: [
        ...state.entries,
        {
          ...data,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        },
      ],
    })),

  removeEntry: (id) =>
    set((state) => ({
      entries: state.entries.filter((entry) => entry.id !== id),
    })),
}));
