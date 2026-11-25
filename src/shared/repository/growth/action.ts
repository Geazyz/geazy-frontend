import type { AxiosRequestConfig } from "axios";
import api from "@/shared/lib/axios";
import { withAuthSession } from "@/shared/lib/auth-session";
import type { ApiResponseDTO } from "@/shared/repository/auth/dto";
import type { GrowthRecordDTO, SaveGrowthRecordDTO } from "./dto";

async function requestGrowth<T>(config: AxiosRequestConfig) {
  const response = await withAuthSession((token) =>
    api.request<ApiResponseDTO<T>>({
      ...config,
      headers: { Authorization: `Bearer ${token}` },
    }),
  );

  if (!response) throw new Error("Sesi tidak tersedia.");
  if (!response.data.success) {
    throw new Error(
      response.data.error?.message ?? "Permintaan data pertumbuhan gagal.",
    );
  }

  return response.data.data;
}

export const getGrowthRecords = async (childId: string, signal: AbortSignal) =>
  (await requestGrowth<GrowthRecordDTO[]>({
    url: `/children/${encodeURIComponent(childId)}/growth`,
    method: "GET",
    signal,
  })) ?? [];

export const saveGrowthRecord = ({
  childId,
  recordId,
  data,
}: {
  childId: string;
  recordId?: string;
  data: SaveGrowthRecordDTO;
}) =>
  requestGrowth<GrowthRecordDTO>({
    url: recordId
      ? `/growth/${encodeURIComponent(recordId)}`
      : `/children/${encodeURIComponent(childId)}/growth`,
    method: recordId ? "PATCH" : "POST",
    data,
  });

export const deleteGrowthRecord = (recordId: string) =>
  requestGrowth<null>({
    url: `/growth/${encodeURIComponent(recordId)}`,
    method: "DELETE",
  });
