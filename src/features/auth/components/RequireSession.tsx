"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "@/shared/components/ui/button";
import { useMeQuery } from "@/shared/repository/auth/query";

const publicPaths = new Set(["/", "/login", "/register"]);

export function RequireActiveSession({ children }: { children: ReactNode }) {
  const router = useRouter();
  const session = useMeQuery();

  useEffect(() => {
    if (session.isSuccess && !session.data) router.replace("/login");
  }, [router, session.isSuccess, session.data]);

  if (session.isError) {
    return (
      <main className="grid min-h-dvh place-content-center gap-4 px-6 text-center">
        <p role="alert">Sesi tidak dapat diperiksa.</p>
        <Button
          disabled={session.isFetching}
          onClick={() => void session.refetch()}
        >
          Coba lagi
        </Button>
      </main>
    );
  }

  if (!session.data) {
    return (
      <p role="status" className="p-6 text-center">
        Memeriksa sesi…
      </p>
    );
  }

  return children;
}

export default function RequireSession({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return publicPaths.has(pathname) ? (
    children
  ) : (
    <RequireActiveSession>{children}</RequireActiveSession>
  );
}
