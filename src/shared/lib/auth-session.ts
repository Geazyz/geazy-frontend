import { isAxiosError } from "axios";
import type {
  ApiResponseDTO,
  AuthSessionDTO,
} from "@/shared/repository/auth/dto";
import api from "./axios";
import { sessionApiConfig } from "./session-api";

let session: AuthSessionDTO | null = null;
let expiresAt = 0;
let generation = 0;
let refreshInFlight: Promise<AuthSessionDTO | null> | undefined;

export function setAuthSession(next: AuthSessionDTO | null) {
  generation++;
  session = next;
  expiresAt = next ? Date.now() + next.expires_in * 1000 : 0;
}

export function refreshAuthSession() {
  if (refreshInFlight) return refreshInFlight;

  const startedAt = generation;

  refreshInFlight = api
    .post<ApiResponseDTO<AuthSessionDTO>>("/auth/refresh", {}, sessionApiConfig())
    .then(({ data }) => {
      if (generation !== startedAt) return session;

      setAuthSession(data.data?.access_token ? data.data : null);

      return session;
    })
    .catch((error: unknown) => {
      if (generation !== startedAt) return session;

      if (isAxiosError(error) && error.response?.status === 401) {
        setAuthSession(null);
        return null;
      }

      throw error;
    })

    .finally(() => {
      refreshInFlight = undefined;
    });
  return refreshInFlight;
}

export async function authSession() {
  return session && expiresAt > Date.now() + 5000
    ? session
    : refreshAuthSession();
}

export async function withAuthSession<T>(
  request: (token: string) => Promise<T>,
) {
  const current = await authSession();

  if (!current) return null;

  try {
    return await request(current.access_token);
  } catch (error) {
    if (!isAxiosError(error) || error.response?.status !== 401) throw error;

    const refreshed =
      session && session !== current ? session : await refreshAuthSession();

    return refreshed ? request(refreshed.access_token) : null;
  }
}

export async function endAuthSession() {
  await refreshInFlight?.catch(() => undefined);
  try {
    await api.post("/auth/logout", {}, sessionApiConfig());
  } finally {
    setAuthSession(null);
  }
}
