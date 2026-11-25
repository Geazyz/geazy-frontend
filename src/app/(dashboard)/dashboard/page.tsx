import { RequireActiveSession } from "@/features/auth/components/RequireSession";
import Dashboard from "@/features/dashboard/container/Dashboard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | Geazy",
  description: "Ringkasan pertumbuhan, catatan nutrisi, dan rekomendasi MPASI.",
};

const page = () => {
  return (
    <RequireActiveSession>
      <Dashboard />
    </RequireActiveSession>
  );
};

export default page;
