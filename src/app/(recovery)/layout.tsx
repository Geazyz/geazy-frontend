import type { ReactNode } from "react";
import RecoveryLayout from "@/features/auth/layout/RecoveryLayout";

const Layout = ({ children }: { children: ReactNode }) => {
  return <RecoveryLayout>{children}</RecoveryLayout>;
};

export default Layout;
