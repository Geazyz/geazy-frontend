import { Suspense, type ReactNode } from "react";
import DashboardShell from "@/shared/components/DashboardShell";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense
      fallback={
        <p role="status" className="p-6">
          Memuat halaman…
        </p>
      }
    >
      <DashboardShell defaultOpen={true}>{children}</DashboardShell>
    </Suspense>
  );
}
