import { isAxiosError, type AxiosRequestConfig } from "axios";
import api from "@/shared/lib/axios";
import { withAuthSession } from "@/shared/lib/auth-session";
import type { ApiResponseDTO } from "../auth/dto";
import type { FoodLogDTO } from "../nutrilog/dto";
import type {
  HouseholdIngredientDTO,
  LogRecipeRequestDTO,
  PantryDTO,
  RecipeDetailDTO,
  RecommendMenuRequestDTO,
  RecommendMenuResponseDTO,
} from "./dto";

async function requestMenu<T>(config: AxiosRequestConfig) {
  const response = await withAuthSession((token) =>
    api.request<ApiResponseDTO<T>>({
      ...config,
      headers: { Authorization: `Bearer ${token}` },
    }),
  ).catch((error: unknown) => {
    if (!isAxiosError<ApiResponseDTO<T>>(error)) throw error;
    const message = error.response?.data?.error?.message;
    const status = error.response?.status;
    throw new Error(
      status
        ? `${message || "Permintaan G-Menu gagal."} (HTTP ${status})`
        : "Tidak dapat terhubung ke API G-Menu.",
    );
  });

  if (!response) throw new Error("Sesi tidak tersedia.");
  if (!response.data.success) {
    throw new Error(response.data.error?.message || "Permintaan G-Menu gagal.");
  }
  return response.data.data;
}

const childMenu = (childId: string) =>
  `/children/${encodeURIComponent(childId)}/menu`;
const recipePath = (recipeId: string) =>
  `/recipes/${encodeURIComponent(recipeId)}`;

export const getIngredients = async (signal: AbortSignal) =>
  (await requestMenu<HouseholdIngredientDTO[]>({
    url: "/menu/ingredients",
    signal,
  })) ?? [];

export const getPantry = async (childId: string, signal: AbortSignal) => {
  const data = await requestMenu<PantryDTO | string[]>({
    url: `${childMenu(childId)}/pantry`,
    signal,
  });
  return (Array.isArray(data) ? data : data?.ingredient_keys) ?? [];
};

export const savePantry = ({
  childId,
  keys,
}: {
  childId: string;
  keys: string[];
}) =>
  requestMenu<PantryDTO>({
    url: `${childMenu(childId)}/pantry`,
    method: "PUT",
    data: { ingredient_keys: keys },
  });

export const recommendMenu = (
  childId: string,
  data: RecommendMenuRequestDTO,
  signal: AbortSignal,
) =>
  requestMenu<RecommendMenuResponseDTO>({
    url: `${childMenu(childId)}/recommend`,
    method: "POST",
    data,
    signal,
  });

export const getRecipe = (
  recipeId: string,
  childId: string,
  signal: AbortSignal,
) =>
  requestMenu<RecipeDetailDTO>({
    url: `/menu${recipePath(recipeId)}`,
    params: { child_id: childId || undefined },
    signal,
  });

export const logRecipe = ({
  childId,
  recipeId,
  data,
}: {
  childId: string;
  recipeId: string;
  data: LogRecipeRequestDTO;
}) =>
  requestMenu<FoodLogDTO>({
    url: `${childMenu(childId)}${recipePath(recipeId)}/log`,
    method: "POST",
    data,
  });
