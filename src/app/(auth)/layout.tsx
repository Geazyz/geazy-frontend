import { Suspense, type ReactNode } from "react";
import AuthLayout from "@/features/auth/layout/AuthLayout";
import { Toaster } from "@/shared/components/ui/toast";
import RequireSession from "@/features/auth/components/RequireSession";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <AuthLayout>
      <Toaster>
        <Suspense
          fallback={
            <p role="status" className="p-6 text-center">
              Memuat halaman…
            </p>
          }
        >
          <RequireSession>{children}</RequireSession>
        </Suspense>
      </Toaster>
    </AuthLayout>
  );
}
