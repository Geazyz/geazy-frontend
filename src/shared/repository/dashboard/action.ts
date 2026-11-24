import api from "@/shared/lib/axios";
import { withAuthSession } from "@/shared/lib/auth-session";
import type { ApiResponseDTO } from "@/shared/repository/auth/dto";
import type {
  DashboardChildDTO,
  DashboardGrowthDTO,
  DashboardNutritionDTO,
  DashboardRecommendationsDTO,
} from "./dto";

async function requestDashboard<T>(
  path: string,
  signal: AbortSignal,
  options: { date?: string; method?: "GET" | "POST" } = {},
) {
  const { date, method = "GET" } = options;
  const result = await withAuthSession((token) =>
    api.request<ApiResponseDTO<T>>({
      url: path,
      method,
      signal,
      params: method === "GET" && date ? { date } : undefined,
      data: method === "POST" ? { date, meal_type: "all" } : undefined,
      headers: { Authorization: `Bearer ${token}` },
    }),
  );

  if (!result) throw new Error("Sesi tidak tersedia.");
  if (!result.data.success) {
    throw new Error(
      result.data.error?.message ?? "Gagal memuat data dashboard.",
    );
  }

  return result.data.data;
}

export const getDashboardChildren = async (signal: AbortSignal) =>
  (await requestDashboard<DashboardChildDTO[]>("/children", signal)) ?? [];

export const getDashboardGrowth = async (
  childId: string,
  signal: AbortSignal,
) =>
  (await requestDashboard<DashboardGrowthDTO[]>(
    `/children/${encodeURIComponent(childId)}/growth`,
    signal,
  )) ?? [];

export const getDashboardNutrition = (
  childId: string,
  date: string,
  signal: AbortSignal,
) =>
  requestDashboard<DashboardNutritionDTO>(
    `/children/${encodeURIComponent(childId)}/nutrilog/summary`,
    signal,
    { date },
  );

export const getDashboardRecommendations = async (
  childId: string,
  date: string,
  signal: AbortSignal,
) =>
  (
    await requestDashboard<DashboardRecommendationsDTO>(
      `/children/${encodeURIComponent(childId)}/menu/recommend`,
      signal,
      { date, method: "POST" },
    )
  )?.recommendations ?? [];
