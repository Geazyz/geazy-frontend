"use client";

import { useDashboardChild } from "./DashboardChildProvider";
import { getLocalDateString } from "@/features/nutrilog/utils/nutrilog.utils";
import {
  useDashboardNutritionQuery,
  useDashboardRecommendationsQuery,
} from "@/shared/repository/dashboard/query";
import { useGrowthRecordsQuery } from "@/shared/repository/growth/query";
import ChildSwitcher from "@/shared/components/ChildSwitcher";
import EmptyDashboard from "@/features/dashboard/components/EmptyDashboard";
import GrowthChart from "@/features/dashboard/components/GrowthChart";
import GrowthSummary from "@/features/dashboard/components/GrowthSummary";
import MenuRecommendations from "@/features/dashboard/components/MenuRecommendations";
import NutritionSummary from "@/features/dashboard/components/NutritionSummary";
import WelcomeCard from "@/features/dashboard/components/WelcomeCard";

const Dashboard = () => {
  const selection = useDashboardChild();
  const selectedChild = selection?.selectedChild;
  const childId = selectedChild?.id ?? "";
  const date = getLocalDateString();
  const growth = useGrowthRecordsQuery(childId);
  const nutrition = useDashboardNutritionQuery(childId, date);
  const menu = useDashboardRecommendationsQuery(
    selectedChild?.mpasi_eligible ? childId : "",
    date,
  );
  const children = selection?.children;

  if (!children || children.isPending) {
    return <p role="status">Memuat profil anak…</p>;
  }

  if (!children.data && children.isError) {
    return (
      <DashboardLoadError
        message="Gagal memuat profil anak."
        retry={children.refetch}
      />
    );
  }

  if (!selectedChild) {
    return <EmptyDashboard />;
  }

  const measurements = (growth.data ?? [])
    .map((record) => ({
      id: record.id,
      measuredAt: record.measured_at.slice(0, 10),
      weightKg: record.weight_kg,
      lengthCm: record.height_cm,
    }))
    .sort((first, second) => first.measuredAt.localeCompare(second.measuredAt));

  const totals = (nutrition.data?.logs ?? []).reduce(
    (sum, log) => ({
      energyKcal: sum.energyKcal + log.total_nutrients.energy_kcal,
      proteinG: sum.proteinG + log.total_nutrients.protein_g,
      ironMg: sum.ironMg + log.total_nutrients.iron_mg,
    }),
    { energyKcal: 0, proteinG: 0, ironMg: 0 },
  );

  return (
    <div className="space-y-5 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="w-full sm:w-52 md:hidden">
          <ChildSwitcher compact />
        </div>
      </div>

      <WelcomeCard childName={selectedChild.nickname} />

      {growth.data && <GrowthSummary measurements={measurements} />}

      <div className="grid min-w-0 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7 xl:col-span-8">
          {growth.isPending && <p role="status">Memuat pertumbuhan…</p>}
          {growth.isError && (
            <DashboardLoadError
              message="Gagal memuat pertumbuhan."
              retry={growth.refetch}
            />
          )}
          {growth.data && (
            <GrowthChart
              childName={selectedChild.nickname}
              measurements={measurements}
            />
          )}
        </div>
        <div className="min-w-0 lg:col-span-5 xl:col-span-4">
          {nutrition.isPending && <p role="status">Memuat asupan hari ini…</p>}
          {nutrition.isError && (
            <DashboardLoadError
              message="Gagal memuat asupan."
              retry={nutrition.refetch}
            />
          )}
          {nutrition.data !== undefined && (
            <NutritionSummary
              count={nutrition.data?.logs_count ?? 0}
              totals={totals}
            />
          )}
        </div>
      </div>

      {selectedChild.mpasi_eligible && menu.isPending && (
        <p role="status">Memuat rekomendasi menu…</p>
      )}
      {menu.isError && (
        <DashboardLoadError
          message="Gagal memuat rekomendasi menu."
          retry={menu.refetch}
        />
      )}
      {(!selectedChild.mpasi_eligible || menu.data) && (
        <MenuRecommendations recommendations={menu.data ?? []} />
      )}
    </div>
  );
};

function DashboardLoadError({
  message,
  retry,
}: {
  message: string;
  retry: () => unknown;
}) {
  return (
    <div className="space-y-2 rounded-xl bg-white p-4 text-sm">
      <p role="alert">{message}</p>
      <button
        type="button"
        className="text-primary font-semibold underline"
        onClick={() => void retry()}
      >
        Coba lagi
      </button>
    </div>
  );
}

export default Dashboard;
