"use client";

import { Suspense, type ReactNode } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { getQueryClient } from "@/shared/lib/query-client";
import { Toaster } from "@/shared/components/ui/toast";
import RequireSession from "@/features/auth/components/RequireSession";

interface ProvidersProps {
  children: ReactNode;
}

const Providers = ({ children }: ProvidersProps) => {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <Toaster>
        <Suspense fallback={<p role="status" className="p-6 text-center">Memuat halaman…</p>}>
          <RequireSession>{children}</RequireSession>
        </Suspense>
      </Toaster>

      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools
          initialIsOpen={false}
          buttonPosition="bottom-right"
          position="bottom"
        />
      )}
    </QueryClientProvider>
  );
};

export default Providers;
