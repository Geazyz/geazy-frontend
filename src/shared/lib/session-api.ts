export function sessionApiConfig() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (typeof window === "undefined" || !apiUrl) return undefined;

  const backend = new URL(apiUrl);
  const frontend = window.location;
  const usesBackendCookie =
    backend.protocol === frontend.protocol &&
    (backend.origin === frontend.origin ||
      [backend.hostname, frontend.hostname].every(
        (host) => host === "bccdev.id" || host.endsWith(".bccdev.id"),
      ));

  return usesBackendCookie ? undefined : { baseURL: "/api/v1" };
}
