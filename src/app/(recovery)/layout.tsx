import type { ReactNode } from "react";
import RecoveryLayout from "@/features/auth/layout/RecoveryLayout";
import { RequireActiveSession } from "@/features/auth/components/RequireSession";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <RecoveryLayout>
      <RequireActiveSession>{children}</RequireActiveSession>
    </RecoveryLayout>
  );
};

export default Layout;
