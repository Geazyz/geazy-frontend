import { isAxiosError, type AxiosRequestConfig } from "axios";
import api from "@/shared/lib/axios";
import { withAuthSession } from "@/shared/lib/auth-session";
import type { ApiResponseDTO } from "@/shared/repository/auth/dto";
import type {
  DailySummaryDTO,
  FoodLogDTO,
  ParsedFoodDTO,
  SaveFoodLogDTO,
  TKPIFoodDTO,
} from "./dto";
import { foodHistoryLimit } from "./dto";

async function requestNutrilog<T>(config: AxiosRequestConfig) {
  const response = await withAuthSession((token) =>
    api.request<ApiResponseDTO<T>>({
      ...config,
      headers: { Authorization: `Bearer ${token}` },
    }),
  ).catch((error: unknown) => {
    if (!isAxiosError<ApiResponseDTO<T>>(error)) throw error;
    if (!error.response) {
      throw new Error(
        error.code === "ECONNABORTED" || error.code === "ETIMEDOUT"
          ? "Waktu tunggu API NutriLog habis."
          : "Tidak dapat terhubung ke API NutriLog.",
      );
    }

    const status = error.response.status;
    const problem = error.response.data?.error;
    const message =
      problem?.message?.trim() ||
      (status === 401
        ? "Sesi tidak valid atau sudah berakhir."
        : "Permintaan NutriLog gagal.");
    const details = Array.isArray(problem?.details)
      ? problem.details
          .map(({ field, message }) =>
            [field, message].filter(Boolean).join(" — "),
          )
          .filter(Boolean)
      : [];
    throw new Error([`${message} (HTTP ${status})`, ...details].join(" "));
  });

  if (!response) throw new Error("Sesi tidak tersedia.");
  if (!response.data.success) {
    throw new Error(
      response.data.error?.message ?? "Permintaan NutriLog gagal.",
    );
  }
  return response.data.data;
}

const childLogs = (id: string) =>
  `/children/${encodeURIComponent(id)}/nutrilog`;

export const getDailySummary = (
  childId: string,
  date: string,
  signal: AbortSignal,
) =>
  requestNutrilog<DailySummaryDTO>({
    url: `${childLogs(childId)}/summary`,
    params: { date },
    signal,
  });

export const getFoodHistory = async (childId: string, signal: AbortSignal) =>
  (await requestNutrilog<FoodLogDTO[]>({
    url: `${childLogs(childId)}/history`,
    params: { limit: foodHistoryLimit },
    signal,
  })) ?? [];

export const searchFoods = async (q: string, signal: AbortSignal) =>
  (await requestNutrilog<TKPIFoodDTO[]>({
    url: "/foods/search",
    params: { q, limit: 15 },
    signal,
  })) ?? [];

export const parseFood = (text: string) =>
  requestNutrilog<ParsedFoodDTO>({
    url: "/nutrilog/parse",
    method: "POST",
    data: { text },
  });

export const saveFoodLog = ({
  childId,
  logId,
  data: { logged_date, ...entry },
}: {
  childId: string;
  logId?: string;
  data: SaveFoodLogDTO;
}) =>
  requestNutrilog<FoodLogDTO>({
    url: logId ? `/nutrilog/${encodeURIComponent(logId)}` : childLogs(childId),
    method: logId ? "PATCH" : "POST",
    data: logId ? entry : { ...entry, logged_date },
  });

export const deleteFoodLog = (logId: string) =>
  requestNutrilog<null>({
    url: `/nutrilog/${encodeURIComponent(logId)}`,
    method: "DELETE",
  });
