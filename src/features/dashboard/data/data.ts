import type { DashboardChild } from "@/features/dashboard/types/type";

export const dashboardChildren: DashboardChild[] = [
  {
    id: "arsa",
    name: "Arsa",
    ageLabel: "12 bulan",
    genderLabel: "Laki-laki",
    lastMeasuredAt: "15 November 2026",
    weightKg: 9.2,
    lengthCm: 75,

    growthHistory: [
      { month: "Jul", weightKg: 7.8 },
      { month: "Agu", weightKg: 8.1 },
      { month: "Sep", weightKg: 8.4 },
      { month: "Okt", weightKg: 8.8 },
      { month: "Nov", weightKg: 9.2 },
    ],

    nutrients: [
      {
        id: "energy",
        label: "Energi",
        consumed: 520,
        target: 800,
        unit: "kkal",
        color: "#5D8153",
      },
      {
        id: "protein",
        label: "Protein",
        consumed: 11,
        target: 15,
        unit: "g",
        color: "#8FAA75",
      },
      {
        id: "fat",
        label: "Lemak",
        consumed: 21,
        target: 35,
        unit: "g",
        color: "#DBB36B",
      },
      {
        id: "iron",
        label: "Zat besi",
        consumed: 4,
        target: 11,
        unit: "mg",
        color: "#D48D75",
      },
    ],

    menus: [
      {
        id: "chicken",
        title: "Bubur Ayam Wortel",
        ingredients: "Ayam, beras, wortel",
        minutes: 20,
        kind: "soup",
      },
      {
        id: "egg",
        title: "Nasi Tim Telur",
        ingredients: "Telur, nasi, brokoli",
        minutes: 25,
        kind: "egg",
      },
      {
        id: "tofu",
        title: "Bubur Tahu Bayam",
        ingredients: "Tahu, bayam, beras",
        minutes: 20,
        kind: "leaf",
      },
    ],

    activities: [
      {
        id: "a1",
        kind: "meal",
        title: "Mencatat sarapan",
        description: "Bubur ayam dan wortel",
        time: "Hari ini, 08.30",
      },
      {
        id: "a2",
        kind: "menu",
        title: "Melihat rekomendasi menu",
        description: "Nasi tim telur",
        time: "Hari ini, 07.45",
      },
      {
        id: "a3",
        kind: "measurement",
        title: "Pengukuran pertumbuhan",
        description: "9,2 kg · 75 cm",
        time: "15 November 2026",
      },
    ],
  },
  {
    id: "naya",
    name: "Naya",
    ageLabel: "8 bulan",
    genderLabel: "Perempuan",
    lastMeasuredAt: "13 November 2026",
    weightKg: 7.4,
    lengthCm: 68,

    growthHistory: [
      { month: "Jul", weightKg: 6.3 },
      { month: "Agu", weightKg: 6.5 },
      { month: "Sep", weightKg: 6.8 },
      { month: "Okt", weightKg: 7.1 },
      { month: "Nov", weightKg: 7.4 },
    ],

    nutrients: [
      {
        id: "energy",
        label: "Energi",
        consumed: 380,
        target: 600,
        unit: "kkal",
        color: "#5D8153",
      },
      {
        id: "protein",
        label: "Protein",
        consumed: 8,
        target: 13,
        unit: "g",
        color: "#8FAA75",
      },
      {
        id: "fat",
        label: "Lemak",
        consumed: 14,
        target: 27,
        unit: "g",
        color: "#DBB36B",
      },
      {
        id: "iron",
        label: "Zat besi",
        consumed: 3,
        target: 10,
        unit: "mg",
        color: "#D48D75",
      },
    ],

    menus: [
      {
        id: "soft-chicken",
        title: "Bubur Ayam Halus",
        ingredients: "Ayam, beras, labu",
        minutes: 20,
        kind: "soup",
      },
      {
        id: "soft-egg",
        title: "Bubur Telur",
        ingredients: "Telur, beras, wortel",
        minutes: 20,
        kind: "egg",
      },
      {
        id: "soft-tofu",
        title: "Bubur Tahu",
        ingredients: "Tahu, beras, bayam",
        minutes: 15,
        kind: "leaf",
      },
    ],

    activities: [
      {
        id: "n1",
        kind: "meal",
        title: "Mencatat makan siang",
        description: "Bubur ayam halus",
        time: "Hari ini, 12.15",
      },
      {
        id: "n2",
        kind: "measurement",
        title: "Pengukuran pertumbuhan",
        description: "7,4 kg · 68 cm",
        time: "13 November 2026",
      },
    ],
  },
];
