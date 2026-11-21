"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isDashboardRouteActive,
  mobileNavigation,
} from "@/features/dashboard/types/type";

export default function DashboardMobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi utama mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#DFE7D9] bg-white/95 px-2 pt-2 pb-[max(8px,env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(30,70,45,0.06)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-4 gap-1">
        {mobileNavigation.map((item) => {
          const active = isDashboardRouteActive(pathname, item.href);

          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`flex min-w-0 flex-col items-center gap-1 rounded-xl px-1 py-2 transition-colors ${
                active
                  ? "text-primary bg-[#E0ECD6]"
                  : "text-[#829780] hover:bg-[#F0F5EC]"
              }`}
            >
              <Icon className="size-5" strokeWidth={active ? 2.2 : 1.8} />
              <span className="w-full truncate text-center text-[10px] font-semibold">
                {item.title}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
