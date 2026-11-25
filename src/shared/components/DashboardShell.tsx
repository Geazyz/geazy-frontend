"use client";

import type { ReactNode, CSSProperties } from "react";
import { usePathname } from "next/navigation";
import DashboardChildProvider from "@/features/dashboard/container/DashboardChildProvider";
import { SidebarInset, SidebarProvider } from "@/shared/components/ui/sidebar";

import DashboardSidebar from "@/shared/components/DashboardSidebar";
import DashboardTopbar from "@/shared/components/DashboardTopbar";
import DashboardMobileNav from "@/shared/components/DashboardMobileNav";

import { useSidebarState } from "@/shared/hooks/useSidebarState";

interface DashboardShellProps {
  children: ReactNode;
  defaultOpen: boolean;
}

const DashboardShell = ({ children, defaultOpen }: DashboardShellProps) => {
  const { open, setOpen } = useSidebarState(defaultOpen);
  const pathname = usePathname();

  const shell = (
    <SidebarProvider
      open={open}
      onOpenChange={setOpen}
      style={
        {
          "--sidebar-width": "17rem",
          "--sidebar-width-icon": "3.5rem",
          "--sidebar": "#FFFFFF",
          "--sidebar-foreground": "#285C46",
          "--sidebar-accent": "#E0ECD6",
          "--sidebar-accent-foreground": "#285C46",
          "--sidebar-border": "#E2EADB",
          "--sidebar-ring": "#5D8153",
        } as CSSProperties
      }
    >
      <DashboardSidebar />

      <SidebarInset className="min-w-0 bg-[#F7F8F3]">
        <DashboardTopbar />

        <div className="mx-auto w-full max-w-360 flex-1 px-4 pt-5 pb-28 sm:px-6 sm:pt-7 md:pb-10 lg:px-8">
          {children}
        </div>

        <DashboardMobileNav />
      </SidebarInset>
    </SidebarProvider>
  );

  return (
    <DashboardChildProvider
      enabled={
        pathname === "/dashboard" ||
        pathname === "/nutrilog" ||
        pathname === "/menu" ||
        pathname.startsWith("/menu/") ||
        pathname === "/profile" ||
        pathname === "/growth"
      }
    >
      {shell}
    </DashboardChildProvider>
  );
};

export default DashboardShell;
