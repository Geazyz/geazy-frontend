"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import { refreshAuthSession } from "@/shared/lib/auth-session";
import { authKeys } from "@/shared/repository/auth/query";

export default function GoogleAuthCallback({ providerError }: { providerError?: string }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (providerError) return;
    let active = true;
    async function finish() {
      const session = await refreshAuthSession().catch(() => null);
      if (!active) return;
      if (!session?.user) {
        setFailed(true);
        return;
      }
      queryClient.setQueryData(authKeys.me, { user: session.user });
      router.replace("/dashboard");
    }
    void finish();
    return () => { active = false; };
  }, [providerError, queryClient, router]);

  if (providerError || failed) {
    return (
      <div role="alert" className="space-y-4">
        <p>{providerError === "google_cancelled" ? "Login Google dibatalkan." : "Gagal memulai sesi Google."}</p>
        <Link href="/login" className="font-semibold underline">Kembali ke halaman masuk</Link>
      </div>
    );
  }

  return <p role="status">Memeriksa sesi Google…</p>;
}
