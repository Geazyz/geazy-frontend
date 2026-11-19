import type { ReactNode } from "react";
import AuthLayout from "@/features/auth/layout/AuthLayout";
import { Toaster } from "@/shared/components/ui/toast";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <AuthLayout>
      <Toaster>{children}</Toaster>
    </AuthLayout>
  );
}
