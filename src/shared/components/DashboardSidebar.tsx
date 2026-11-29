"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChevronRight, LogOut } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
  useSidebar,
} from "@/shared/components/ui/sidebar";
import {
  accountNavigation,
  isDashboardRouteActive,
  mainNavigation,
  type DashboardNavItem,
} from "@/shared/types/type";
import ChildSwitcher from "@/shared/components/ChildSwitcher";
import { useLogoutMutation } from "@/shared/repository/auth/query";

function NavigationGroup({
  title,
  items,
}: {
  title: string;
  items: DashboardNavItem[];
}) {
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();

  return (
    <SidebarGroup className="px-3 py-2 group-data-[collapsible=icon]:px-1">
      <SidebarGroupLabel className="text-[11px] font-bold tracking-[.12em] text-[#829681] uppercase group-data-[collapsible=icon]:hidden">
        {title}
      </SidebarGroupLabel>

      <SidebarGroupContent>
        <SidebarMenu className="gap-1.5">
          {items.map((item) => {
            const active = isDashboardRouteActive(pathname, item.href);

            const Icon = item.icon;

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  size="lg"
                  isActive={active}
                  aria-label={item.title}
                  tooltip={item.title}
                  render={
                    <Link
                      href={item.href}
                      onClick={() => {
                        if (isMobile) setOpenMobile(false);
                      }}
                    />
                  }
                  className="hover:text-primary data-[active=true]:text-primary text-secondary-dark h-11 rounded-xl px-3 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:justify-center hover:bg-[#EFF5EB] data-[active=true]:bg-[#E0ECD6] data-[active=true]:font-semibold"
                >
                  <Icon
                    className="size-5! shrink-0"
                    strokeWidth={active ? 2 : 1.8}
                  />
                  <span className="group-data-[collapsible=icon]:hidden">
                    {item.title}
                  </span>
                  {active && (
                    <ChevronRight className="ml-auto size-4! group-data-[collapsible=icon]:hidden" />
                  )}
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export default function DashboardSidebar() {
  const router = useRouter();
  const { isMobile, setOpenMobile } = useSidebar();
  const logout = useLogoutMutation();

  return (
    <Sidebar
      collapsible="icon"
      variant="sidebar"
      className="text-primary border-[#E2EADB] bg-white"
    >
      <SidebarHeader className="gap-4 p-4 group-data-[collapsible=icon]:px-1 group-data-[collapsible=icon]:pt-4">
        <Link
          href="/dashboard"
          className="flex h-11 items-center gap-2 px-1 group-data-[collapsible=icon]:justify-center"
        >
          <Image
            src="/logo.svg"
            alt="Logo Geazy"
            width={36}
            height={36}
            className="size-9 shrink-0 object-contain"
            priority
          />
          <span className="truncate text-xl font-extrabold tracking-tight text-[#285C46] group-data-[collapsible=icon]:hidden">
            GEAZY
          </span>
        </Link>

        <div className="group-data-[collapsible=icon]:hidden">
          <p className="mb-2 px-1 text-[11px] font-semibold tracking-wide text-[#829681] uppercase">
            Profil si kecil
          </p>
          <ChildSwitcher />
        </div>
      </SidebarHeader>

      <SidebarContent className="gap-0">
        <NavigationGroup title="Menu Utama" items={mainNavigation} />
        <SidebarSeparator className="my-2 bg-[#E7EDE3]" />
        <NavigationGroup title="Pengelolaan" items={accountNavigation} />
      </SidebarContent>

      <SidebarFooter className="p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              type="button"
              size="lg"
              aria-label={logout.isPending ? "Sedang keluar" : "Keluar"}
              tooltip="Keluar"
              disabled={logout.isPending}
              onClick={() =>
                logout.mutate(undefined, {
                  onSuccess: () => {
                    if (isMobile) setOpenMobile(false);
                    router.replace("/login");
                  },
                })
              }
              className="text-primary h-11 cursor-pointer rounded-xl bg-red-200 px-3 font-semibold transition-colors duration-200 group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:justify-center hover:bg-red-300"
            >
              <LogOut className="size-5! shrink-0" />
              <span className="group-data-[collapsible=icon]:hidden">
                {logout.isPending ? "Sedang keluar…" : "Keluar"}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        {logout.isError && (
          <p
            role="alert"
            className="text-destructive text-xs group-data-[collapsible=icon]:sr-only"
          >
            Gagal keluar. Silakan coba lagi.
          </p>
        )}
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
