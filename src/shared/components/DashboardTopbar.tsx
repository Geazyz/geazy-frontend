"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, UserRound } from "lucide-react";
import { SidebarTrigger } from "@/shared/components/ui/sidebar";
import { accountNavigation, mainNavigation } from "@/shared/types/type";
import ChildSwitcher from "@/shared/components/ChildSwitcher";

const DashboardTopbar = () => {
  const pathname = usePathname();

  const item = [...mainNavigation, ...accountNavigation].find(
    (entry) => pathname === entry.href || pathname.startsWith(`${entry.href}/`),
  );

  const title = item?.title ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-18 shrink-0 items-center justify-between gap-3 border-b border-[#E6EBDF] bg-[#F9FAF6]/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <SidebarTrigger
          aria-label="Buka atau tutup sidebar"
          className="size-9 rounded-xl border border-[#E0E8DC] bg-white text-[#285C46] hover:bg-[#EFF5EB]"
        />

        <div className="min-w-0">
          <div className="hidden items-center gap-1 text-[11px] text-[#899B85] sm:flex">
            <span>Geazy</span>

            <ChevronRight className="size-3" />

            <span>{title}</span>
          </div>

          <h1 className="truncate text-lg font-bold text-[#285C46] sm:text-xl">
            {title}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden w-44 sm:block md:hidden xl:block">
          <ChildSwitcher compact />
        </div>

        <Link
          href="/profile"
          aria-label="Buka profil keluarga"
          className="flex size-10 items-center justify-center rounded-full bg-[#D7E8CF] text-[#285C46] transition-colors hover:bg-[#C7DDBB]"
        >
          <UserRound className="size-5" />
        </Link>
      </div>
    </header>
  );
};

export default DashboardTopbar;
