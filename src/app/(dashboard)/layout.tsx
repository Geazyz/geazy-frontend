import { Suspense, type ReactNode } from "react";
import { cookies } from "next/headers";
import DashboardShell from "@/shared/components/DashboardShell";

async function DashboardContent({ children }: { children: ReactNode }) {
  const cookieStore = await cookies();

  const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false";

  return <DashboardShell defaultOpen={defaultOpen}>{children}</DashboardShell>;
}

function DashboardFallback() {
  return (
    <div className="flex min-h-screen">
      <aside className="bg-muted/30 hidden w-64 border-r md:block" />

      <main className="flex-1 p-6">
        <div className="bg-muted h-8 w-48 animate-pulse rounded-md" />
      </main>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<DashboardFallback />}>
      <DashboardContent>{children}</DashboardContent>
    </Suspense>
  );
}
