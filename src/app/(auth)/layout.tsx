import type { ReactNode } from "react";
import AuthLayout from "@/features/auth/layout/AuthLayout";

export default function Layout({ children }: { children: ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
