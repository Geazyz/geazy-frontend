import { CalendarDays, Ruler, Weight } from "lucide-react";

export const growthSummaryConfig = [
  {
    key: "weight",
    label: "Berat badan terakhir",
    icon: Weight,
    color: "bg-[#E8F0E2]",
  },
  {
    key: "length",
    label: "Panjang badan terakhir",
    icon: Ruler,
    color: "bg-[#FFF0D7]",
  },
  {
    key: "date",
    label: "Pengukuran terakhir",
    icon: CalendarDays,
    color: "bg-[#E9EDF7]",
  },
] as const;
