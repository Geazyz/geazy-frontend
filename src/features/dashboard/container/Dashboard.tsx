"use client";

import { useDashboardData } from "@/shared/store/dashboard.store";
import ChildSwitcher from "@/shared/components/ChildSwitcher";
import EmptyDashboard from "@/features/dashboard/components/EmptyDashboard";
import GrowthChart from "@/features/dashboard/components/GrowthChart";
import GrowthSummary from "@/features/dashboard/components/GrowthSummary";
import MenuRecommendations from "@/features/dashboard/components/MenuRecommendations";
import NutritionSummary from "@/features/dashboard/components/NutritionSummary";
import WelcomeCard from "@/features/dashboard/components/WelcomeCard";

const Dashboard = () => {
  const { selectedChild } = useDashboardData();

  if (!selectedChild) {
    return <EmptyDashboard />;
  }

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-full sm:w-52 md:hidden">
          <ChildSwitcher compact />
        </div>
      </div>

      <WelcomeCard />

      <GrowthSummary />

      <div className="grid min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7 xl:col-span-8">
          <GrowthChart />
        </div>
        <div className="min-w-0 lg:col-span-5 xl:col-span-4">
          <NutritionSummary />
        </div>
      </div>

      <MenuRecommendations />
    </div>
  );
};

export default Dashboard;
