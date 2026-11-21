"use client";

import { useDashboardData } from "@/shared/store/dashboard.store";
import ChildSwitcher from "@/shared/components/ChildSwitcher";
import EmptyDashboard from "@/features/dashboard/components/EmptyDashboard";
import GrowthChart from "@/features/dashboard/components/GrowthChart";
import GrowthSummary from "@/features/dashboard/components/GrowthSummary";
import MenuRecommendations from "@/features/dashboard/components/MenuRecommendations";
import NutritionSummary from "@/features/dashboard/components/NutritionSummary";
import RecentActivities from "@/features/dashboard/components/RecentActivities";
import WelcomeCard from "@/features/dashboard/components/WelcomeCard";

export default function DashboardOverview() {
  const { selectedChild } = useDashboardData();

  if (!selectedChild) {
    return <EmptyDashboard />;
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-primary text-lg font-bold">Ringkasan hari ini</h2>

          <p className="mt-0.5 text-xs text-[#839681]">
            Lihat perkembangan terbaru dan aktivitas si kecil.
          </p>
        </div>

        <div className="w-full sm:w-52 md:hidden">
          <ChildSwitcher compact />
        </div>

        <span className="hidden rounded-full bg-[#E8EEE2] px-3 py-1.5 text-[11px] font-medium text-[#6A8764] md:inline-flex">
          Mode demo · data ilustratif
        </span>
      </div>

      <WelcomeCard />

      <GrowthSummary />

      <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7 xl:col-span-8">
          <GrowthChart />
        </div>

        <div className="min-w-0 lg:col-span-5 xl:col-span-4">
          <NutritionSummary />
        </div>
      </div>

      <div className="grid min-w-0 grid-cols-1 items-start gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7 xl:col-span-8">
          <MenuRecommendations />
        </div>

        <div className="min-w-0 lg:col-span-5 xl:col-span-4">
          <RecentActivities />
        </div>
      </div>
    </div>
  );
}
