"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { useDashboardChildrenQuery } from "@/shared/repository/dashboard/query";
import { useMeQuery } from "@/shared/repository/auth/query";

function useDashboardChildSelection(enabled: boolean) {
  const session = useMeQuery();
  const children = useDashboardChildrenQuery(
    enabled && Boolean(session.data) && !session.isError,
  );
  const [selectedId, selectChild] = useState("");
  const selectedChild =
    children.data?.find((child) => child.id === selectedId) ??
    children.data?.[0];

  return { children, selectedChild, selectChild };
}

const DashboardChildContext = createContext<ReturnType<
  typeof useDashboardChildSelection
> | null>(null);

export const useDashboardChild = () => useContext(DashboardChildContext);

export default function DashboardChildProvider({
  children,
  enabled,
}: {
  children: ReactNode;
  enabled: boolean;
}) {
  const selection = useDashboardChildSelection(enabled);

  return (
    <DashboardChildContext.Provider value={enabled ? selection : null}>
      {children}
    </DashboardChildContext.Provider>
  );
}
