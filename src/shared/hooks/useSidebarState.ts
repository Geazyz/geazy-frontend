"use client";

import { useSyncExternalStore } from "react";

const COOKIE_NAME = "sidebar_state";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_EVENT = "sidebar-state-change";

function subscribe(callback: () => void) {
  window.addEventListener(SIDEBAR_EVENT, callback);

  return () => {
    window.removeEventListener(SIDEBAR_EVENT, callback);
  };
}

function getSidebarState(defaultOpen: boolean): boolean {
  const cookie = document.cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${COOKIE_NAME}=`));

  if (!cookie) return defaultOpen;

  return cookie.split("=")[1] !== "false";
}

function setSidebarState(open: boolean) {
  document.cookie =
    `${COOKIE_NAME}=${open}; path=/; ` +
    `max-age=${COOKIE_MAX_AGE}; SameSite=Lax`;

  window.dispatchEvent(new Event(SIDEBAR_EVENT));
}

export function useSidebarState(defaultOpen = true) {
  const open = useSyncExternalStore(
    subscribe,
    () => getSidebarState(defaultOpen),
    () => defaultOpen,
  );

  return {
    open,
    setOpen: setSidebarState,
  };
}
