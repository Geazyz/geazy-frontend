import type { AxiosRequestConfig } from "axios";
import api from "@/shared/lib/axios";
import { withAuthSession } from "@/shared/lib/auth-session";
import type { ApiResponseDTO } from "@/shared/repository/auth/dto";
import type { ChildProfileDTO, SaveChildProfileDTO } from "./dto";

async function requestChildProfile<T>(config: AxiosRequestConfig) {
  const response = await withAuthSession((token) =>
    api.request<ApiResponseDTO<T>>({
      ...config,
      headers: { Authorization: `Bearer ${token}` },
    }),
  );

  if (!response) throw new Error("Sesi tidak tersedia.");
  if (!response.data.success) {
    throw new Error(
      response.data.error?.message ?? "Permintaan profil anak gagal.",
    );
  }

  return response.data.data;
}

export const getChildProfiles = async (signal: AbortSignal) =>
  (await requestChildProfile<ChildProfileDTO[]>({
    url: "/children",
    method: "GET",
    signal,
  })) ?? [];

export const saveChildProfile = ({
  id,
  data,
}: {
  id?: string;
  data: SaveChildProfileDTO;
}) =>
  requestChildProfile<ChildProfileDTO>({
    url: id ? `/children/${encodeURIComponent(id)}` : "/children",
    method: id ? "PATCH" : "POST",
    data,
  });

export const deleteChildProfile = (id: string) =>
  requestChildProfile<null>({
    url: `/children/${encodeURIComponent(id)}`,
    method: "DELETE",
  });
