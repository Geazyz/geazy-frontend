import {
  Baby,
  ChartNoAxesCombined,
  CookingPot,
  History,
  LayoutDashboard,
  LucideIcon,
  NotebookPen,
  Settings2,
} from "lucide-react";

export type ActivityKind = "meal" | "measurement" | "menu";

export type MenuKind = "soup" | "egg" | "leaf";

export interface GrowthPoint {
  month: string;
  weightKg: number;
}

export interface NutrientSummary {
  id: string;
  label: string;
  consumed: number;
  target: number;
  unit: string;
  color: string;
}

export interface MenuSuggestion {
  id: string;
  title: string;
  ingredients: string;
  minutes: number;
  kind: MenuKind;
}

export interface DashboardActivity {
  id: string;
  kind: ActivityKind;
  title: string;
  description: string;
  time: string;
}

export interface DashboardChild {
  id: string;
  name: string;
  ageLabel: string;
  genderLabel: string;
  lastMeasuredAt: string;
  weightKg: number | null;
  lengthCm: number | null;
  growthHistory: GrowthPoint[];
  nutrients: NutrientSummary[];
  menus: MenuSuggestion[];
  activities: DashboardActivity[];
}

export interface DashboardNavItem {
  title: string;
  href: string;
  icon: LucideIcon;
}

export const mainNavigation: DashboardNavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "G-Growth",
    href: "/growth",
    icon: ChartNoAxesCombined,
  },
  {
    title: "G-NutriLog",
    href: "/nutrilog",
    icon: NotebookPen,
  },
  {
    title: "G-Menu",
    href: "/menu",
    icon: CookingPot,
  },
  {
    title: "Riwayat",
    href: "/history",
    icon: History,
  },
];

export const accountNavigation: DashboardNavItem[] = [
  {
    title: "Profil Anak",
    href: "/children",
    icon: Baby,
  },
  {
    title: "Pengaturan",
    href: "/settings",
    icon: Settings2,
  },
];

export const mobileNavigation = mainNavigation.slice(0, 4);

export function isDashboardRouteActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
