const sessionOperations = new Set(["login", "verify-email", "refresh", "logout"]);
const refreshCookieName = "geazy_refresh";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ operation: string }> },
) {
  const { operation } = await params;
  if (!sessionOperations.has(operation)) {
    return new Response(null, { status: 404 });
  }

  const contentType = request.headers.get("content-type")?.split(";")[0];
  if (contentType !== "application/json") {
    return new Response(null, { status: 415 });
  }

  const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");
  if (!apiUrl) return new Response(null, { status: 503 });

  const headers = new Headers({ "Content-Type": "application/json" });
  const refreshCookie = request.headers
    .get("cookie")
    ?.split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith(`${refreshCookieName}=`));
  if (refreshCookie) headers.set("Cookie", refreshCookie);

  try {
    const upstream = await fetch(`${apiUrl}/auth/${operation}`, {
      method: "POST",
      headers,
      body: await request.text(),
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(12000),
    });

    const responseHeaders = new Headers({ "Cache-Control": "no-store" });
    const upstreamContentType = upstream.headers.get("content-type");
    if (upstreamContentType) {
      responseHeaders.set("Content-Type", upstreamContentType);
    }

    for (const cookie of upstream.headers.getSetCookie()) {
      if (cookie.startsWith(`${refreshCookieName}=`)) {
        responseHeaders.append("Set-Cookie", cookie.replace(/;\s*Domain=[^;]*/gi, ""));
      }
    }

    return new Response(upstream.body, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
