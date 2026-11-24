import type { NextRequest } from "next/server";
import { loginPaths } from "@/features/auth/utils/login-paths";

export function GET(request: NextRequest) {
  const error = request.nextUrl.searchParams.get("error");
  const destination = error
    ? `${loginPaths.google}&error=${error === "google_cancelled" ? "google_cancelled" : "google_failed"}`
    : loginPaths.google;

  return new Response(null, {
    status: 303,
    headers: { Location: destination, "Cache-Control": "no-store" },
  });
}
